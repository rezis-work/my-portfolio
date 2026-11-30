use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, FromRow)]
pub struct UserPublic {
    pub id: Uuid,
    pub email: String,
    pub name: String,
    pub role: String,
    pub company_or_bio: String,
    pub created_at: DateTime<Utc>,
}

#[derive(Debug, Clone, FromRow)]
pub struct UserRecord {
    pub id: Uuid,
    pub email: String,
    pub password_hash: String,
    pub name: String,
    pub role: String,
    pub company_or_bio: String,
    pub created_at: DateTime<Utc>,
}

impl From<UserRecord> for UserPublic {
    fn from(u: UserRecord) -> Self {
        Self {
            id: u.id,
            email: u.email,
            name: u.name,
            role: u.role,
            company_or_bio: u.company_or_bio,
            created_at: u.created_at,
        }
    }
}

#[derive(Debug, Deserialize)]
pub struct RegisterInput {
    pub email: String,
    pub password: String,
    pub name: String,
    pub role: String, // only "client" or "student" allowed publicly
    #[serde(default)]
    pub company_or_bio: String,
}

#[derive(Debug, Deserialize)]
pub struct LoginInput {
    pub email: String,
    pub password: String,
}

#[derive(Debug, Serialize)]
pub struct AuthResponse {
    pub token: String,
    pub user: UserPublic,
}

#[derive(Debug, Clone, Serialize, FromRow)]
pub struct PostSummary {
    pub id: Uuid,
    pub slug: String,
    pub title: String,
    pub excerpt: String,
    pub cover_image: String,
    pub category: String,
    pub tags: Vec<String>,
    pub locale: String,
    pub status: String,
    pub reading_time_min: i32,
    pub views_count: i32,
    pub likes_count: i32,
    pub published_at: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
    pub author_name: String,
}

#[derive(Debug, Clone, Serialize, FromRow)]
pub struct PostDetail {
    pub id: Uuid,
    pub slug: String,
    pub title: String,
    pub excerpt: String,
    pub content_md: String,
    pub cover_image: String,
    pub category: String,
    pub tags: Vec<String>,
    pub locale: String,
    pub status: String,
    pub reading_time_min: i32,
    pub views_count: i32,
    pub likes_count: i32,
    pub published_at: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
    pub author_name: String,
}

#[derive(Debug, Serialize)]
pub struct PostDetailResponse {
    #[serde(flatten)]
    pub post: PostDetail,
    pub liked: bool,
    pub bookmarked: bool,
}

#[derive(Debug, Deserialize)]
pub struct UpsertPostInput {
    pub title: String,
    pub slug: Option<String>,
    pub excerpt: String,
    pub content_md: String,
    #[serde(default)]
    pub cover_image: String,
    #[serde(default = "default_category")]
    pub category: String,
    #[serde(default)]
    pub tags: Vec<String>,
    #[serde(default = "default_locale")]
    pub locale: String,
    #[serde(default = "default_draft")]
    pub status: String,
}

fn default_category() -> String {
    "Engineering".to_string()
}

fn default_locale() -> String {
    "en".to_string()
}

fn default_draft() -> String {
    "draft".to_string()
}

#[derive(Debug, Serialize, FromRow)]
pub struct CommentItem {
    pub id: Uuid,
    pub post_id: Uuid,
    pub body: String,
    pub created_at: DateTime<Utc>,
    pub author_name: String,
    pub author_role: String,
}

#[derive(Debug, Deserialize)]
pub struct CreateCommentInput {
    pub body: String,
}

#[derive(Debug, Serialize, FromRow)]
pub struct MilestoneItem {
    pub id: Uuid,
    pub inquiry_id: Uuid,
    pub title: String,
    pub status: String,
    pub deliverable_url: String,
    pub sort_order: i32,
    pub created_at: DateTime<Utc>,
}

#[derive(Debug, Serialize, FromRow)]
pub struct InquiryRow {
    pub id: Uuid,
    pub client_id: Uuid,
    pub client_name: String,
    pub client_email: String,
    pub project_title: String,
    pub scope_summary: String,
    pub budget_range: String,
    pub timeline: String,
    pub status: String,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Serialize)]
pub struct InquiryWithMilestones {
    #[serde(flatten)]
    pub inquiry: InquiryRow,
    pub milestones: Vec<MilestoneItem>,
}

#[derive(Debug, Deserialize)]
pub struct CreateInquiryInput {
    pub project_title: String,
    pub scope_summary: String,
    pub budget_range: String,
    pub timeline: String,
}

#[derive(Debug, Deserialize)]
pub struct UpdateInquiryStatusInput {
    pub status: String,
}

#[derive(Debug, Deserialize)]
pub struct CreateMilestoneInput {
    pub title: String,
    #[serde(default)]
    pub deliverable_url: String,
}

#[derive(Debug, Deserialize)]
pub struct UpdateMilestoneInput {
    pub status: Option<String>,
    pub deliverable_url: Option<String>,
    pub title: Option<String>,
}

#[derive(Debug, Serialize, FromRow)]
pub struct TrackRow {
    pub id: Uuid,
    pub slug: String,
    pub title: String,
    pub level: String,
    pub description: String,
    pub sort_order: i32,
}

#[derive(Debug, Serialize, FromRow)]
pub struct LessonRow {
    pub id: Uuid,
    pub track_id: Uuid,
    pub title: String,
    pub content_md: String,
    pub assignment_prompt: String,
    pub sort_order: i32,
}

#[derive(Debug, Serialize)]
pub struct TrackWithLessons {
    #[serde(flatten)]
    pub track: TrackRow,
    pub lessons: Vec<LessonRow>,
}

#[derive(Debug, Serialize, FromRow)]
pub struct SubmissionRow {
    pub id: Uuid,
    pub student_id: Uuid,
    pub student_name: String,
    pub student_email: String,
    pub lesson_id: Uuid,
    pub lesson_title: String,
    pub track_title: String,
    pub repo_or_pr_url: String,
    pub live_demo_url: String,
    pub notes: String,
    pub status: String,
    pub mentor_feedback: String,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize)]
pub struct CreateSubmissionInput {
    pub lesson_id: Uuid,
    pub repo_or_pr_url: String,
    #[serde(default)]
    pub live_demo_url: String,
    #[serde(default)]
    pub notes: String,
}

#[derive(Debug, Deserialize)]
pub struct ReviewSubmissionInput {
    pub status: String,
    pub mentor_feedback: String,
}

#[derive(Debug, Deserialize)]
pub struct CreateLessonInput {
    pub track_id: Uuid,
    pub title: String,
    pub content_md: String,
    pub assignment_prompt: String,
}
