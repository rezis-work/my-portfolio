"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { NavItem } from "@/data";
import { FiCommand } from "react-icons/fi";
import { ReziLogo } from "./ReziLogo";

export const FloatingNav = ({
  navItems,
  className,
  onOpenCommand,
}: {
  navItems: NavItem[];
  className?: string;
  onOpenCommand?: () => void;
}) => {
  const [active, setActive] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = navItems.map((n) => n.link.replace("#", ""));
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
  }, [navItems]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-5 inset-x-0 z-[5000] flex justify-center px-3 pointer-events-none",
        className
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-full border px-2.5 sm:px-3 py-2 transition-all duration-500",
          scrolled
            ? "border-white/[0.14] bg-obsidian-100/85 shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_25px_rgba(139,92,246,0.12)] backdrop-blur-2xl"
            : "border-white/[0.08] bg-obsidian-100/60 backdrop-blur-xl"
        )}
      >
        <a
          href="#"
          aria-label="Rezi Karanadze Home"
          className="flex items-center pl-1 pr-2 md:pr-2.5"
        >
          <ReziLogo size={28} showWordmark={false} className="md:hidden" />
          <ReziLogo size={28} showWordmark className="hidden md:inline-flex" />
        </a>

        <div className="h-4 w-px bg-white/10 mr-1" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const isActive = active === item.link;
            return (
              <a
                key={item.link}
                href={item.link}
                onClick={() => setActive(item.link)}
                className={cn(
                  "relative rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors duration-200",
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500/30 via-fuchsia-500/20 to-cyan-500/25 border border-white/15 shadow-[0_0_16px_rgba(139,92,246,0.28)]"
                  />
                )}
                {item.name}
              </a>
            );
          })}
        </div>

        <div className="hidden sm:block h-4 w-px bg-white/10 mx-1" />

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-mono text-white/75 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white transition-all"
        >
          <FiCommand className="h-3 w-3 text-violet-300" />
          <span>K</span>
        </button>
      </nav>
    </motion.header>
  );
};
