-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users (RBAC: admin | client | student)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'client', 'student')),
    company_or_bio TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 2. Knowledge Blog Posts
CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content_md TEXT NOT NULL,
    cover_image TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Engineering',
    tags TEXT[] NOT NULL DEFAULT '{}',
    locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'ka', 'es')),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    reading_time_min INT NOT NULL DEFAULT 4,
    views_count INT NOT NULL DEFAULT 0,
    likes_count INT NOT NULL DEFAULT 0,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_posts_status_pub ON posts(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);

-- 3. Post Likes (supports signed-in users & hashed anonymous visitors)
CREATE TABLE IF NOT EXISTS post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    visitor_hash TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_like_actor CHECK (user_id IS NOT NULL OR visitor_hash IS NOT NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_post_likes_user
    ON post_likes(post_id, user_id) WHERE user_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_post_likes_visitor
    ON post_likes(post_id, visitor_hash) WHERE visitor_hash IS NOT NULL;

-- 4. Post Bookmarks (authenticated users)
CREATE TABLE IF NOT EXISTS post_bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

-- 5. Post Comments
CREATE TABLE IF NOT EXISTS post_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_post_comments_post ON post_comments(post_id, created_at ASC);

-- 6. Client Project Inquiries
CREATE TABLE IF NOT EXISTS client_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_title TEXT NOT NULL,
    scope_summary TEXT NOT NULL,
    budget_range TEXT NOT NULL,
    timeline TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'discovery', 'active', 'completed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_client_inquiries_client ON client_inquiries(client_id, created_at DESC);

-- 7. Project Milestones
CREATE TABLE IF NOT EXISTS project_milestones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    inquiry_id UUID NOT NULL REFERENCES client_inquiries(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'done')),
    deliverable_url TEXT NOT NULL DEFAULT '',
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Student Learning Tracks
CREATE TABLE IF NOT EXISTS learning_tracks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'senior')),
    description TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Student Learning Lessons
CREATE TABLE IF NOT EXISTS learning_lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    track_id UUID NOT NULL REFERENCES learning_tracks(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content_md TEXT NOT NULL,
    assignment_prompt TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Student Homework / PR Submissions
CREATE TABLE IF NOT EXISTS student_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES learning_lessons(id) ON DELETE CASCADE,
    repo_or_pr_url TEXT NOT NULL,
    live_demo_url TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'changes_requested', 'approved')),
    mentor_feedback TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_student_submissions_student ON student_submissions(student_id, created_at DESC);

-- Seed starter Academy Tracks & Lessons (idempotent)
INSERT INTO learning_tracks (slug, title, level, description, sort_order)
VALUES
    (
        'frontend-mastery',
        'Frontend Architecture & 60fps UI Craft',
        'intermediate',
        'Master React, Next.js, SvelteKit, accessible design systems, state machines, and zero-jank GPU animations.',
        1
    ),
    (
        'fullstack-typescript',
        'Production Full-Stack TypeScript',
        'intermediate',
        'End-to-end type safety, resilient REST/GraphQL APIs, PostgreSQL indexing, auth, and edge deployments.',
        2
    ),
    (
        'rust-systems-axum',
        'Rust Backend Engineering with Axum & SQLx',
        'senior',
        'Build blazing-fast async services with Tokio, Axum, compile-time checked SQL, Redis caching, and Fly.io deployments.',
        3
    )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO learning_lessons (track_id, title, content_md, assignment_prompt, sort_order)
SELECT id,
       'Designing Zero-Re-Render Interactive Animations',
       E'## Why Animations Drop Frames\n\nTriggering React state on `mousemove` or animating `filter: blur()` forces layout & GPU re-rasterization.\n\n### Golden Rules\n1. Animate `transform` and `opacity` only.\n2. Pause offscreen canvas/RAF loops with `IntersectionObserver`.\n3. Update pointer spotlights via direct CSS custom properties.',
       'Build an interactive card grid with a cursor spotlight that triggers 0 React re-renders on mousemove and achieves 60fps in Chrome Performance DevTools. Submit your GitHub repo link.',
       1
FROM learning_tracks WHERE slug = 'frontend-mastery'
AND NOT EXISTS (
    SELECT 1 FROM learning_lessons WHERE title = 'Designing Zero-Re-Render Interactive Animations'
);

INSERT INTO learning_lessons (track_id, title, content_md, assignment_prompt, sort_order)
SELECT id,
       'Type-Safe API Contracts & PostgreSQL Transactions',
       E'## Atomic State Updates\n\nWhenever you maintain a denormalized counter like `likes_count`, wrap the insert/delete and counter update inside a single PostgreSQL transaction to eliminate race conditions.',
       'Implement a transactional like/bookmark endpoint with Zod validation and optimistic UI rollback on error. Share your PR URL.',
       1
FROM learning_tracks WHERE slug = 'fullstack-typescript'
AND NOT EXISTS (
    SELECT 1 FROM learning_lessons WHERE title = 'Type-Safe API Contracts & PostgreSQL Transactions'
);

INSERT INTO learning_lessons (track_id, title, content_md, assignment_prompt, sort_order)
SELECT id,
       'Building Authenticated Axum Extractors with Argon2 & JWT',
       E'## Axum Extractors for RBAC\n\nBy implementing `FromRequestParts` for `AuthUser` and `AdminUser`, every protected handler declares its authorization boundary directly in its function signature.',
       'Create an Axum service with `/register`, `/login`, and a role-guarded `/admin/stats` endpoint using Argon2id + JWT. Submit your repo URL.',
       1
FROM learning_tracks WHERE slug = 'rust-systems-axum'
AND NOT EXISTS (
    SELECT 1 FROM learning_lessons WHERE title = 'Building Authenticated Axum Extractors with Argon2 & JWT'
);
