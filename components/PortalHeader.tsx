"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReziLogo } from "./ui/ReziLogo";
import { ThemeToggle } from "./ui/ThemeToggle";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { useAuth } from "@/lib/auth-context";
import {
  FiBookOpen,
  FiBriefcase,
  FiLogIn,
  FiLogOut,
  FiShield,
  FiUser,
} from "react-icons/fi";

export const PortalHeader: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const portalHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "client"
      ? "/portal/client"
      : "/portal/student";

  const handleLogout = async () => {
    await logout();
    router.push("/blog");
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--nav-border)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <Link href="/" aria-label="Back to Portfolio">
            <ReziLogo size={30} showWordmark />
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            <Link
              href="/blog"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                pathname.startsWith("/blog")
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-white"
                  : "text-slate-600 dark:text-white/65 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              <FiBookOpen className="h-3.5 w-3.5" />
              Knowledge Blog
            </Link>

            {user && (
              <Link
                href={portalHref}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  pathname.startsWith("/portal") || pathname.startsWith("/admin")
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-white"
                    : "text-slate-600 dark:text-white/65 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {user.role === "admin" ? (
                  <FiShield className="h-3.5 w-3.5 text-emerald-500" />
                ) : user.role === "client" ? (
                  <FiBriefcase className="h-3.5 w-3.5 text-cyan-500" />
                ) : (
                  <FiUser className="h-3.5 w-3.5 text-emerald-500" />
                )}
                {user.role === "admin"
                  ? "Admin Studio"
                  : user.role === "client"
                  ? "Client Portal"
                  : "Student Hub"}
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher layoutPrefix="portal-lang" compact />
          </div>
          <ThemeToggle />

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href={portalHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="max-w-[90px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                title="Log out"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-white/15 text-slate-600 dark:text-white/70 hover:text-rose-500 hover:border-rose-500/40 transition-colors"
              >
                <FiLogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-white/85 hover:border-emerald-500/50 transition-colors"
              >
                <FiLogIn className="h-3.5 w-3.5" />
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
