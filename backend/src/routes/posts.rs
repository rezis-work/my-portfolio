use crate::{
    auth::{check_rate_limit, visitor_fingerprint, AdminUser, AuthUser, OptionalAuthUser},
    error::{AppError, AppResult},
    models::{
        CommentItem, CreateCommentInput, PostDetail, PostDetailResponse, PostSummary,
        UpsertPostInput,
    },
    AppState,
};
use axum::{
    extract::{Path, Query, State},
    http::HeaderMap,
    Json,
};
use serde::Deserialize;
use serde_json::{json, Value};
use uuid::Uuid;

#[derive(Debug, Deserialize)]
pub struct ListPostsQuery {
    pub category: Option<String>,
    pub q: Option<String>,
    pub locale: Option<String>,
}

fn slugify(input: &str) -> String {
    let mut out = String::new();
    let mut prev_dash = false;
    for ch in input.to_lowercase().chars() {
        if ch.is_ascii_alphanumeric() {
            out.push(ch);
            prev_dash = false;
        } else if !prev_dash && !out.is_empty() {
            out.push('-');
            prev_dash = true;
        }
    }
    let trimmed = out.trim_matches('-').to_string();
    if trimmed.is_empty() {
        format!("post-{}", &Uuid::new_v4().to_string()[..8])
    } else {
        trimmed
    }
}

fn estimate_reading_time(markdown: &str) -> i32 {
    let words = markdown.split_whitespace().count();
    ((words as f64) / 210.0).ceil().max(1.0) as i32
}

pub async fn list_published_posts(
    State(state): State<AppState>,
    Query(query): Query<ListPostsQuery>,
) -> AppResult<Json<Vec<PostSummary>>> {
    let search_pattern = query
        .q
        .as_deref()
        .map(|s| s.trim())
        .filter(|s| !s.is_empty())
        .map(|s| format!("%{}%", s));

    let category = query
        .category
        .as_deref()
        .map(|s| s.trim())
        .filter(|s| !s.is_empty() && *s != "All");

    let locale = query
        .locale
        .as_deref()
        .map(|s| s.trim())
        .filter(|s| !s.is_empty() && *s != "all");

    let posts = sqlx::query_as::<_, PostSummary>(
        "SELECT p.id, p.slug, p.title, p.excerpt, p.cover_image, p.category, p.tags,
                p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
                p.published_at, p.created_at, u.name AS author_name
         FROM posts p
         JOIN users u ON u.id = p.author_id
         WHERE p.status = 'published'
           AND ($1::text IS NULL OR p.category = $1)
           AND ($2::text IS NULL OR p.locale = $2)
           AND ($3::text IS NULL OR p.title ILIKE $3 OR p.excerpt ILIKE $3 OR p.content_md ILIKE $3)
         ORDER BY COALESCE(p.published_at, p.created_at) DESC
         LIMIT 60",
    )
    .bind(category)
    .bind(locale)
    .bind(search_pattern)
    .fetch_all(&state.db)
    .await?;

    Ok(Json(posts))
}

pub async fn get_post_by_slug(
    State(state): State<AppState>,
    Path(slug): Path<String>,
    OptionalAuthUser(maybe_user): OptionalAuthUser,
    headers: HeaderMap,
) -> AppResult<Json<PostDetailResponse>> {
    let post = sqlx::query_as::<_, PostDetail>(
        "SELECT p.id, p.slug, p.title, p.excerpt, p.content_md, p.cover_image, p.category,
                p.tags, p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
                p.published_at, p.created_at, p.updated_at, u.name AS author_name
         FROM posts p
         JOIN users u ON u.id = p.author_id
         WHERE p.slug = $1
           AND (p.status = 'published' OR $2 = true)",
    )
    .bind(&slug)
    .bind(maybe_user.as_ref().map(|u| u.role == "admin").unwrap_or(false))
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Post not found.".into()))?;

    // Increment view count (fire-and-forget safe query)
    let _ = sqlx::query("UPDATE posts SET views_count = views_count + 1 WHERE id = $1")
        .bind(post.id)
        .execute(&state.db)
        .await;

    let visitor = visitor_fingerprint(&headers);
    let liked: bool = if let Some(ref u) = maybe_user {
        sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM post_likes WHERE post_id = $1 AND user_id = $2)",
        )
        .bind(post.id)
        .bind(u.id)
        .fetch_one(&state.db)
        .await?
    } else {
        sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM post_likes WHERE post_id = $1 AND visitor_hash = $2)",
        )
        .bind(post.id)
        .bind(&visitor)
        .fetch_one(&state.db)
        .await?
    };

    let bookmarked: bool = if let Some(ref u) = maybe_user {
        sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM post_bookmarks WHERE post_id = $1 AND user_id = $2)",
        )
        .bind(post.id)
        .bind(u.id)
        .fetch_one(&state.db)
        .await?
    } else {
        false
    };

    Ok(Json(PostDetailResponse {
        post,
        liked,
        bookmarked,
    }))
}

pub async fn toggle_like(
    State(state): State<AppState>,
    Path(slug): Path<String>,
    OptionalAuthUser(maybe_user): OptionalAuthUser,
    headers: HeaderMap,
) -> AppResult<Json<Value>> {
    let visitor = visitor_fingerprint(&headers);
    check_rate_limit(&state, &format!("rl:like:{}", visitor), 40, 60).await?;

    let post_id: Uuid = sqlx::query_scalar(
        "SELECT id FROM posts WHERE slug = $1 AND status = 'published'",
    )
    .bind(&slug)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Post not found.".into()))?;

    let mut tx = state.db.begin().await?;

    let liked = if let Some(user) = maybe_user {
        let deleted = sqlx::query(
            "DELETE FROM post_likes WHERE post_id = $1 AND user_id = $2",
        )
        .bind(post_id)
        .bind(user.id)
        .execute(&mut *tx)
        .await?
        .rows_affected();

        if deleted > 0 {
            sqlx::query("UPDATE posts SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = $1")
                .bind(post_id)
                .execute(&mut *tx)
                .await?;
            false
        } else {
            sqlx::query("INSERT INTO post_likes (post_id, user_id) VALUES ($1, $2)")
                .bind(post_id)
                .bind(user.id)
                .execute(&mut *tx)
                .await?;
            sqlx::query("UPDATE posts SET likes_count = likes_count + 1 WHERE id = $1")
                .bind(post_id)
                .execute(&mut *tx)
                .await?;
            true
        }
    } else {
        let deleted = sqlx::query(
            "DELETE FROM post_likes WHERE post_id = $1 AND visitor_hash = $2",
        )
        .bind(post_id)
        .bind(&visitor)
        .execute(&mut *tx)
        .await?
        .rows_affected();

        if deleted > 0 {
            sqlx::query("UPDATE posts SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = $1")
                .bind(post_id)
                .execute(&mut *tx)
                .await?;
            false
        } else {
            sqlx::query("INSERT INTO post_likes (post_id, visitor_hash) VALUES ($1, $2)")
                .bind(post_id)
                .bind(&visitor)
                .execute(&mut *tx)
                .await?;
            sqlx::query("UPDATE posts SET likes_count = likes_count + 1 WHERE id = $1")
                .bind(post_id)
                .execute(&mut *tx)
                .await?;
            true
        }
    };

    let likes_count: i32 = sqlx::query_scalar("SELECT likes_count FROM posts WHERE id = $1")
        .bind(post_id)
        .fetch_one(&mut *tx)
        .await?;

    tx.commit().await?;

    Ok(Json(json!({ "liked": liked, "likes_count": likes_count })))
}

pub async fn toggle_bookmark(
    State(state): State<AppState>,
    Path(slug): Path<String>,
    user: AuthUser,
) -> AppResult<Json<Value>> {
    let post_id: Uuid = sqlx::query_scalar(
        "SELECT id FROM posts WHERE slug = $1 AND status = 'published'",
    )
    .bind(&slug)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Post not found.".into()))?;

    let deleted = sqlx::query(
        "DELETE FROM post_bookmarks WHERE post_id = $1 AND user_id = $2",
    )
    .bind(post_id)
    .bind(user.id)
    .execute(&state.db)
    .await?
    .rows_affected();

    let bookmarked = if deleted > 0 {
        false
    } else {
        sqlx::query("INSERT INTO post_bookmarks (post_id, user_id) VALUES ($1, $2)")
            .bind(post_id)
            .bind(user.id)
            .execute(&state.db)
            .await?;
        true
    };

    Ok(Json(json!({ "bookmarked": bookmarked })))
}

pub async fn list_my_bookmarks(
    State(state): State<AppState>,
    user: AuthUser,
) -> AppResult<Json<Vec<PostSummary>>> {
    let posts = sqlx::query_as::<_, PostSummary>(
        "SELECT p.id, p.slug, p.title, p.excerpt, p.cover_image, p.category, p.tags,
                p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
                p.published_at, p.created_at, u.name AS author_name
         FROM post_bookmarks b
         JOIN posts p ON p.id = b.post_id
         JOIN users u ON u.id = p.author_id
         WHERE b.user_id = $1 AND p.status = 'published'
         ORDER BY b.created_at DESC",
    )
    .bind(user.id)
    .fetch_all(&state.db)
    .await?;

    Ok(Json(posts))
}

pub async fn list_comments(
    State(state): State<AppState>,
    Path(slug): Path<String>,
) -> AppResult<Json<Vec<CommentItem>>> {
    let comments = sqlx::query_as::<_, CommentItem>(
        "SELECT c.id, c.post_id, c.body, c.created_at,
                u.name AS author_name, u.role AS author_role
         FROM post_comments c
         JOIN posts p ON p.id = c.post_id
         JOIN users u ON u.id = c.user_id
         WHERE p.slug = $1
         ORDER BY c.created_at ASC",
    )
    .bind(&slug)
    .fetch_all(&state.db)
    .await?;

    Ok(Json(comments))
}

pub async fn create_comment(
    State(state): State<AppState>,
    Path(slug): Path<String>,
    user: AuthUser,
    Json(input): Json<CreateCommentInput>,
) -> AppResult<Json<CommentItem>> {
    check_rate_limit(&state, &format!("rl:comment:{}", user.id), 15, 300).await?;

    let body = input.body.trim().to_string();
    if body.len() < 2 || body.len() > 2000 {
        return Err(AppError::BadRequest(
            "Comment must be between 2 and 2000 characters.".into(),
        ));
    }

    let post_id: Uuid = sqlx::query_scalar(
        "SELECT id FROM posts WHERE slug = $1 AND status = 'published'",
    )
    .bind(&slug)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Post not found.".into()))?;

    let item = sqlx::query_as::<_, CommentItem>(
        "WITH inserted AS (
            INSERT INTO post_comments (post_id, user_id, body)
            VALUES ($1, $2, $3)
            RETURNING id, post_id, user_id, body, created_at
         )
         SELECT i.id, i.post_id, i.body, i.created_at,
                u.name AS author_name, u.role AS author_role
         FROM inserted i
         JOIN users u ON u.id = i.user_id",
    )
    .bind(post_id)
    .bind(user.id)
    .bind(&body)
    .fetch_one(&state.db)
    .await?;

    Ok(Json(item))
}

// ---------------- ADMIN BLOG STUDIO ----------------

pub async fn admin_list_posts(
    State(state): State<AppState>,
    _admin: AdminUser,
) -> AppResult<Json<Vec<PostDetail>>> {
    let posts = sqlx::query_as::<_, PostDetail>(
        "SELECT p.id, p.slug, p.title, p.excerpt, p.content_md, p.cover_image, p.category,
                p.tags, p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
                p.published_at, p.created_at, p.updated_at, u.name AS author_name
         FROM posts p
         JOIN users u ON u.id = p.author_id
         ORDER BY p.updated_at DESC",
    )
    .fetch_all(&state.db)
    .await?;

    Ok(Json(posts))
}

pub async fn admin_create_post(
    State(state): State<AppState>,
    AdminUser(admin): AdminUser,
    Json(input): Json<UpsertPostInput>,
) -> AppResult<Json<PostDetail>> {
    if input.title.trim().len() < 3 {
        return Err(AppError::BadRequest("Post title is required.".into()));
    }
    let slug = input
        .slug
        .as_deref()
        .map(|s| s.trim())
        .filter(|s| !s.is_empty())
        .map(slugify)
        .unwrap_or_else(|| slugify(&input.title));

    let status = if input.status == "published" {
        "published"
    } else {
        "draft"
    };
    let locale = match input.locale.as_str() {
        "ka" => "ka",
        "es" => "es",
        _ => "en",
    };
    let reading_time = estimate_reading_time(&input.content_md);

    let post = sqlx::query_as::<_, PostDetail>(
        "WITH inserted AS (
            INSERT INTO posts (
                slug, author_id, title, excerpt, content_md, cover_image,
                category, tags, locale, status, reading_time_min, published_at
            )
            VALUES (
                $1, $2, $3, $4, $5, $6,
                $7, $8, $9, $10, $11,
                CASE WHEN $10 = 'published' THEN NOW() ELSE NULL END
            )
            RETURNING *
        )
        SELECT p.id, p.slug, p.title, p.excerpt, p.content_md, p.cover_image, p.category,
               p.tags, p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
               p.published_at, p.created_at, p.updated_at, u.name AS author_name
        FROM inserted p
        JOIN users u ON u.id = p.author_id",
    )
    .bind(&slug)
    .bind(admin.id)
    .bind(input.title.trim())
    .bind(input.excerpt.trim())
    .bind(&input.content_md)
    .bind(input.cover_image.trim())
    .bind(input.category.trim())
    .bind(&input.tags)
    .bind(locale)
    .bind(status)
    .bind(reading_time)
    .fetch_one(&state.db)
    .await
    .map_err(|e| {
        if let sqlx::Error::Database(ref db_err) = e {
            if db_err.code().as_deref() == Some("23505") {
                return AppError::Conflict("A post with this slug already exists.".into());
            }
        }
        AppError::Database(e)
    })?;

    Ok(Json(post))
}

pub async fn admin_update_post(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(id): Path<Uuid>,
    Json(input): Json<UpsertPostInput>,
) -> AppResult<Json<PostDetail>> {
    let status = if input.status == "published" {
        "published"
    } else {
        "draft"
    };
    let locale = match input.locale.as_str() {
        "ka" => "ka",
        "es" => "es",
        _ => "en",
    };
    let reading_time = estimate_reading_time(&input.content_md);

    let post = sqlx::query_as::<_, PostDetail>(
        "WITH updated AS (
            UPDATE posts
            SET title = $2,
                excerpt = $3,
                content_md = $4,
                cover_image = $5,
                category = $6,
                tags = $7,
                locale = $8,
                status = $9,
                reading_time_min = $10,
                published_at = CASE
                    WHEN $9 = 'published' AND published_at IS NULL THEN NOW()
                    ELSE published_at
                END,
                updated_at = NOW()
            WHERE id = $1
            RETURNING *
        )
        SELECT p.id, p.slug, p.title, p.excerpt, p.content_md, p.cover_image, p.category,
               p.tags, p.locale, p.status, p.reading_time_min, p.views_count, p.likes_count,
               p.published_at, p.created_at, p.updated_at, u.name AS author_name
        FROM updated p
        JOIN users u ON u.id = p.author_id",
    )
    .bind(id)
    .bind(input.title.trim())
    .bind(input.excerpt.trim())
    .bind(&input.content_md)
    .bind(input.cover_image.trim())
    .bind(input.category.trim())
    .bind(&input.tags)
    .bind(locale)
    .bind(status)
    .bind(reading_time)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound("Post not found.".into()))?;

    Ok(Json(post))
}

pub async fn admin_delete_post(
    State(state): State<AppState>,
    _admin: AdminUser,
    Path(id): Path<Uuid>,
) -> AppResult<Json<Value>> {
    let rows = sqlx::query("DELETE FROM posts WHERE id = $1")
        .bind(id)
        .execute(&state.db)
        .await?
        .rows_affected();

    if rows == 0 {
        return Err(AppError::NotFound("Post not found.".into()));
    }
    Ok(Json(json!({ "deleted": true })))
}
