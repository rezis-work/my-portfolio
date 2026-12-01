"use client";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PortalHeader } from "@/components/PortalHeader";
import { useAuth } from "@/lib/auth-context";
import { api, InquiryWithMilestones, isApiConfigured } from "@/lib/api";
import {
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiPlus,
  FiSend,
} from "react-icons/fi";

export default function ClientPortalPage() {
  const { user, loading } = useAuth();
  const [inquiries, setInquiries] = useState<InquiryWithMilestones[]>([]);
  const [fetching, setFetching] = useState(true);
  const [projectTitle, setProjectTitle] = useState("");
  const [scopeSummary, setScopeSummary] = useState("");
  const [budgetRange, setBudgetRange] = useState("$10k – $25k");
  const [timeline, setTimeline] = useState("4 – 8 weeks");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadInquiries = useCallback(async () => {
    if (!isApiConfigured() || !user) {
      setFetching(false);
      return;
    }
    try {
      const data = await api.listMyInquiries();
      setInquiries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects.");
    } finally {
      setFetching(false);
    }
  }, [user]);

  useEffect(() => {
    if (!loading) loadInquiries();
  }, [loading, loadInquiries]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const created = await api.createInquiry({
        project_title: projectTitle,
        scope_summary: scopeSummary,
        budget_range: budgetRange,
        timeline,
      });
      setInquiries((prev) => [created, ...prev]);
      setProjectTitle("");
      setScopeSummary("");
      setSuccess("Project brief submitted! Rezi will review and add milestones shortly.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
            Client Workspace
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Client <span className="gradient-text">Project Portal</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
            Submit structured software project briefs and track live engineering
            milestones directly with Rezi.
          </p>
        </div>

        {loading ? (
          <div className="h-64 rounded-3xl surface-card animate-pulse" />
        ) : !user ? (
          <div className="rounded-3xl surface-card p-8 text-center max-w-lg mx-auto">
            <FiBriefcase className="mx-auto h-10 w-10 text-cyan-500" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              Sign in as a Client
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
              Create a free Client account to submit project scopes and track
              live engineering deliverables.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/auth/register"
                className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Register as Client
              </Link>
              <Link
                href="/auth/login"
                className="rounded-full border border-slate-300 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-white/85"
              >
                Sign In
              </Link>
            </div>
          </div>
        ) : user.role !== "client" && user.role !== "admin" ? (
          <div className="rounded-3xl surface-card p-8 text-center max-w-lg mx-auto">
            <p className="text-sm text-slate-700 dark:text-white/80">
              You are signed in as a <strong>{user.role}</strong>. Head to your{" "}
              <Link href="/portal/student" className="text-emerald-500 underline">
                Student Hub
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Submit New Project Brief */}
            <section className="lg:col-span-5 rounded-3xl surface-card p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <FiPlus className="h-4 w-4 text-cyan-500" />
                Start a New Project Brief
              </h2>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-200">
                  {error}
                </div>
              )}
              {success && (
                <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-200">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                    Project Name
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="e.g. Next-Gen FinTech Web Platform"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                    Goals &amp; Technical Scope
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    value={scopeSummary}
                    onChange={(e) => setScopeSummary(e.target.value)}
                    placeholder="Describe what we're building, target users, preferred stack (TypeScript, Rust, Next.js, SvelteKit)..."
                    className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 p-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                      Budget Range
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option>$5k – $10k</option>
                      <option>$10k – $25k</option>
                      <option>$25k – $50k</option>
                      <option>$50k+ / Retainer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option>2 – 4 weeks</option>
                      <option>4 – 8 weeks</option>
                      <option>2 – 3 months</option>
                      <option>Ongoing Partnership</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
                >
                  <FiSend className="h-4 w-4" />
                  <span>{submitting ? "Submitting..." : "Submit Project Brief"}</span>
                </button>
              </form>
            </section>

            {/* Active Projects & Milestones */}
            <section className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Your Projects &amp; Live Milestones ({inquiries.length})
              </h2>

              {fetching ? (
                <div className="h-48 rounded-3xl surface-card animate-pulse" />
              ) : inquiries.length === 0 ? (
                <div className="rounded-3xl surface-card p-8 text-center text-sm text-slate-500 dark:text-white/55">
                  No project briefs submitted yet. Use the form on the left to
                  kick off your first engagement.
                </div>
              ) : (
                inquiries.map((item) => {
                  const doneCount = item.milestones.filter(
                    (m) => m.status === "done"
                  ).length;
                  const pct = item.milestones.length
                    ? Math.round((doneCount / item.milestones.length) * 100)
                    : 0;

                  return (
                    <div
                      key={item.id}
                      className="rounded-3xl surface-card p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {item.project_title}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-slate-500 dark:text-white/55">
                            {item.budget_range} · {item.timeline}
                          </p>
                        </div>
                        <span className="rounded-full border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] uppercase font-semibold text-cyan-700 dark:text-cyan-300">
                          {item.status}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-white/75 leading-relaxed">
                        {item.scope_summary}
                      </p>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between font-mono text-[11px] text-slate-500 dark:text-white/55 mb-1.5">
                          <span>Milestone Progress</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {/* Milestone List */}
                      <div className="space-y-2 pt-2">
                        {item.milestones.map((m) => (
                          <div
                            key={m.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian/60 px-4 py-3 text-xs sm:text-sm"
                          >
                            <div className="flex items-center gap-2.5">
                              {m.status === "done" ? (
                                <FiCheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                              ) : (
                                <FiClock className="h-4 w-4 text-amber-500 shrink-0" />
                              )}
                              <span
                                className={
                                  m.status === "done"
                                    ? "line-through text-slate-400 dark:text-white/45"
                                    : "text-slate-800 dark:text-white/90 font-medium"
                                }
                              >
                                {m.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-white/50">
                                {m.status.replace("_", " ")}
                              </span>
                              {m.deliverable_url && (
                                <a
                                  href={m.deliverable_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 hover:underline"
                                >
                                  Preview
                                  <FiExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
