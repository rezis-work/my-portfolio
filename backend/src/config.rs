use std::env;

#[derive(Clone, Debug)]
pub struct Config {
    pub port: u16,
    pub database_url: String,
    pub redis_url: Option<String>,
    pub jwt_secret: String,
    pub admin_email: String,
    pub admin_password: Option<String>,
    pub allowed_origins: Vec<String>,
    pub cookie_secure: bool,
}

impl Config {
    pub fn from_env() -> Self {
        let port = env::var("PORT")
            .ok()
            .and_then(|p| p.parse::<u16>().ok())
            .unwrap_or(8080);

        let database_url = env::var("DATABASE_URL")
            .expect("DATABASE_URL must be set (e.g. postgres://...)");

        let redis_url = env::var("REDIS_URL").ok().filter(|s| !s.trim().is_empty());

        let jwt_secret = env::var("JWT_SECRET")
            .expect("JWT_SECRET must be set (use a 32+ byte random string)");

        let admin_email = env::var("ADMIN_EMAIL")
            .unwrap_or_else(|_| "karanadzerevazi@gmail.com".to_string())
            .to_lowercase();

        let admin_password = env::var("ADMIN_PASSWORD")
            .ok()
            .filter(|s| !s.trim().is_empty());

        let allowed_origins = env::var("ALLOWED_ORIGINS")
            .unwrap_or_else(|_| {
                "http://localhost:3000,https://rezis-portfolio.vercel.app,https://rezis-portfolio-rezis-work.vercel.app"
                    .to_string()
            })
            .split(',')
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();

        let cookie_secure = env::var("COOKIE_SECURE")
            .map(|v| v == "true" || v == "1")
            .unwrap_or(true);

        Self {
            port,
            database_url,
            redis_url,
            jwt_secret,
            admin_email,
            admin_password,
            allowed_origins,
            cookie_secure,
        }
    }
}
