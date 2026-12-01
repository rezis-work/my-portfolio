export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || ""
).replace(/\/$/, "");

export const AI_BASE_URL = (
  process.env.NEXT_PUBLIC_AI_URL || ""
).replace(/\/$/, "");

export const isApiConfigured = () => API_BASE_URL.length > 0;
export const isAiConfigured = () => AI_BASE_URL.length > 0;

const TOKEN_KEY = "rezi_api_jwt";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export interface UserPublic {
  id: string;
  email: string;
  name: string;
  role: "admin" | "client" | "student";
  company_or_bio: string;
  created_at: string;
}

export interface AuthResponse {
  token: string;
  user: UserPublic;
}

export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string;
  category: string;
  tags: string[];
  locale: string;
  status: "draft" | "published";
  reading_time_min: number;
  views_count: number;
  likes_count: number;
  published_at: string | null;
  created_at: string;
  author_name: string;
}

export interface PostDetail extends PostSummary {
  content_md: string;
  updated_at: string;
  liked?: boolean;
  bookmarked?: boolean;
}

export interface CommentItem {
  id: string;
  post_id: string;
  body: string;
  created_at: string;
  author_name: string;
  author_role: string;
}

export interface MilestoneItem {
  id: string;
  inquiry_id: string;
  title: string;
  status: "pending" | "in_progress" | "done";
  deliverable_url: string;
  sort_order: number;
  created_at: string;
}

export interface InquiryWithMilestones {
  id: string;
  client_id: string;
  client_name: string;
  client_email: string;
  project_title: string;
  scope_summary: string;
  budget_range: string;
  timeline: string;
  status: "new" | "discovery" | "active" | "completed";
  created_at: string;
  updated_at: string;
  milestones: MilestoneItem[];
}

export interface LessonRow {
  id: string;
  track_id: string;
  title: string;
  content_md: string;
  assignment_prompt: string;
  sort_order: number;
}

export interface TrackWithLessons {
  id: string;
  slug: string;
  title: string;
  level: "beginner" | "intermediate" | "senior";
  description: string;
  sort_order: number;
  lessons: LessonRow[];
}

export interface SubmissionRow {
  id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  lesson_id: string;
  lesson_title: string;
  track_title: string;
  repo_or_pr_url: string;
  live_demo_url: string;
  notes: string;
  status: "submitted" | "changes_requested" | "approved";
  mentor_feedback: string;
  created_at: string;
  updated_at: string;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(
      503,
      "Rust API URL (NEXT_PUBLIC_API_URL) is not configured yet. Deploy backend/ to Fly.io and set NEXT_PUBLIC_API_URL."
    );
  }

  const token = getStoredToken();
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(
      res.status,
      typeof data?.error === "string" ? data.error : `Request failed (${res.status})`
    );
  }
  return data as T;
}

export const api = {
  // Auth
  register: (payload: {
    email: string;
    password: string;
    name: string;
    role: "client" | "student";
    company_or_bio?: string;
  }) =>
    request<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  login: (payload: { email: string; password: string }) =>
    request<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  logout: () => request<{ ok: boolean }>("/api/auth/logout", { method: "POST" }),
  me: () => request<UserPublic>("/api/auth/me"),

  // Blog (Public & Engagement)
  listPosts: (params?: { category?: string; q?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== "All") {
      qs.set("category", params.category);
    }
    if (params?.q?.trim()) qs.set("q", params.q.trim());
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return request<PostSummary[]>(`/api/posts${suffix}`);
  },
  getPost: (slug: string) => request<PostDetail>(`/api/posts/${slug}`),
  toggleLike: (slug: string) =>
    request<{ liked: boolean; likes_count: number }>(`/api/posts/${slug}/like`, {
      method: "POST",
    }),
  toggleBookmark: (slug: string) =>
    request<{ bookmarked: boolean }>(`/api/posts/${slug}/bookmark`, {
      method: "POST",
    }),
  listBookmarks: () => request<PostSummary[]>("/api/bookmarks"),
  listComments: (slug: string) =>
    request<CommentItem[]>(`/api/posts/${slug}/comments`),
  createComment: (slug: string, body: string) =>
    request<CommentItem>(`/api/posts/${slug}/comments`, {
      method: "POST",
      body: JSON.stringify({ body }),
    }),

  // Admin Blog Studio
  adminListPosts: () => request<PostDetail[]>("/api/admin/posts"),
  adminCreatePost: (payload: {
    title: string;
    slug?: string;
    excerpt: string;
    content_md: string;
    cover_image?: string;
    category: string;
    tags: string[];
    locale: string;
    status: "draft" | "published";
  }) =>
    request<PostDetail>("/api/admin/posts", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminUpdatePost: (
    id: string,
    payload: {
      title: string;
      excerpt: string;
      content_md: string;
      cover_image?: string;
      category: string;
      tags: string[];
      locale: string;
      status: "draft" | "published";
    }
  ) =>
    request<PostDetail>(`/api/admin/posts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  adminDeletePost: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/posts/${id}`, {
      method: "DELETE",
    }),

  // Client Portal
  listMyInquiries: () =>
    request<InquiryWithMilestones[]>("/api/client/inquiries"),
  createInquiry: (payload: {
    project_title: string;
    scope_summary: string;
    budget_range: string;
    timeline: string;
  }) =>
    request<InquiryWithMilestones>("/api/client/inquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminListInquiries: () =>
    request<InquiryWithMilestones[]>("/api/admin/inquiries"),
  adminUpdateInquiryStatus: (id: string, status: string) =>
    request(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  adminCreateMilestone: (
    inquiryId: string,
    payload: { title: string; deliverable_url?: string }
  ) =>
    request<MilestoneItem>(`/api/admin/inquiries/${inquiryId}/milestones`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminUpdateMilestone: (
    id: string,
    payload: { status?: string; deliverable_url?: string; title?: string }
  ) =>
    request<MilestoneItem>(`/api/admin/milestones/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  // Student Academy Hub
  listTracks: () => request<TrackWithLessons[]>("/api/student/tracks"),
  listMySubmissions: () =>
    request<SubmissionRow[]>("/api/student/submissions"),
  createSubmission: (payload: {
    lesson_id: string;
    repo_or_pr_url: string;
    live_demo_url?: string;
    notes?: string;
  }) =>
    request<SubmissionRow>("/api/student/submissions", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  adminListSubmissions: () =>
    request<SubmissionRow[]>("/api/admin/submissions"),
  adminReviewSubmission: (
    id: string,
    payload: { status: string; mentor_feedback: string }
  ) =>
    request<SubmissionRow>(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  adminCreateLesson: (payload: {
    track_id: string;
    title: string;
    content_md: string;
    assignment_prompt: string;
  }) =>
    request<LessonRow>("/api/admin/lessons", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export interface BlogAiSource {
  slug: string;
  title: string;
  section: string;
  snippet: string;
  score: number;
}

export interface BlogAiResponse {
  answer: string;
  intent: string;
  used_cross_blog: boolean;
  sources: BlogAiSource[];
  follow_ups: string[];
}

export async function chatWithBlogAi(payload: {
  slug: string;
  post_title: string;
  question: string;
  mode?: "concise" | "detailed";
  history: { role: "user" | "assistant"; content: string }[];
}): Promise<BlogAiResponse> {
  if (!AI_BASE_URL) {
    throw new ApiError(
      503,
      "NEXT_PUBLIC_AI_URL is not configured yet. Set it to your Fly.io LangGraph AI URL."
    );
  }
  const res = await fetch(`${AI_BASE_URL}/api/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail =
      typeof data?.detail === "string"
        ? data.detail
        : typeof data?.error === "string"
        ? data.error
        : `AI request failed (${res.status})`;
    throw new ApiError(res.status, detail);
  }
  return data as BlogAiResponse;
}

// Starter preview articles shown cleanly before NEXT_PUBLIC_API_URL is attached
export const FALLBACK_PREVIEW_POSTS: PostDetail[] = [
  {
    id: "preview-rust-axum",
    slug: "high-throughput-apis-with-rust-axum-fly",
    title:
      "Architecting High-Throughput APIs with Rust, Axum, PostgreSQL & Redis",
    excerpt:
      "How I structure production Rust backends with zero-cost extractors, transactional SQLx queries, and Redis rate limiting on Fly.io.",
    content_md: `# Architecting High-Throughput APIs with Rust & Axum

When latency budgets are measured in single-digit milliseconds, **Rust + Tokio + Axum** gives you deterministic memory behavior and compile-time safety.

## 1. Role Guards as Zero-Cost Extractors

Encode RBAC directly into every handler signature so unauthorized requests never reach business logic:

\`\`\`rust
pub async fn admin_create_post(
    State(state): State<AppState>,
    AdminUser(admin): AdminUser,
    Json(input): Json<UpsertPostInput>,
) -> AppResult<Json<PostDetail>> {
    // Guaranteed authenticated admin at compile time
}
\`\`\`

## 2. Transactional Like Counters

Always wrap like toggles and counter updates inside a single \`sqlx\` PostgreSQL transaction so concurrent clicks never drift.

## 3. Global Deployments on Fly.io

Multi-stage Docker builds keep the final Axum binary tiny with instant cold starts right next to Fly PostgreSQL and Fly Redis.`,
    cover_image: "",
    category: "Rust & Backend",
    tags: ["Rust", "Axum", "PostgreSQL", "Redis", "Fly.io"],
    locale: "en",
    status: "published",
    reading_time_min: 5,
    views_count: 142,
    likes_count: 38,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    author_name: "Rezi Karanadze",
  },
  {
    id: "preview-120fps",
    slug: "zero-jank-120fps-web-animations",
    title:
      "Why Modern Web Apps Lag on Scroll — And How to Hit 120fps Everywhere",
    excerpt:
      "Practical profiling lessons from Headspace, Philips, and Tory Burch: killing GPU blur overdraw, pausing offscreen canvas loops, and direct-DOM spotlights.",
    content_md: `# Hitting 120fps Scroll Performance on Modern Web Apps

Beautiful animations only feel premium when scrolling stays completely fluid on both MacBooks and mobile Safari.

## Three Silent FPS Killers

- **Full-viewport backdrop-blur & SVG noise filters** force GPU re-rasterization on every scroll tick.
- **Per-mousemove React state** triggers unnecessary reconciliation while hovering cards.
- **Unbounded requestAnimationFrame loops** keep burning CPU even when scrolled offscreen.

## The Fix

\`\`\`ts
const observer = new IntersectionObserver(([entry]) => {
  isVisible = Boolean(entry?.isIntersecting);
});
\`\`\`

Pair that with direct DOM CSS custom properties for hover spotlights and transform-only animations.`,
    cover_image: "",
    category: "Frontend Craft",
    tags: ["TypeScript", "React", "Next.js", "Performance"],
    locale: "en",
    status: "published",
    reading_time_min: 4,
    views_count: 118,
    likes_count: 29,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    author_name: "Rezi Karanadze",
  },
];
