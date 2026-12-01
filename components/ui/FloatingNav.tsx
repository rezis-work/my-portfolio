"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { FiBookOpen, FiCommand, FiSearch, FiUser } from "react-icons/fi";
import { ReziLogo } from "./ReziLogo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { useAuth } from "@/lib/auth-context";

export const FloatingNav = ({
  className,
  onOpenCommand,
}: {
  className?: string;
  onOpenCommand?: () => void;
}) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [active, setActive] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);

  const portalHref = !user
    ? "/auth/login"
    : user.role === "admin"
    ? "/admin"
    : user.role === "client"
    ? "/portal/client"
    : "/portal/student";

  const navLinks = [
    { name: t.nav.about, link: "#about" },
    { name: t.nav.enterprise, link: "#enterprise" },
    { name: t.nav.projects, link: "#projects" },
    { name: t.nav.map, link: "#map" },
    { name: t.nav.contact, link: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = ["about", "enterprise", "projects", "map", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(`#${id}`);
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-3 sm:top-5 inset-x-0 z-[5000] flex justify-center px-3 pointer-events-none",
        className
      )}
    >
      {/* Mobile Compact Header Bar (< md) */}
      <nav
        aria-label="Mobile top bar"
        className="md:hidden pointer-events-auto w-full max-w-md flex items-center justify-between gap-1.5 rounded-2xl border px-2.5 py-2 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--nav-border)",
        }}
      >
        <a href="#" aria-label="Rezi Karanadze Home" className="shrink-0">
          <ReziLogo size={26} showWordmark />
        </a>

        <div className="flex items-center gap-1">
          <Link
            href="/blog"
            aria-label="Knowledge Blog"
            title="Knowledge Blog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 dark:border-white/12 bg-slate-100/90 dark:bg-white/[0.05] text-emerald-600 dark:text-emerald-300"
          >
            <FiBookOpen className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={portalHref}
            aria-label="Client / Student Portal"
            title="Portal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 dark:border-white/12 bg-slate-100/90 dark:bg-white/[0.05] text-cyan-600 dark:text-cyan-300"
          >
            <FiUser className="h-3.5 w-3.5" />
          </Link>
          <LanguageSwitcher layoutPrefix="mobile-lang" compact />
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 dark:border-white/12 bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-white/80 hover:border-emerald-500/50 transition-colors"
          >
            <FiSearch className="h-3.5 w-3.5" />
          </button>
        </div>
      </nav>

      {/* Desktop Floating Glass Dock (>= md) */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "hidden md:flex pointer-events-auto items-center gap-1.5 rounded-full border px-3 py-2 backdrop-blur-xl transition-shadow duration-300",
          scrolled
            ? "shadow-[0_12px_40px_rgba(6,24,18,0.12)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_25px_rgba(16,185,129,0.14)]"
            : "shadow-sm"
        )}
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--nav-border)",
        }}
      >
        <a
          href="#"
          aria-label="Rezi Karanadze Home"
          className="flex items-center pl-1 pr-2"
        >
          <ReziLogo size={28} showWordmark />
        </a>

        <div className="h-4 w-px bg-slate-300 dark:bg-white/10 mr-0.5" />

        <div className="relative z-0 isolate flex items-center gap-0.5">
          {navLinks.map((item) => {
            const isActive = active === item.link;
            return (
              <a
                key={item.link}
                href={item.link}
                onClick={() => setActive(item.link)}
                className={cn(
                  "relative rounded-full px-2.5 lg:px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap",
                  isActive
                    ? "text-emerald-800 dark:text-white"
                    : "text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-emerald-500/15 dark:bg-gradient-to-r dark:from-emerald-500/30 dark:via-teal-500/22 dark:to-lime-500/20 border border-emerald-500/30 dark:border-emerald-400/20"
                  />
                )}
                {item.name}
              </a>
            );
          })}

          <Link
            href="/blog"
            className="inline-flex items-center gap-1 rounded-full px-2.5 lg:px-3 py-1.5 text-[13px] font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 transition-colors whitespace-nowrap"
          >
            <FiBookOpen className="h-3.5 w-3.5" />
            Blog
          </Link>
        </div>

        <div className="h-4 w-px bg-slate-300 dark:bg-white/10 mx-1" />

        <div className="flex items-center gap-1.5">
          <Link
            href={portalHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <FiUser className="h-3 w-3" />
            <span>{user ? user.name.split(" ")[0] : "Portal"}</span>
          </Link>
          <LanguageSwitcher layoutPrefix="desktop-lang" />
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1 rounded-full border border-slate-300/80 dark:border-white/12 bg-slate-100/90 dark:bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-mono text-slate-700 dark:text-white/75 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-slate-950 dark:hover:text-white transition-all"
          >
            <FiCommand className="h-3 w-3 text-emerald-600 dark:text-emerald-300" />
            <span>K</span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
};
