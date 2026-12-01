"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PortalHeader } from "@/components/PortalHeader";
import { useAuth } from "@/lib/auth-context";
import { isApiConfigured } from "@/lib/api";
import {
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [role, setRole] = useState<"client" | "student">("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyOrBio, setCompanyOrBio] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await register({
        name,
        email,
        password,
        role,
        company_or_bio: companyOrBio,
      });
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "client") router.push("/portal/client");
      else router.push("/portal/student");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-lg rounded-3xl surface-card p-6 sm:p-8"
        >
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">
            Create Account
          </span>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Join Rezi&apos;s Platform
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-white/60">
            Register as a <strong>Client</strong> to kick off a software project,
            or as a <strong>Student</strong> to access learning tracks &amp; code
            reviews.
          </p>

          {!isApiConfigured() && (
            <div className="mt-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
              <strong>Backend Setup Pending:</strong> Run{" "}
              <code className="font-mono">./backend/deploy-fly.sh</code> to deploy
              the Rust Axum API + Postgres + Redis on Fly.io and set{" "}
              <code className="font-mono">NEXT_PUBLIC_API_URL</code> on Vercel.
            </div>
          )}

          {/* Account Type Selector */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("client")}
              className={`rounded-2xl border p-4 text-left transition-all ${
                role === "client"
                  ? "border-cyan-500 bg-cyan-500/10 ring-1 ring-cyan-500/40"
                  : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25"
              }`}
            >
              <FiBriefcase
                className={`h-5 w-5 ${
                  role === "client" ? "text-cyan-500" : "text-slate-400"
                }`}
              />
              <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                I&apos;m a Client
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-white/55">
                Submit project briefs &amp; track milestones
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRole("student")}
              className={`rounded-2xl border p-4 text-left transition-all ${
                role === "student"
                  ? "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/40"
                  : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25"
              }`}
            >
              <FiBookOpen
                className={`h-5 w-5 ${
                  role === "student" ? "text-emerald-500" : "text-slate-400"
                }`}
              />
              <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                I&apos;m a Student
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-white/55">
                Tracks, lessons, PR reviews &amp; bookmarks
              </p>
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                Password (min 8 characters)
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                {role === "client"
                  ? "Company / Role (optional)"
                  : "Current Stack / Goal (optional)"}
              </label>
              <input
                type="text"
                value={companyOrBio}
                onChange={(e) => setCompanyOrBio(e.target.value)}
                placeholder={
                  role === "client"
                    ? "Founder @ Acme Tech"
                    : "Learning TypeScript, React & Rust"
                }
                className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              <span>
                {submitting
                  ? "Creating account..."
                  : role === "client"
                  ? "Create Client Account"
                  : "Create Student Account"}
              </span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600 dark:text-white/60">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-emerald-600 dark:text-emerald-300 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
}
