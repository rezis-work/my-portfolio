# Rezi Portfolio — Rust Axum API (`Fly.io` + PostgreSQL + Redis)

High-performance async backend built in **Rust**, **Axum 0.7**, **Tokio**, **SQLx (PostgreSQL)**, **Redis**, **Argon2id**, and **JWT**.

## Features
- **Email & Password Authentication** with Argon2id password hashing, JWT HS256 tokens, HTTP-only cookies + Bearer fallback, and strict RBAC (`admin` | `client` | `student`).
- **Self-Hosted Knowledge Blog** (`/api/posts`, `/api/posts/:slug`, `/api/posts/:slug/like`, `/api/posts/:slug/bookmark`, `/api/posts/:slug/comments`, plus `/api/admin/posts`).
- **Transactional Likes & Redis Rate Limiting** (protects auth, likes, and comments from spam; deduplicates both signed-in users and anonymous visitors).
- **Client Portal** (`/api/client/inquiries`, `/api/admin/inquiries`, `/api/admin/milestones`).
- **Student Academy Hub** (`/api/student/tracks`, `/api/student/submissions`, `/api/admin/submissions`, `/api/admin/lessons`).

## One-Command Deploy to Fly.io (Postgres + Redis + Rust API)
```bash
cd backend
chmod +x deploy-fly.sh
./deploy-fly.sh
```

Then point your Vercel frontend to the live Fly.io API URL:
```bash
npx vercel env add NEXT_PUBLIC_API_URL production
# value: https://rezi-portfolio-api.fly.dev
```

## Local Development
```bash
cd backend
cp .env.example .env
# Start local Postgres & Redis, then:
cargo run
```
