"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { PortalHeader } from "@/components/PortalHeader";
import { BlogAIChatbot } from "@/components/BlogAIChatbot";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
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
  FiClock,
  FiEye,
  FiHeart,
  FiMessageSquare,
  FiSend,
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
  const [statusMsg, setStatusMsg] = useState("");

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

  const handleToggleLike = async () => {
    setLikePop(true);
    setTimeout(() => setLikePop(false), 450);

    // Optimistic update
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount((c) => Math.max(0, c + (nextLiked ? 1 : -1)));

    if (!isApiConfigured() || !post) return;
    try {
      const res = await api.toggleLike(post.slug);
      setLiked(res.liked);
      setLikesCount(res.likes_count);
    } catch (err) {
      // Revert on failure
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

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />

      <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-white/55 hover:text-violet-600 dark:hover:text-violet-300 mb-8"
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
              className="mt-4 inline-block text-sm text-violet-500 underline"
            >
              Return to all posts
            </Link>
          </div>
        ) : (
          <>
            <article className="rounded-3xl surface-card p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-0.5 text-violet-700 dark:text-violet-300">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-white/50">
                  <FiClock className="h-3 w-3" />
                  {post.reading_time_min} min read
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-white/50">
                  <FiEye className="h-3 w-3" />
                  {post.views_count} views
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                {post.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-white/65">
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

              {/* Engagement Bar: Animated Like + Bookmark */}
              <div className="mt-6 py-4 border-y border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500 dark:text-white/55">
                  By <strong className="text-slate-900 dark:text-white">{post.author_name}</strong>
                </span>

                <div className="flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    animate={likePop ? { scale: [1, 1.18, 1] } : undefined}
                    onClick={handleToggleLike}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      liked
                        ? "border-rose-500/50 bg-rose-500/15 text-rose-600 dark:text-rose-300"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-white/80 hover:border-rose-400/50"
                    }`}
                  >
                    <FiHeart
                      className={`h-4 w-4 ${liked ? "fill-rose-500 text-rose-500" : ""}`}
                    />
                    <span>{likesCount}</span>
                  </motion.button>

                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      bookmarked
                        ? "border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-300"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-white/80 hover:border-violet-400/50"
                    }`}
                  >
                    <FiBookmark className="h-3.5 w-3.5" />
                    <span>{bookmarked ? "Saved" : "Save"}</span>
                  </button>
                </div>
              </div>

              {statusMsg && (
                <p className="mt-3 text-xs text-amber-600 dark:text-amber-300">
                  {statusMsg}
                </p>
              )}

              {/* Markdown Article Body */}
              <div className="mt-6">
                <MarkdownRenderer content={post.content_md} />
              </div>

              {/* Embedded LangChain + LangGraph + Qdrant AI Assistant */}
              <BlogAIChatbot slug={post.slug} postTitle={post.title} />
            </article>

            {/* Comments Section */}
            <section className="mt-8 rounded-3xl surface-card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <FiMessageSquare className="h-4 w-4 text-violet-500" />
                Discussion ({comments.length})
              </h2>

              {user ? (
                <form onSubmit={handleComment} className="mt-4 flex flex-col gap-3">
                  <textarea
                    rows={3}
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder="Share a question, architectural take, or feedback..."
                    className="w-full rounded-2xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 p-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    className="self-end inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                  >
                    <FiSend className="h-3.5 w-3.5" />
                    Post Comment
                  </button>
                </form>
              ) : (
                <p className="mt-3 text-xs text-slate-600 dark:text-white/60">
                  <Link
                    href="/auth/login"
                    className="font-semibold text-violet-600 dark:text-violet-300 underline"
                  >
                    Sign in
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/auth/register"
                    className="font-semibold text-violet-600 dark:text-violet-300 underline"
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
                        <span className="ml-1 rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-violet-700 dark:text-violet-300">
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
          </>
        )}
      </main>
    </div>
  );
}
