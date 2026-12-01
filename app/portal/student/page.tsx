"use client";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PortalHeader } from "@/components/PortalHeader";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { useAuth } from "@/lib/auth-context";
import {
  api,
  isApiConfigured,
  PostSummary,
  SubmissionRow,
  TrackWithLessons,
} from "@/lib/api";
import {
  FiBookOpen,
  FiBookmark,
  FiCheckCircle,
  FiCode,
  FiExternalLink,
  FiSend,
} from "react-icons/fi";

export default function StudentPortalPage() {
  const { user, loading } = useAuth();
  const [tracks, setTracks] = useState<TrackWithLessons[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRow[]>([]);
  const [bookmarks, setBookmarks] = useState<PostSummary[]>([]);
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [activeLessonId, setActiveLessonId] = useState<string>("");
  const [repoUrl, setRepoUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    if (!isApiConfigured()) return;
    try {
      const trackData = await api.listTracks();
      setTracks(trackData);
      if (trackData[0]?.lessons[0]) {
        setActiveLessonId(trackData[0].lessons[0].id);
      }
      if (user && (user.role === "student" || user.role === "admin")) {
        const [subs, bms] = await Promise.all([
          api.listMySubmissions().catch(() => []),
          api.listBookmarks().catch(() => []),
        ]);
        setSubmissions(subs);
        setBookmarks(bms);
      }
    } catch {
      // ignore if API not yet deployed
    }
  }, [user]);

  useEffect(() => {
    if (!loading) loadData();
  }, [loading, loadData]);

  const activeTrack = tracks[activeTrackIdx];
  const activeLesson =
    activeTrack?.lessons.find((l) => l.id === activeLessonId) ||
    activeTrack?.lessons[0];

  const handleSubmitHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLesson) return;
    setStatusMsg("");
    setSubmitting(true);
    try {
      const created = await api.createSubmission({
        lesson_id: activeLesson.id,
        repo_or_pr_url: repoUrl,
        live_demo_url: liveUrl,
        notes,
      });
      setSubmissions((prev) => [created, ...prev]);
      setRepoUrl("");
      setLiveUrl("");
      setNotes("");
      setStatusMsg("Submitted for Rezi's code review!");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">
            Mentorship &amp; Academy
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Student <span className="gradient-text">Academy Hub</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
            Structured Frontend, Full-Stack TypeScript, and Rust tracks with
            hands-on assignments and direct mentor code reviews from Rezi.
          </p>
        </div>

        {loading ? (
          <div className="h-64 rounded-3xl surface-card animate-pulse" />
        ) : !user ? (
          <div className="rounded-3xl surface-card p-8 text-center max-w-lg mx-auto">
            <FiBookOpen className="mx-auto h-10 w-10 text-emerald-500" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              Join Rezi&apos;s Student Hub
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
              Register as a Student to unlock curated engineering tracks, submit
              GitHub PR assignments for review, and save blog articles.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/auth/register"
                className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Register as Student
              </Link>
              <Link
                href="/auth/login"
                className="rounded-full border border-slate-300 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-white/85"
              >
                Sign In
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Track Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tracks.map((tr, idx) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => {
                    setActiveTrackIdx(idx);
                    if (tr.lessons[0]) setActiveLessonId(tr.lessons[0].id);
                  }}
                  className={`rounded-3xl p-5 text-left transition-all ${
                    idx === activeTrackIdx
                      ? "surface-card border-emerald-500 ring-1 ring-emerald-500/40"
                      : "surface-card opacity-80 hover:opacity-100"
                  }`}
                >
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-300">
                    {tr.level}
                  </span>
                  <h2 className="mt-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {tr.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-white/60 leading-relaxed">
                    {tr.description}
                  </p>
                </button>
              ))}
            </div>

            {/* Active Lesson + Assignment Submission */}
            {activeLesson && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-7 rounded-3xl surface-card p-6 sm:p-8">
                  {activeTrack && activeTrack.lessons.length > 1 && (
                    <div className="mb-5 flex flex-wrap gap-2">
                      {activeTrack.lessons.map((l, i) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setActiveLessonId(l.id)}
                          className={`rounded-full px-3 py-1 text-xs font-mono ${
                            l.id === activeLesson.id
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/70"
                          }`}
                        >
                          Lesson {i + 1}
                        </button>
                      ))}
                    </div>
                  )}

                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {activeLesson.title}
                  </h3>
                  <div className="mt-4">
                    <MarkdownRenderer content={activeLesson.content_md} />
                  </div>

                  <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider font-semibold text-emerald-700 dark:text-emerald-300">
                      Hands-On Assignment
                    </p>
                    <p className="mt-1.5 text-sm text-slate-800 dark:text-white/90">
                      {activeLesson.assignment_prompt}
                    </p>
                  </div>
                </section>

                <section className="lg:col-span-5 rounded-3xl surface-card p-6 sm:p-7">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                    <FiCode className="h-4 w-4 text-emerald-500" />
                    Submit PR for Review
                  </h3>

                  {statusMsg && (
                    <div className="mt-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-200">
                      {statusMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmitHomework} className="mt-4 space-y-4">
                    <div>
                      <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                        GitHub Repo or Pull Request URL *
                      </label>
                      <input
                        type="url"
                        required
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        placeholder="https://github.com/you/project/pull/1"
                        className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                        Live Demo URL (optional)
                      </label>
                      <input
                        type="url"
                        value={liveUrl}
                        onChange={(e) => setLiveUrl(e.target.value)}
                        placeholder="https://your-demo.vercel.app"
                        className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                        Questions / Architecture Notes
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Anything specific you'd like Rezi to review?"
                        className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 p-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
                    >
                      <FiSend className="h-4 w-4" />
                      {submitting ? "Submitting..." : "Submit Assignment"}
                    </button>
                  </form>
                </section>
              </div>
            )}

            {/* Submissions & Bookmarks */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-7 rounded-3xl surface-card p-6">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Your Submissions &amp; Mentor Feedback ({submissions.length})
                </h3>
                {submissions.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-white/55">
                    No submissions yet. Pick a lesson above and share your first PR!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {submissions.map((s) => (
                      <div
                        key={s.id}
                        className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-slate-900 dark:text-white">
                            {s.lesson_title}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase font-semibold ${
                              s.status === "approved"
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : s.status === "changes_requested"
                                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                : "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                            }`}
                          >
                            {s.status === "approved" && (
                              <FiCheckCircle className="h-3 w-3" />
                            )}
                            {s.status.replace("_", " ")}
                          </span>
                        </div>
                        <a
                          href={s.repo_or_pr_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-emerald-600 dark:text-emerald-300 hover:underline"
                        >
                          {s.repo_or_pr_url}
                          <FiExternalLink className="h-3 w-3" />
                        </a>
                        {s.mentor_feedback && (
                          <div className="mt-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-slate-700 dark:text-white/85">
                            <strong>Rezi&apos;s Review:</strong> {s.mentor_feedback}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="lg:col-span-5 rounded-3xl surface-card p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                  <FiBookmark className="h-4 w-4 text-emerald-500" />
                  Saved Knowledge Posts ({bookmarks.length})
                </h3>
                {bookmarks.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-white/55">
                    Bookmark articles in the{" "}
                    <Link href="/blog" className="text-emerald-500 underline">
                      Knowledge Blog
                    </Link>{" "}
                    to keep them here for quick study.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {bookmarks.map((b) => (
                      <Link
                        key={b.id}
                        href={`/blog/${b.slug}`}
                        className="block rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 p-3.5 hover:border-emerald-500/40 transition-colors"
                      >
                        <p className="font-semibold text-sm text-slate-900 dark:text-white">
                          {b.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-white/50">
                          {b.category} · {b.reading_time_min} min
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
