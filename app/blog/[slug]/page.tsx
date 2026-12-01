"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { PortalHeader } from "@/components/PortalHeader";
import { BlogAIChatbot } from "@/components/BlogAIChatbot";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import {
  extractHeadings,
  MarkdownRenderer,
} from "@/components/ui/MarkdownRenderer";
import {
  api,
  CommentItem,
  FALLBACK_PREVIEW_POSTS,
  isApiConfigured,
  PostDetail,
} from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import {
  FiArrowLeft,
  FiBookmark,
  FiCheck,
  FiClock,
  FiCpu,
  FiEye,
  FiHeart,
  FiList,
  FiMessageSquare,
  FiSend,
  FiShare2,
} from "react-icons/fi";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const { user } = useAuth();

  const [post, setPost] = useState<PostDetail | null>(null);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [commentBody, setCommentBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [likePop, setLikePop] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [activeHeading, setActiveHeading] = useState("");
  const [openAiTick, setOpenAiTick] = useState(0);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    const load = async () => {
      setLoading(true);
      if (!isApiConfigured()) {
        const match =
          FALLBACK_PREVIEW_POSTS.find((p) => p.slug === slug) ||
          FALLBACK_PREVIEW_POSTS[0];
        setPost(match);
        setLikesCount(match.likes_count);
        setLoading(false);
        return;
      }
      try {
        const [detail, list] = await Promise.all([
          api.getPost(slug),
          api.listComments(slug).catch(() => []),
        ]);
        if (!active) return;
        setPost(detail);
        setLiked(Boolean(detail.liked));
        setLikesCount(detail.likes_count);
        setBookmarked(Boolean(detail.bookmarked));
        setComments(list);
      } catch {
        const fallback = FALLBACK_PREVIEW_POSTS.find((p) => p.slug === slug);
        if (active && fallback) {
          setPost(fallback);
          setLikesCount(fallback.likes_count);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  const headings = useMemo(
    () => (post ? extractHeadings(post.content_md) : []),
    [post]
  );

  // Track active section in Table of Contents
  useEffect(() => {
    if (!headings.length) return;
    const observers: IntersectionObserver[] = [];

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveHeading(h.id);
          });
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [headings]);

  const handleToggleLike = async () => {
    setLikePop(true);
    setTimeout(() => setLikePop(false), 420);

    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount((c) => Math.max(0, c + (nextLiked ? 1 : -1)));

    if (!isApiConfigured() || !post) return;
    try {
      const res = await api.toggleLike(post.slug);
      setLiked(res.liked);
      setLikesCount(res.likes_count);
    } catch (err) {
      setLiked(!nextLiked);
      setLikesCount((c) => Math.max(0, c + (nextLiked ? -1 : 1)));
      setStatusMsg(err instanceof Error ? err.message : "Could not toggle like.");
    }
  };

  const handleToggleBookmark = async () => {
    if (!user) {
      setStatusMsg("Sign in to bookmark posts to your Student / Client portal.");
      return;
    }
    if (!isApiConfigured() || !post) return;
    try {
      const res = await api.toggleBookmark(post.slug);
      setBookmarked(res.bookmarked);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Bookmark failed.");
    }
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBody.trim() || !post) return;
    if (!isApiConfigured()) {
      setStatusMsg("Deploy the Rust Axum API to enable live comments.");
      return;
    }
    try {
      const created = await api.createComment(post.slug, commentBody.trim());
      setComments((prev) => [...prev, created]);
      setCommentBody("");
      setStatusMsg("");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to post comment.");
    }
  };

  const formattedDate = post?.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <PortalHeader />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-white/55 hover:text-emerald-600 dark:hover:text-emerald-300 mb-6"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back to Knowledge Blog
        </Link>

        {loading ? (
          <div className="h-96 rounded-3xl surface-card animate-pulse" />
        ) : !post ? (
          <div className="rounded-3xl surface-card p-10 text-center">
            <h1 className="font-display text-2xl font-bold">Article not found</h1>
            <Link
              href="/blog"
              className="mt-4 inline-block text-sm text-emerald-500 underline"
            >
              Return to all posts
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Main Editorial Column */}
            <div className="xl:col-span-8 min-w-0">
              <article className="rounded-3xl surface-card p-6 sm:p-10 lg:p-12">
                {/* Editorial Header */}
                <header>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                      {post.category}
                    </span>
                    {formattedDate && (
                      <span className="text-slate-500 dark:text-white/45">
                        {formattedDate}
                      </span>
                    )}
                    <span className="text-slate-300 dark:text-white/20">·</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-white/50">
                      <FiClock className="h-3 w-3" />
                      {post.reading_time_min} min read
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-white/50">
                      <FiEye className="h-3 w-3" />
                      {post.views_count}
                    </span>
                  </div>

                  <h1 className="mt-5 font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-950 dark:text-white leading-[1.14]">
                    {post.title}
                  </h1>

                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-white/75"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Author + Engagement Bar */}
                  <div className="mt-7 py-4 border-y border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 font-display text-xs font-bold text-white">
                        RK
                      </div>
                      <div className="leading-tight">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {post.author_name}
                        </p>
                        <p className="font-mono text-[10px] text-slate-500 dark:text-white/45">
                          Senior Full-Stack &amp; Forward Deployed Engineer
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        animate={likePop ? { scale: [1, 1.18, 1] } : undefined}
                        onClick={handleToggleLike}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          liked
                            ? "border-rose-500/50 bg-rose-500/15 text-rose-600 dark:text-rose-300"
                            : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-white/80 hover:border-rose-400/50"
                        }`}
                      >
                        <FiHeart
                          className={`h-3.5 w-3.5 ${
                            liked ? "fill-rose-500 text-rose-500" : ""
                          }`}
                        />
                        <span>{likesCount}</span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={handleToggleBookmark}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          bookmarked
                            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-white/80 hover:border-emerald-400/50"
                        }`}
                      >
                        <FiBookmark className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">
                          {bookmarked ? "Saved" : "Save"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleShare}
                        aria-label="Copy article link"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-white/80 hover:border-cyan-500/50 transition-colors"
                      >
                        {copiedLink ? (
                          <>
                            <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                            <span className="hidden sm:inline text-emerald-600 dark:text-emerald-300">
                              Copied
                            </span>
                          </>
                        ) : (
                          <>
                            <FiShare2 className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Share</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </header>

                {statusMsg && (
                  <p className="mt-3 text-xs text-amber-600 dark:text-amber-300">
                    {statusMsg}
                  </p>
                )}

                {/* Rich Editorial Markdown Body (automatically skips duplicate leading H1) */}
                <div className="mt-7">
                  <MarkdownRenderer content={post.content_md} skipLeadingH1 />
                </div>

                {/* Embedded Compact AI Assistant */}
                <BlogAIChatbot
                  slug={post.slug}
                  postTitle={post.title}
                  externalOpenTrigger={openAiTick}
                />
              </article>

              {/* Comments Section */}
              <section className="mt-8 rounded-3xl surface-card p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  <FiMessageSquare className="h-4 w-4 text-emerald-500" />
                  Discussion ({comments.length})
                </h2>

                {user ? (
                  <form
                    onSubmit={handleComment}
                    className="mt-4 flex flex-col gap-3"
                  >
                    <textarea
                      rows={3}
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                      placeholder="Share a question, architectural take, or feedback..."
                      className="w-full rounded-2xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 p-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="submit"
                      className="self-end inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                    >
                      <FiSend className="h-3.5 w-3.5" />
                      Post Comment
                    </button>
                  </form>
                ) : (
                  <p className="mt-3 text-xs text-slate-600 dark:text-white/60">
                    <Link
                      href="/auth/login"
                      className="font-semibold text-emerald-600 dark:text-emerald-300 underline"
                    >
                      Sign in
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/auth/register"
                      className="font-semibold text-emerald-600 dark:text-emerald-300 underline"
                    >
                      register as a Student / Client
                    </Link>{" "}
                    to join the discussion and save bookmarks.
                  </p>
                )}

                <div className="mt-6 space-y-3">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {c.author_name}{" "}
                          <span className="ml-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-300">
                            {c.author_role}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {new Date(c.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-700 dark:text-white/80">
                        {c.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky Editorial Sidebar (Table of Contents + Quick Actions on xl+) */}
            <aside className="hidden xl:block xl:col-span-4 sticky top-24 space-y-5">
              {headings.length > 0 && (
                <div className="rounded-3xl surface-card p-5">
                  <h2 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-white/50 mb-3.5">
                    <FiList className="h-3.5 w-3.5 text-emerald-500" />
                    On This Page
                  </h2>
                  <nav aria-label="Table of contents" className="space-y-1">
                    {headings.map((h) => {
                      const isActive = activeHeading === h.id;
                      return (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          className={`block rounded-xl py-1.5 text-xs leading-snug transition-colors ${
                            h.level === 3 ? "pl-5 pr-2" : "px-2.5"
                          } ${
                            isActive
                              ? "bg-emerald-500/12 font-semibold text-emerald-700 dark:text-emerald-200 border-l-2 border-emerald-500"
                              : "text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          {h.text}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              )}

              <div className="rounded-3xl surface-card p-5 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300">
                  Interactive Reader
                </p>
                <p className="text-xs text-slate-600 dark:text-white/65 leading-relaxed">
                  Want a quick 3-bullet summary or code breakdown? Chat with the
                  LangGraph + Qdrant AI assistant scoped to this article.
                </p>
                <button
                  type="button"
                  onClick={() => setOpenAiTick((n) => n + 1)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:opacity-95"
                >
                  <FiCpu className="h-3.5 w-3.5" />
                  Ask AI About This Post
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
