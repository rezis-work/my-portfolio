"use client";
import React from "react";
import { motion } from "framer-motion";
import { LOCALES } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";

export const LanguageSwitcher: React.FC<{
  layoutPrefix?: string;
  compact?: boolean;
}> = ({ layoutPrefix = "lang", compact = false }) => {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="relative z-0 inline-flex items-center rounded-full border border-slate-300/80 dark:border-white/12 bg-slate-100/90 dark:bg-white/[0.04] p-0.5 isolate"
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-label={`Switch language to ${item.native}`}
            aria-pressed={active}
            className={`relative rounded-full font-mono font-semibold transition-colors ${
              compact ? "px-2 py-1 text-[10px]" : "px-2.5 py-1 text-[11px]"
            } ${
              active
                ? "text-white"
                : "text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${layoutPrefix}-pill`}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 shadow-sm"
              />
            )}
            {item.label}
          </button>
        );
      })}
    </div>
  );
};
