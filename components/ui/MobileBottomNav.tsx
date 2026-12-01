"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import {
  FiBriefcase,
  FiCompass,
  FiGrid,
  FiHome,
  FiMail,
} from "react-icons/fi";

export const MobileBottomNav: React.FC = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState<string>("#top");

  const tabs = [
    { id: "#top", label: t.nav.home, icon: FiHome },
    { id: "#enterprise", label: t.nav.brands, icon: FiBriefcase },
    { id: "#projects", label: t.nav.work, icon: FiGrid },
    { id: "#map", label: t.nav.map, icon: FiCompass },
    { id: "#contact", label: t.nav.contact, icon: FiMail },
  ];

  useEffect(() => {
    const ids = ["about", "enterprise", "projects", "map", "contact"];
    const observers: IntersectionObserver[] = [];

    const onScroll = () => {
      if (window.scrollY < 260) {
        setActive("#top");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id === "about" ? "#top" : `#${id}`);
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
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-[5000] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
    >
      <div
        className="relative z-0 isolate pointer-events-auto mx-auto max-w-md flex items-center justify-around rounded-2xl border px-1.5 py-1.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--nav-border)",
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.id === "#top" ? "#" : tab.id}
              onClick={() => setActive(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 min-w-[58px] transition-colors active:scale-95 ${
                isActive
                  ? "text-emerald-700 dark:text-white"
                  : "text-slate-500 dark:text-white/55"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-emerald-500/15 dark:bg-gradient-to-tr dark:from-emerald-500/30 dark:to-teal-500/25 border border-emerald-500/30 dark:border-emerald-400/20"
                />
              )}
              <Icon className="h-[18px] w-[18px]" />
              <span className="text-[10px] font-medium leading-none truncate max-w-[64px]">
                {tab.label}
              </span>
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
};
