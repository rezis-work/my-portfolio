"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PortalHeader } from "@/components/PortalHeader";
import { useAuth } from "@/lib/auth-context";
import { isApiConfigured } from "@/lib/api";
import { FiArrowRight, FiLock, FiMail } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await login(email, password);
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "client") router.push("/portal/client");
      else router.push("/portal/student");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign in.");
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
          className="w-full max-w-md rounded-3xl surface-card p-6 sm:p-8"
        >
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">
            Rezi.dev Portal
          </span>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-white/60">
            Sign in with your email and password to access your Client Portal,
            Student Hub, or Admin Studio.
          </p>

          {!isApiConfigured() && (
            <div className="mt-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
              <strong>Backend Setup Pending:</strong> Deploy{" "}
              <code className="font-mono">backend/</code> to Fly.io via{" "}
              <code className="font-mono">./backend/deploy-fly.sh</code> and set{" "}
              <code className="font-mono">NEXT_PUBLIC_API_URL</code> on Vercel to
              enable live sign-in.
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-600 dark:text-white/70 mb-1.5">
                Password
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
                  className="w-full rounded-xl border border-slate-300 dark:border-white/12 bg-slate-50 dark:bg-obsidian/80 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              <span>{submitting ? "Signing in..." : "Sign In"}</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600 dark:text-white/60">
            New here?{" "}
            <Link
              href="/auth/register"
              className="font-semibold text-emerald-600 dark:text-emerald-300 hover:underline"
            >
              Create a Client or Student account
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
}
