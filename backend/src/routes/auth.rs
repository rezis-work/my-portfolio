use crate::{
    auth::{
        check_rate_limit, hash_password, sign_jwt, verify_password, AuthUser, AUTH_COOKIE,
    },
    error::{AppError, AppResult},
    models::{AuthResponse, LoginInput, RegisterInput, UserPublic, UserRecord},
    AppState,
};
use axum::{extract::State, http::HeaderMap, Json};
use axum_extra::extract::cookie::{Cookie, CookieJar, SameSite};
use serde_json::{json, Value};

fn build_session_cookie(token: String, secure: bool) -> Cookie<'static> {
    let mut c = Cookie::new(AUTH_COOKIE, token);
    c.set_path("/");
    c.set_http_only(true);
    c.set_secure(secure);
    c.set_same_site(if secure {
        SameSite::None
    } else {
        SameSite::Lax
    });
    c
}

fn client_ip(headers: &HeaderMap) -> String {
    headers
        .get("fly-client-ip")
        .or_else(|| headers.get("x-forwarded-for"))
        .and_then(|v| v.to_str().ok())
        .unwrap_or("local")
        .to_string()
}

pub async fn register(
    State(state): State<AppState>,
    headers: HeaderMap,
    jar: CookieJar,
    Json(input): Json<RegisterInput>,
) -> AppResult<(CookieJar, Json<AuthResponse>)> {
    let ip = client_ip(&headers);
    check_rate_limit(&state, &format!("rl:register:{}", ip), 12, 300).await?;

    let email = input.email.trim().to_lowercase();
    let name = input.name.trim().to_string();
    let role = input.role.trim().to_lowercase();

    if !email.contains('@') || email.len() < 5 {
        return Err(AppError::BadRequest("Please enter a valid email address.".into()));
    }
    if input.password.len() < 8 {
        return Err(AppError::BadRequest(
            "Password must be at least 8 characters.".into(),
        ));
    }
    if name.len() < 2 {
        return Err(AppError::BadRequest("Please enter your full name.".into()));
    }
    if role != "client" && role != "student" {
        return Err(AppError::BadRequest(
            "Role must be either 'client' or 'student'.".into(),
        ));
    }

    let existing: Option<(uuid::Uuid,)> =
        sqlx::query_as("SELECT id FROM users WHERE email = $1")
            .bind(&email)
            .fetch_optional(&state.db)
            .await?;

    if existing.is_some() {
        return Err(AppError::Conflict(
            "An account with this email already exists.".into(),
        ));
    }

    let password_hash = hash_password(&input.password)?;

    // Only promote to admin if email matches configured ADMIN_EMAIL
    let final_role = if email == state.config.admin_email {
        "admin".to_string()
    } else {
        role
    };

    let user = sqlx::query_as::<_, UserPublic>(
        "INSERT INTO users (email, password_hash, name, role, company_or_bio)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, email, name, role, company_or_bio, created_at",
    )
    .bind(&email)
    .bind(&password_hash)
    .bind(&name)
    .bind(&final_role)
    .bind(input.company_or_bio.trim())
    .fetch_one(&state.db)
    .await?;

    let token = sign_jwt(user.id, &user.email, &user.role, &state.config.jwt_secret)?;
    let jar = jar.add(build_session_cookie(token.clone(), state.config.cookie_secure));

    Ok((jar, Json(AuthResponse { token, user })))
}

pub async fn login(
    State(state): State<AppState>,
    headers: HeaderMap,
    jar: CookieJar,
    Json(input): Json<LoginInput>,
) -> AppResult<(CookieJar, Json<AuthResponse>)> {
    let ip = client_ip(&headers);
    check_rate_limit(&state, &format!("rl:login:{}", ip), 20, 300).await?;

    let email = input.email.trim().to_lowercase();
    let user = sqlx::query_as::<_, UserRecord>(
        "SELECT id, email, password_hash, name, role, company_or_bio, created_at
         FROM users WHERE email = $1",
    )
    .bind(&email)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::Unauthorized("Invalid email or password.".into()))?;

    if !verify_password(&input.password, &user.password_hash) {
        return Err(AppError::Unauthorized("Invalid email or password.".into()));
    }

    let token = sign_jwt(user.id, &user.email, &user.role, &state.config.jwt_secret)?;
    let jar = jar.add(build_session_cookie(token.clone(), state.config.cookie_secure));

    Ok((
        jar,
        Json(AuthResponse {
            token,
            user: user.into(),
        }),
    ))
}

pub async fn logout(
    State(state): State<AppState>,
    jar: CookieJar,
) -> AppResult<(CookieJar, Json<Value>)> {
    let mut removal = Cookie::from(AUTH_COOKIE);
    removal.set_path("/");
    removal.set_secure(state.config.cookie_secure);
    let jar = jar.remove(removal);
    Ok((jar, Json(json!({ "ok": true }))))
}

pub async fn me(
    State(state): State<AppState>,
    auth: AuthUser,
) -> AppResult<Json<UserPublic>> {
    let user = sqlx::query_as::<_, UserPublic>(
        "SELECT id, email, name, role, company_or_bio, created_at
         FROM users WHERE id = $1",
    )
    .bind(auth.id)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::Unauthorized("User account not found.".into()))?;

    Ok(Json(user))
}
