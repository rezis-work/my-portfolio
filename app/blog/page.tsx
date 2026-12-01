"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PortalHeader } from "@/components/PortalHeader";
import {
  api,
  FALLBACK_PREVIEW_POSTS,
  isApiConfigured,
  PostSummary,
} from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import {
  FiArrowUpRight,
  FiClock,
  FiEdit3,
  FiEye,
  FiHeart,
  FiSearch,
} from "react-icons/fi";

const BLOG_CATEGORIES = [
  "All",
  "Rust & Backend",
  "Frontend Craft",
  "Engineering",
  "Architecture",
  "Career",
];

export default function BlogPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      if (!isApiConfigured()) {
        setPosts(FALLBACK_PREVIEW_POSTS);
        setPreviewMode(true);
        setLoading(false);
        return;
      }
      try {
        const data = await api.listPosts({ category, q: query });
        if (active) {
          setPosts(data);
          setPreviewMode(false);
        }
      } catch {
        if (active) {
          setPosts(FALLBACK_PREVIEW_POSTS);
          setPreviewMode(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    const debounce = setTimeout(load, 180);
    return () => {
      active = false;
      clearTimeout(debounce);
    };
  }, [category, query]);

  const visiblePosts = useMemo(() => {
    if (!previewMode) return posts;
    return posts.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [posts, previewMode, category, query]);

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-xs uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">
              Engineering Notes &amp; Deep Dives
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
              Rezi&apos;s <span className="gradient-text">Knowledge Blog</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-white/65">
              Production lessons in TypeScript, Rust &amp; Axum, distributed
              systems, 120fps web animations, and engineering mentorship.
            </p>
          </div>

          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg hover:opacity-95"
            >
              <FiEdit3 className="h-4 w-4" />
              Write New Post
            </Link>
          )}
        </div>

        {previewMode && (
          <div className="mb-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-xs text-cyan-800 dark:text-cyan-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Preview Mode:</strong> Showing starter articles. Deploy{" "}
              <code className="font-mono">backend/</code> to Fly.io and configure{" "}
              <code className="font-mono">NEXT_PUBLIC_API_URL</code> for live
              PostgreSQL posts, likes &amp; comments.
            </span>
          </div>
        )}

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Rust, TypeScript, animations..."
              className="w-full rounded-full border border-slate-300 dark:border-white/12 bg-white dark:bg-obsidian-100 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    category === cat
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white"
                      : "border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-slate-600 dark:text-white/70 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-64 rounded-3xl surface-card animate-pulse"
              />
            ))}
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="rounded-3xl surface-card p-12 text-center">
            <p className="font-mono text-sm text-slate-500 dark:text-white/55">
              No knowledge posts match your filter yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visiblePosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group rounded-3xl surface-card p-6 sm:p-7 flex flex-col justify-between transition-all hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="rounded-full bg-emerald-500/12 border border-emerald-500/25 px-3 py-0.5 text-emerald-700 dark:text-emerald-300">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-white/50">
                      <FiClock className="h-3 w-3" />
                      {post.reading_time_min} min read
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block mt-4">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-white/65 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </Link>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-white/75"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-4 font-mono text-slate-500 dark:text-white/55">
                    <span className="inline-flex items-center gap-1.5">
                      <FiHeart className="h-3.5 w-3.5 text-rose-500" />
                      {post.likes_count}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiEye className="h-3.5 w-3.5 text-cyan-500" />
                      {post.views_count}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-300 hover:underline"
                  >
                    Read Article
                    <FiArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
