use crate::{
    auth::{AdminUser, AuthUser},
    error::{AppError, AppResult},
    models::{
        CreateLessonInput, CreateSubmissionInput, LessonRow, ReviewSubmissionInput, SubmissionRow,
        TrackRow, TrackWithLessons,
    },
    AppState,
};
use axum::{
    extract::{Path, State},
    Json,
};
use uuid::Uuid;

pub async fn list_tracks(
    State(state): State<AppState>,
) -> AppResult<Json<Vec<TrackWithLessons>>> {
    let tracks = sqlx::query_as::<_, TrackRow>(
        "SELECT id, slug, title, level, description, sort_order
         FROM learning_tracks
         ORDER BY sort_order ASC, created_at ASC",
    )
    .fetch_all(&state.db)
    .await?;

    let mut out = Vec::with_capacity(tracks.len());
    for track in tracks {
        let lessons = sqlx::query_as::<_, LessonRow>(
            "SELECT id, track_id, title, content_md, assignment_prompt, sort_order
             FROM learning_lessons
             WHERE track_id = $1
             ORDER BY sort_order ASC, created_at ASC",
        )
        .bind(track.id)
        .fetch_all(&state.db)
        .await?;

        out.push(TrackWithLessons { track, lessons });
    }

    Ok(Json(out))
}

pub async fn list_my_submissions(
    State(state): State<AppState>,
    user: AuthUser,
) -> AppResult<Json<Vec<SubmissionRow>>> {
    if user.role != "student" && user.role != "admin" {
        return Err(AppError::Forbidden("Student hub access required.".into()));
    }

    let rows = sqlx::query_as::<_, SubmissionRow>(
        "SELECT s.id, s.student_id, u.name AS student_name, u.email AS student_email,
                s.lesson_id, l.title AS lesson_title, t.title AS track_title,
                s.repo_or_pr_url, s.live_demo_url, s.notes, s.status, s.mentor_feedback,
                s.created_at, s.updated_at
         FROM student_submissions s
         JOIN users u ON u.id = s.student_id
         JOIN learning_lessons l ON l.id = s.lesson_id
         JOIN learning_tracks t ON t.id = l.track_id
         WHERE s.student_id = $1
         ORDER BY s.created_at DESC",
    )
    .bind(user.id)
    .fetch_all(&state.db)
    .await?;

    Ok(Json(rows))
}

pub async fn create_submission(
    State(state): State<AppState>,
    user: AuthUser,
    Json(input): Json<CreateSubmissionInput>,
) -> AppResult<Json<SubmissionRow>> {
    if user.role != "student" && user.role != "admin" {
        return Err(AppError::Forbidden("Student account required.".into()));
    }
    let repo = input.repo_or_pr_url.trim();
    if !repo.starts_with("http://") && !repo.starts_with("https://") {
        return Err(AppError::BadRequest(
            "Please provide a valid http(s) GitHub repository or PR URL.".into(),
        ));
    }

    let row = sqlx::query_as::<_, SubmissionRow>(
        "WITH inserted AS (
            INSERT INTO student_submissions (student_id, lesson_id, repo_or_pr_url, live_demo_url, notes)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        )
        SELECT s.id, s.student_id, u.name AS student_name, u.email AS student_email,
               s.lesson_id, l.title AS lesson_title, t.title AS track_title,
               s.repo_or_pr_url, s.live_demo_url, s.notes, s.status, s.mentor_feedback,
               s.created_at, s.updated_at
        FROM inserted s
        JOIN users u ON u.id = s.student_id
        JOIN learning_lessons l ON l.id = s.lesson_id
        JOIN learning_tracks t ON t.id = l.track_id",
    )
    .bind(user.id)
    .bind(input.lesson_id)
    .bind(repo)
    .bind(input.live_demo_url.trim())
    .bind(input.notes.trim())
    .fetch_one(&state.db)
    .await?;

    Ok(Json(row))
}

// ---------------- ADMIN STUDENT REVIEW & LESSONS ----------------

pub async fn admin_list_submissions(
    State(state): State<AppState>,
    _admin: AdminUser,
) -> AppResult<Json<Vec<SubmissionRow>>> {
    let rows = sqlx::query_as::<_, SubmissionRow>(
        "SELECT s.id, s.student_id, u.name AS student_name, u.email AS student_email,
                s.lesson_id, l.title AS lesson_title, t.title AS track_title,
                s.repo_or_pr_url, s.live_demo_url, s.notes, s.status, s.mentor_feedback,
                s.created_at, s.updated_at
         FROM student_submissions s
         JOIN users u ON u.id = s.student_id
         JOIN learning_lessons l ON l.id = s.lesson_id
         JOIN learning_tracks t ON t.id = l.track_id
         ORDER BY s.created_at DESC",
    )
    .fetch_all(&state.db)
    .await?;

    Ok(Json(rows))
}

pub async fn admin_review_submission(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(id): Path<Uuid>,
    Json(input): Json<ReviewSubmissionInput>,
) -> AppResult<Json<SubmissionRow>> {
    if !matches!(
        input.status.as_str(),
        "submitted" | "changes_requested" | "approved"
    ) {
        return Err(AppError::BadRequest("Invalid submission status.".into()));
    }

    let row = sqlx::query_as::<_, SubmissionRow>(
        "WITH updated AS (
            UPDATE student_submissions
            SET status = $2, mentor_feedback = $3, updated_at = NOW()
            WHERE id = $1
            RETURNING *
        )
        SELECT s.id, s.student_id, u.name AS student_name, u.email AS student_email,
               s.lesson_id, l.title AS lesson_title, t.title AS track_title,
               s.repo_or_pr_url, s.live_demo_url, s.notes, s.status, s.mentor_feedback,
               s.created_at, s.updated_at
        FROM updated s
        JOIN users u ON u.id = s.student_id
        JOIN learning_lessons l ON l.id = s.lesson_id
        JOIN learning_tracks t ON t.id = l.track_id",
    )
    .bind(id)
    .bind(&input.status)
    .bind(input.mentor_feedback.trim())
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Submission not found.".into()))?;

    Ok(Json(row))
}

pub async fn admin_create_lesson(
    State(state): State<AppState>,
    _admin: AdminUser,
    Json(input): Json<CreateLessonInput>,
) -> AppResult<Json<LessonRow>> {
    if input.title.trim().len() < 3 {
        return Err(AppError::BadRequest("Lesson title is required.".into()));
    }

    let next_order: i32 = sqlx::query_scalar(
        "SELECT COALESCE(MAX(sort_order), 0) + 1 FROM learning_lessons WHERE track_id = $1",
    )
    .bind(input.track_id)
    .fetch_one(&state.db)
    .await?;

    let row = sqlx::query_as::<_, LessonRow>(
        "INSERT INTO learning_lessons (track_id, title, content_md, assignment_prompt, sort_order)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, track_id, title, content_md, assignment_prompt, sort_order",
    )
    .bind(input.track_id)
    .bind(input.title.trim())
    .bind(&input.content_md)
    .bind(input.assignment_prompt.trim())
    .bind(next_order)
    .fetch_one(&state.db)
    .await?;

    Ok(Json(row))
}
