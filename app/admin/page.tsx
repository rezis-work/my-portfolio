"use client";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PortalHeader } from "@/components/PortalHeader";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { useAuth } from "@/lib/auth-context";
import {
  api,
  InquiryWithMilestones,
  isApiConfigured,
  PostDetail,
  SubmissionRow,
} from "@/lib/api";
import {
  FiBookOpen,
  FiBriefcase,
  FiCheck,
  FiEdit3,
  FiEye,
  FiHeart,
  FiPlus,
  FiShield,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";

type AdminTab = "posts" | "clients" | "students";

export default function AdminStudioPage() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState<AdminTab>("posts");
  const [posts, setPosts] = useState<PostDetail[]>([]);
  const [inquiries, setInquiries] = useState<InquiryWithMilestones[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [notice, setNotice] = useState("");

  // Post Editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [contentMd, setContentMd] = useState("# New Engineering Deep Dive\n\nWrite your insights in **Markdown**...\n\n```rust\nfn main() {\n    println!(\"Hello from Rezi's Studio!\");\n}\n```");
  const [category, setCategory] = useState("Rust & Backend");
  const [tagsRaw, setTagsRaw] = useState("Rust, TypeScript, Architecture");
  const [locale, setLocale] = useState("en");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [showPreview, setShowPreview] = useState(false);

  // Milestone / Review inputs
  const [milestoneInputs, setMilestoneInputs] = useState<Record<string, string>>({});
  const [feedbackInputs, setFeedbackInputs] = useState<Record<string, string>>({});

  const loadAdminData = useCallback(async () => {
    if (!isApiConfigured() || user?.role !== "admin") return;
    try {
      const [p, i, s] = await Promise.all([
        api.adminListPosts(),
        api.adminListInquiries(),
        api.adminListSubmissions(),
      ]);
      setPosts(p);
      setInquiries(i);
      setSubmissions(s);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Failed to load admin data.");
    }
  }, [user]);

  useEffect(() => {
    if (!loading && user?.role === "admin") loadAdminData();
  }, [loading, user, loadAdminData]);

  const resetEditor = () => {
    setEditingId(null);
    setTitle("");
    setExcerpt("");
    setContentMd("# New Engineering Deep Dive\n\n");
    setCategory("Rust & Backend");
    setTagsRaw("Rust, TypeScript");
    setLocale("en");
    setStatus("published");
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice("");
    const tags = tagsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editingId) {
        const updated = await api.adminUpdatePost(editingId, {
          title,
          excerpt,
          content_md: contentMd,
          category,
          tags,
          locale,
          status,
        });
        setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        setNotice(`Updated "${updated.title}"`);
      } else {
        const created = await api.adminCreatePost({
          title,
          excerpt,
          content_md: contentMd,
          category,
          tags,
          locale,
          status,
        });
        setPosts((prev) => [created, ...prev]);
        setNotice(`Published "${created.title}"`);
      }
      resetEditor();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Failed to save post.");
    }
  };

  const handleEditPost = (p: PostDetail) => {
    setEditingId(p.id);
    setTitle(p.title);
    setExcerpt(p.excerpt);
    setContentMd(p.content_md);
    setCategory(p.category);
    setTagsRaw(p.tags.join(", "));
    setLocale(p.locale);
    setStatus(p.status);
  };

  const handleDeletePost = async (id: string) => {
    try {
      await api.adminDeletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  const handleAddMilestone = async (inquiryId: string) => {
    const mTitle = (milestoneInputs[inquiryId] || "").trim();
    if (!mTitle) return;
    try {
      const m = await api.adminCreateMilestone(inquiryId, { title: mTitle });
      setInquiries((prev) =>
        prev.map((inq) =>
          inq.id === inquiryId
            ? { ...inq, milestones: [...inq.milestones, m] }
            : inq
        )
      );
      setMilestoneInputs((prev) => ({ ...prev, [inquiryId]: "" }));
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Failed to add milestone.");
    }
  };

  const handleToggleMilestone = async (inquiryId: string, milestoneId: string, current: string) => {
    const next = current === "done" ? "in_progress" : "done";
    try {
      const updated = await api.adminUpdateMilestone(milestoneId, { status: next });
      setInquiries((prev) =>
        prev.map((inq) =>
          inq.id === inquiryId
            ? {
                ...inq,
                milestones: inq.milestones.map((m) =>
                  m.id === milestoneId ? updated : m
                ),
              }
            : inq
        )
      );
    } catch {
      // ignore
    }
  };

  const handleReviewSubmission = async (
    id: string,
    nextStatus: "approved" | "changes_requested"
  ) => {
    try {
      const updated = await api.adminReviewSubmission(id, {
        status: nextStatus,
        mentor_feedback:
          feedbackInputs[id] ||
          (nextStatus === "approved"
            ? "Great engineering work! Clean architecture and solid delivery."
            : "Good start — please refine the points noted and resubmit."),
      });
      setSubmissions((prev) => prev.map((s) => (s.id === id ? updated : s)));
      setNotice(`Marked submission as ${nextStatus}.`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Review failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">
              <FiShield className="h-3.5 w-3.5" />
              Rezi&apos;s Command Studio
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Admin <span className="gradient-text">Studio</span>
            </h1>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian-100 p-1">
            {(
              [
                { id: "posts", label: `Blog (${posts.length})`, icon: FiBookOpen },
                { id: "clients", label: `Clients (${inquiries.length})`, icon: FiBriefcase },
                { id: "students", label: `Students (${submissions.length})`, icon: FiUsers },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    tab === item.id
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white"
                      : "text-slate-600 dark:text-white/65 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="h-64 rounded-3xl surface-card animate-pulse" />
        ) : user?.role !== "admin" ? (
          <div className="rounded-3xl surface-card p-8 text-center max-w-lg mx-auto">
            <FiShield className="mx-auto h-10 w-10 text-emerald-500" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              Admin Sign-In Required
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
              Sign in with your configured <code className="font-mono">ADMIN_EMAIL</code>{" "}
              account to publish knowledge posts, manage client projects, and
              review student PRs.
            </p>
            <Link
              href="/auth/login"
              className="mt-5 inline-block rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Sign In as Admin
            </Link>
          </div>
        ) : (
          <>
            {notice && (
              <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-200">
                {notice}
              </div>
            )}

            {/* TAB 1: BLOG STUDIO */}
            {tab === "posts" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-7 rounded-3xl surface-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                      <FiEdit3 className="h-4 w-4 text-emerald-500" />
                      {editingId ? "Edit Knowledge Post" : "Write Knowledge Post"}
                    </h2>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowPreview((v) => !v)}
                        className="rounded-full border border-slate-300 dark:border-white/15 px-3 py-1 text-xs font-mono text-slate-700 dark:text-white/80"
                      >
                        {showPreview ? "Edit Markdown" : "Live Preview"}
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetEditor}
                          className="text-xs text-rose-500 hover:underline"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleSavePost} className="space-y-4">
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Article Title (e.g. Zero-Copy Streaming in Rust Axum)"
                      className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />

                    <input
                      type="text"
                      required
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="Short compelling excerpt for SEO & cards..."
                      className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3 py-2 text-xs text-slate-900 dark:text-white"
                      >
                        <option>Rust &amp; Backend</option>
                        <option>Frontend Craft</option>
                        <option>Engineering</option>
                        <option>Architecture</option>
                        <option>Career</option>
                      </select>

                      <select
                        value={locale}
                        onChange={(e) => setLocale(e.target.value)}
                        className="rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3 py-2 text-xs text-slate-900 dark:text-white"
                      >
                        <option value="en">Language: EN</option>
                        <option value="ka">Language: KA</option>
                        <option value="es">Language: ES</option>
                      </select>

                      <select
                        value={status}
                        onChange={(e) =>
                          setStatus(e.target.value as "draft" | "published")
                        }
                        className="rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3 py-2 text-xs text-slate-900 dark:text-white"
                      >
                        <option value="published">Status: Published</option>
                        <option value="draft">Status: Draft</option>
                      </select>
                    </div>

                    <input
                      type="text"
                      value={tagsRaw}
                      onChange={(e) => setTagsRaw(e.target.value)}
                      placeholder="Tags (comma-separated: Rust, Axum, Performance)"
                      className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-4 py-2 text-xs font-mono text-slate-900 dark:text-white"
                    />

                    {showPreview ? (
                      <div className="min-h-[280px] rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian p-5">
                        <MarkdownRenderer content={contentMd} />
                      </div>
                    ) : (
                      <textarea
                        rows={12}
                        required
                        value={contentMd}
                        onChange={(e) => setContentMd(e.target.value)}
                        className="w-full rounded-2xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 p-4 font-mono text-xs leading-relaxed text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:opacity-95"
                    >
                      <FiPlus className="h-4 w-4" />
                      {editingId ? "Update Post" : "Publish Post"}
                    </button>
                  </form>
                </section>

                <section className="lg:col-span-5 rounded-3xl surface-card p-6 space-y-3">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Your Articles ({posts.length})
                  </h2>
                  {posts.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/blog/${p.slug}`}
                          className="font-semibold text-sm text-slate-900 dark:text-white hover:text-emerald-500"
                        >
                          {p.title}
                        </Link>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-300 shrink-0">
                          {p.status}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-white/55">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <FiHeart className="h-3 w-3 text-rose-500" />
                            {p.likes_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FiEye className="h-3 w-3 text-cyan-500" />
                            {p.views_count}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditPost(p)}
                            className="text-emerald-600 dark:text-emerald-300 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePost(p.id)}
                            aria-label="Delete post"
                            className="text-rose-500 hover:text-rose-400"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              </div>
            )}

            {/* TAB 2: CLIENT BRIEFS & MILESTONES */}
            {tab === "clients" && (
              <div className="space-y-5">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl surface-card p-10 text-center text-sm text-slate-500">
                    No client inquiries yet.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-3xl surface-card p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {inq.project_title}
                          </h3>
                          <p className="font-mono text-xs text-slate-500 dark:text-white/55">
                            {inq.client_name} ({inq.client_email}) · {inq.budget_range} ·{" "}
                            {inq.timeline}
                          </p>
                        </div>

                        <select
                          value={inq.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value;
                            await api.adminUpdateInquiryStatus(inq.id, nextStatus);
                            setInquiries((prev) =>
                              prev.map((x) =>
                                x.id === inq.id
                                  ? {
                                      ...x,
                                      status: nextStatus as InquiryWithMilestones["status"],
                                    }
                                  : x
                              )
                            );
                          }}
                          className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-200"
                        >
                          <option value="new">new</option>
                          <option value="discovery">discovery</option>
                          <option value="active">active</option>
                          <option value="completed">completed</option>
                        </select>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-white/75">
                        {inq.scope_summary}
                      </p>

                      <div className="space-y-2">
                        {inq.milestones.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => handleToggleMilestone(inq.id, m.id, m.status)}
                            className="w-full flex items-center justify-between rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 px-3.5 py-2.5 text-left text-xs sm:text-sm"
                          >
                            <span className="flex items-center gap-2">
                              <FiCheck
                                className={`h-4 w-4 ${
                                  m.status === "done"
                                    ? "text-emerald-500"
                                    : "text-slate-400"
                                }`}
                              />
                              <span
                                className={
                                  m.status === "done"
                                    ? "line-through text-slate-400"
                                    : "text-slate-900 dark:text-white"
                                }
                              >
                                {m.title}
                              </span>
                            </span>
                            <span className="font-mono text-[10px] uppercase text-slate-500">
                              {m.status}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={milestoneInputs[inq.id] || ""}
                          onChange={(e) =>
                            setMilestoneInputs((prev) => ({
                              ...prev,
                              [inq.id]: e.target.value,
                            }))
                          }
                          placeholder="Add new milestone (e.g. Deploy staging API)..."
                          className="flex-1 rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3.5 py-2 text-xs text-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddMilestone(inq.id)}
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: STUDENT SUBMISSIONS REVIEW QUEUE */}
            {tab === "students" && (
              <div className="space-y-4">
                {submissions.length === 0 ? (
                  <div className="rounded-3xl surface-card p-10 text-center text-sm text-slate-500">
                    No student PR submissions waiting for review yet.
                  </div>
                ) : (
                  submissions.map((s) => (
                    <div key={s.id} className="rounded-3xl surface-card p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {s.lesson_title}
                          </h3>
                          <p className="font-mono text-xs text-slate-500 dark:text-white/55">
                            {s.student_name} ({s.student_email}) · {s.track_title}
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-300">
                          {s.status.replace("_", " ")}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs font-mono">
                        <a
                          href={s.repo_or_pr_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-600 dark:text-cyan-300 underline"
                        >
                          Repo / PR: {s.repo_or_pr_url}
                        </a>
                        {s.live_demo_url && (
                          <a
                            href={s.live_demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 dark:text-emerald-300 underline"
                          >
                            Demo: {s.live_demo_url}
                          </a>
                        )}
                      </div>

                      {s.notes && (
                        <p className="text-xs text-slate-600 dark:text-white/70">
                          Student note: {s.notes}
                        </p>
                      )}

                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <input
                          type="text"
                          value={feedbackInputs[s.id] ?? s.mentor_feedback}
                          onChange={(e) =>
                            setFeedbackInputs((prev) => ({
                              ...prev,
                              [s.id]: e.target.value,
                            }))
                          }
                          placeholder="Write mentor code-review feedback..."
                          className="flex-1 rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3.5 py-2 text-xs text-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleReviewSubmission(s.id, "approved")}
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleReviewSubmission(s.id, "changes_requested")
                          }
                          className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white"
                        >
                          Request Changes
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
