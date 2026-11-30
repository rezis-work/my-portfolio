mod auth;
mod config;
mod error;
mod models;
mod routes;

use axum::{
    http::{header, HeaderValue, Method},
    routing::{delete, get, patch, post},
    Json, Router,
};
use config::Config;
use redis::aio::ConnectionManager;
use serde_json::json;
use sqlx::{postgres::PgPoolOptions, PgPool};
use std::net::SocketAddr;
use tower_http::{cors::CorsLayer, trace::TraceLayer};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub redis: Option<ConnectionManager>,
    pub config: Config,
}

async fn seed_admin_and_posts(state: &AppState) {
    let Some(ref admin_pw) = state.config.admin_password else {
        tracing::info!("ADMIN_PASSWORD not set; skipping admin auto-seed.");
        return;
    };

    let existing: Option<(uuid::Uuid,)> =
        sqlx::query_as("SELECT id FROM users WHERE email = $1")
            .bind(&state.config.admin_email)
            .fetch_optional(&state.db)
            .await
            .ok()
            .flatten();

    let admin_id = if let Some((id,)) = existing {
        let _ = sqlx::query("UPDATE users SET role = 'admin' WHERE id = $1")
            .bind(id)
            .execute(&state.db)
            .await;
        id
    } else if let Ok(hash) = auth::hash_password(admin_pw) {
        match sqlx::query_scalar::<_, uuid::Uuid>(
            "INSERT INTO users (email, password_hash, name, role, company_or_bio)
             VALUES ($1, $2, 'Rezi Karanadze', 'admin', 'Senior Full-Stack & Forward Deployed Engineer')
             RETURNING id",
        )
        .bind(&state.config.admin_email)
        .bind(&hash)
        .fetch_one(&state.db)
        .await
        {
            Ok(id) => {
                tracing::info!("Seeded admin user: {}", state.config.admin_email);
                id
            }
            Err(e) => {
                tracing::warn!("Admin seed skipped: {}", e);
                return;
            }
        }
    } else {
        return;
    };

    // Seed two flagship knowledge articles if blog is empty
    let post_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM posts")
        .fetch_one(&state.db)
        .await
        .unwrap_or(0);

    if post_count == 0 {
        let _ = sqlx::query(
            "INSERT INTO posts (slug, author_id, title, excerpt, content_md, category, tags, locale, status, reading_time_min, published_at)
             VALUES
             (
                'high-throughput-apis-with-rust-axum-fly',
                $1,
                'Architecting High-Throughput APIs with Rust, Axum, PostgreSQL & Redis',
                'How I structure production Rust backends with zero-cost extractors, transactional SQLx queries, and Redis rate limiting on Fly.io.',
                E'# Architecting High-Throughput APIs with Rust & Axum\n\nWhen latency budgets are measured in single-digit milliseconds, **Rust + Tokio + Axum** gives you deterministic memory behavior and compile-time safety.\n\n## 1. Role Guards as Zero-Cost Extractors\n\nInstead of repeating permission checks inside handlers, encode RBAC directly into the handler signature:\n\n```rust\npub async fn admin_create_post(\n    State(state): State<AppState>,\n    AdminUser(admin): AdminUser,\n    Json(input): Json<UpsertPostInput>,\n) -> AppResult<Json<PostDetail>> {\n    // Guaranteed authenticated admin at compile time\n}\n```\n\n## 2. Transactional Counters\n\nAlways wrap like toggles and counter updates inside a single `sqlx` transaction so concurrent clicks never drift.\n\n## 3. Deploying Globally on Fly.io\n\nMulti-stage Docker builds keep the final Axum binary under 25MB with sub-second cold boots next to Fly Postgres & Redis.',
                'Rust & Backend',
                ARRAY['Rust', 'Axum', 'PostgreSQL', 'Redis', 'Fly.io'],
                'en',
                'published',
                5,
                NOW()
             ),
             (
                'zero-jank-120fps-web-animations',
                $1,
                'Why Modern Web Apps Lag on Scroll — And How to Hit 120fps Everywhere',
                'Practical profiling lessons from Headspace, Philips, and Tory Burch: killing GPU blur overdraw, pausing offscreen canvas loops, and direct-DOM spotlights.',
                E'# Hitting 120fps Scroll Performance on Modern Web Apps\n\nBeautiful animations only feel premium when scrolling stays completely fluid on both MacBooks and mobile Safari.\n\n## Three Silent FPS Killers\n\n1. **Full-viewport `backdrop-blur` & `feTurbulence` overlays** — force GPU texture re-rasterization on every scroll tick.\n2. **Per-`mousemove` React `useState`** — triggers unnecessary component tree reconciliation while hovering.\n3. **Unbounded `requestAnimationFrame` loops** — keep burning CPU even after the hero scrolls offscreen.\n\n## The Fix\n\n```ts\n// Pause canvas loops automatically offscreen\nconst observer = new IntersectionObserver(([entry]) => {\n  isVisible = Boolean(entry?.isIntersecting);\n});\n```\n\nPair that with direct DOM CSS custom properties for hover spotlights and `transform`-only animations for buttery 120Hz motion.',
                'Frontend Craft',
                ARRAY['TypeScript', 'React', 'Next.js', 'Performance', 'Animations'],
                'en',
                'published',
                4,
                NOW() - INTERVAL '2 days'
             )",
        )
        .bind(admin_id)
        .execute(&state.db)
        .await;
    }
}

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();

    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "rezi_portfolio_api=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let config = Config::from_env();

    let db = PgPoolOptions::new()
        .max_connections(15)
        .connect(&config.database_url)
        .await
        .expect("Failed to connect to PostgreSQL");

    sqlx::migrate!("./migrations")
        .run(&db)
        .await
        .expect("Failed to run SQLx migrations");

    let redis = if let Some(ref url) = config.redis_url {
        match redis::Client::open(url.as_str()) {
            Ok(client) => match ConnectionManager::new(client).await {
                Ok(mgr) => {
                    tracing::info!("Connected to Redis on Fly.io");
                    Some(mgr)
                }
                Err(e) => {
                    tracing::warn!("Redis connection failed (continuing without Redis): {}", e);
                    None
                }
            },
            Err(e) => {
                tracing::warn!("Invalid REDIS_URL (continuing without Redis): {}", e);
                None
            }
        }
    } else {
        tracing::info!("REDIS_URL not configured; rate limiter running in pass-through mode.");
        None
    };

    let state = AppState {
        db,
        redis,
        config: config.clone(),
    };

    seed_admin_and_posts(&state).await;

    let origins: Vec<HeaderValue> = config
        .allowed_origins
        .iter()
        .filter_map(|o| HeaderValue::from_str(o).ok())
        .collect();

    let cors = CorsLayer::new()
        .allow_origin(origins)
        .allow_methods([
            Method::GET,
            Method::POST,
            Method::PATCH,
            Method::PUT,
            Method::DELETE,
            Method::OPTIONS,
        ])
        .allow_headers([header::CONTENT_TYPE, header::AUTHORIZATION, header::ACCEPT])
        .allow_credentials(true);

    let app = Router::new()
        .route(
            "/health",
            get(|| async { Json(json!({ "status": "ok", "service": "rezi-portfolio-api" })) }),
        )
        // Auth (Email + Password + JWT/Cookie)
        .route("/api/auth/register", post(routes::auth::register))
        .route("/api/auth/login", post(routes::auth::login))
        .route("/api/auth/logout", post(routes::auth::logout))
        .route("/api/auth/me", get(routes::auth::me))
        // Knowledge Blog (Public + Engagement + Admin)
        .route("/api/posts", get(routes::posts::list_published_posts))
        .route("/api/posts/:slug", get(routes::posts::get_post_by_slug))
        .route("/api/posts/:slug/like", post(routes::posts::toggle_like))
        .route("/api/posts/:slug/bookmark", post(routes::posts::toggle_bookmark))
        .route("/api/bookmarks", get(routes::posts::list_my_bookmarks))
        .route(
            "/api/posts/:slug/comments",
            get(routes::posts::list_comments).post(routes::posts::create_comment),
        )
        .route(
            "/api/admin/posts",
            get(routes::posts::admin_list_posts).post(routes::posts::admin_create_post),
        )
        .route(
            "/api/admin/posts/:id",
            patch(routes::posts::admin_update_post).delete(routes::posts::admin_delete_post),
        )
        // Client Portal
        .route(
            "/api/client/inquiries",
            get(routes::client::list_my_inquiries).post(routes::client::create_inquiry),
        )
        .route("/api/admin/inquiries", get(routes::client::admin_list_inquiries))
        .route(
            "/api/admin/inquiries/:id",
            patch(routes::client::admin_update_inquiry_status),
        )
        .route(
            "/api/admin/inquiries/:id/milestones",
            post(routes::client::admin_create_milestone),
        )
        .route(
            "/api/admin/milestones/:id",
            patch(routes::client::admin_update_milestone),
        )
        // Student Academy Hub
        .route("/api/student/tracks", get(routes::student::list_tracks))
        .route(
            "/api/student/submissions",
            get(routes::student::list_my_submissions).post(routes::student::create_submission),
        )
        .route(
            "/api/admin/submissions",
            get(routes::student::admin_list_submissions),
        )
        .route(
            "/api/admin/submissions/:id",
            patch(routes::student::admin_review_submission),
        )
        .route("/api/admin/lessons", post(routes::student::admin_create_lesson))
        .layer(cors)
        .layer(TraceLayer::new_for_http())
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], config.port));
    tracing::info!("Rezi Rust Axum API listening on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Failed to bind TCP listener");
    axum::serve(listener, app).await.expect("Server crashed");
}
