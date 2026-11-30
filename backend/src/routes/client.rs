use crate::{
    auth::{AdminUser, AuthUser},
    error::{AppError, AppResult},
    models::{
        CreateInquiryInput, CreateMilestoneInput, InquiryRow, InquiryWithMilestones,
        MilestoneItem, UpdateInquiryStatusInput, UpdateMilestoneInput,
    },
    AppState,
};
use axum::{
    extract::{Path, State},
    Json,
};
use uuid::Uuid;

async fn hydrate_inquiries(
    state: &AppState,
    inquiries: Vec<InquiryRow>,
) -> AppResult<Vec<InquiryWithMilestones>> {
    let mut results = Vec::with_capacity(inquiries.len());
    for inquiry in inquiries {
        let milestones = sqlx::query_as::<_, MilestoneItem>(
            "SELECT id, inquiry_id, title, status, deliverable_url, sort_order, created_at
             FROM project_milestones
             WHERE inquiry_id = $1
             ORDER BY sort_order ASC, created_at ASC",
        )
        .bind(inquiry.id)
        .fetch_all(&state.db)
        .await?;

        results.push(InquiryWithMilestones {
            inquiry,
            milestones,
        });
    }
    Ok(results)
}

pub async fn list_my_inquiries(
    State(state): State<AppState>,
    user: AuthUser,
) -> AppResult<Json<Vec<InquiryWithMilestones>>> {
    if user.role != "client" && user.role != "admin" {
        return Err(AppError::Forbidden("Client portal access required.".into()));
    }

    let rows = sqlx::query_as::<_, InquiryRow>(
        "SELECT i.id, i.client_id, u.name AS client_name, u.email AS client_email,
                i.project_title, i.scope_summary, i.budget_range, i.timeline,
                i.status, i.created_at, i.updated_at
         FROM client_inquiries i
         JOIN users u ON u.id = i.client_id
         WHERE i.client_id = $1
         ORDER BY i.created_at DESC",
    )
    .bind(user.id)
    .fetch_all(&state.db)
    .await?;

    Ok(Json(hydrate_inquiries(&state, rows).await?))
}

pub async fn create_inquiry(
    State(state): State<AppState>,
    user: AuthUser,
    Json(input): Json<CreateInquiryInput>,
) -> AppResult<Json<InquiryWithMilestones>> {
    if user.role != "client" && user.role != "admin" {
        return Err(AppError::Forbidden("Client account required.".into()));
    }
    if input.project_title.trim().len() < 3 || input.scope_summary.trim().len() < 10 {
        return Err(AppError::BadRequest(
            "Please provide a project title and brief scope summary.".into(),
        ));
    }

    let inquiry = sqlx::query_as::<_, InquiryRow>(
        "WITH inserted AS (
            INSERT INTO client_inquiries (client_id, project_title, scope_summary, budget_range, timeline)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        )
        SELECT i.id, i.client_id, u.name AS client_name, u.email AS client_email,
               i.project_title, i.scope_summary, i.budget_range, i.timeline,
               i.status, i.created_at, i.updated_at
        FROM inserted i
        JOIN users u ON u.id = i.client_id",
    )
    .bind(user.id)
    .bind(input.project_title.trim())
    .bind(input.scope_summary.trim())
    .bind(input.budget_range.trim())
    .bind(input.timeline.trim())
    .fetch_one(&state.db)
    .await?;

    // Seed initial Discovery milestone automatically
    let milestone = sqlx::query_as::<_, MilestoneItem>(
        "INSERT INTO project_milestones (inquiry_id, title, status, sort_order)
         VALUES ($1, 'Discovery & Technical Architecture Review', 'in_progress', 1)
         RETURNING id, inquiry_id, title, status, deliverable_url, sort_order, created_at",
    )
    .bind(inquiry.id)
    .fetch_one(&state.db)
    .await?;

    Ok(Json(InquiryWithMilestones {
        inquiry,
        milestones: vec![milestone],
    }))
}

// ---------------- ADMIN CLIENT MANAGEMENT ----------------

pub async fn admin_list_inquiries(
    State(state): State<AppState>,
    _admin: AdminUser,
) -> AppResult<Json<Vec<InquiryWithMilestones>>> {
    let rows = sqlx::query_as::<_, InquiryRow>(
        "SELECT i.id, i.client_id, u.name AS client_name, u.email AS client_email,
                i.project_title, i.scope_summary, i.budget_range, i.timeline,
                i.status, i.created_at, i.updated_at
         FROM client_inquiries i
         JOIN users u ON u.id = i.client_id
         ORDER BY i.created_at DESC",
    )
    .fetch_all(&state.db)
    .await?;

    Ok(Json(hydrate_inquiries(&state, rows).await?))
}

pub async fn admin_update_inquiry_status(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(id): Path<Uuid>,
    Json(input): Json<UpdateInquiryStatusInput>,
) -> AppResult<Json<InquiryRow>> {
    if !matches!(
        input.status.as_str(),
        "new" | "discovery" | "active" | "completed"
    ) {
        return Err(AppError::BadRequest("Invalid inquiry status.".into()));
    }

    let row = sqlx::query_as::<_, InquiryRow>(
        "WITH updated AS (
            UPDATE client_inquiries
            SET status = $2, updated_at = NOW()
            WHERE id = $1
            RETURNING *
        )
        SELECT i.id, i.client_id, u.name AS client_name, u.email AS client_email,
               i.project_title, i.scope_summary, i.budget_range, i.timeline,
               i.status, i.created_at, i.updated_at
        FROM updated i
        JOIN users u ON u.id = i.client_id",
    )
    .bind(id)
    .bind(&input.status)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Inquiry not found.".into()))?;

    Ok(Json(row))
}

pub async fn admin_create_milestone(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(inquiry_id): Path<Uuid>,
    Json(input): Json<CreateMilestoneInput>,
) -> AppResult<Json<MilestoneItem>> {
    if input.title.trim().len() < 2 {
        return Err(AppError::BadRequest("Milestone title required.".into()));
    }

    let next_order: i32 = sqlx::query_scalar(
        "SELECT COALESCE(MAX(sort_order), 0) + 1 FROM project_milestones WHERE inquiry_id = $1",
    )
    .bind(inquiry_id)
    .fetch_one(&state.db)
    .await?;

    let item = sqlx::query_as::<_, MilestoneItem>(
        "INSERT INTO project_milestones (inquiry_id, title, deliverable_url, sort_order)
         VALUES ($1, $2, $3, $4)
         RETURNING id, inquiry_id, title, status, deliverable_url, sort_order, created_at",
    )
    .bind(inquiry_id)
    .bind(input.title.trim())
    .bind(input.deliverable_url.trim())
    .bind(next_order)
    .fetch_one(&state.db)
    .await?;

    Ok(Json(item))
}

pub async fn admin_update_milestone(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(id): Path<Uuid>,
    Json(input): Json<UpdateMilestoneInput>,
) -> AppResult<Json<MilestoneItem>> {
    if let Some(ref st) = input.status {
        if !matches!(st.as_str(), "pending" | "in_progress" | "done") {
            return Err(AppError::BadRequest("Invalid milestone status.".into()));
        }
    }

    let item = sqlx::query_as::<_, MilestoneItem>(
        "UPDATE project_milestones
         SET status = COALESCE($2, status),
             deliverable_url = COALESCE($3, deliverable_url),
             title = COALESCE($4, title)
         WHERE id = $1
         RETURNING id, inquiry_id, title, status, deliverable_url, sort_order, created_at",
    )
    .bind(id)
    .bind(input.status)
    .bind(input.deliverable_url)
    .bind(input.title)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Milestone not found.".into()))?;

    Ok(Json(item))
}
