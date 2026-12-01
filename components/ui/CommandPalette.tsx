"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  CONTACT_EMAIL,
  enterpriseProjects,
  projects,
  socialMedia,
} from "@/data";
import { LOCALES } from "@/data/translations";
import { useLanguage } from "@/lib/i18n";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGlobe,
  FiHash,
  FiLayers,
  FiMoon,
  FiSearch,
  FiSun,
  FiTerminal,
} from "react-icons/fi";
import { ReziLogo } from "./ReziLogo";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const { locale, setLocale, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const isDark = resolvedTheme !== "light";
    const navItemsLocalized = [
      { name: t.nav.about, link: "#about" },
      { name: t.nav.enterprise, link: "#enterprise" },
      { name: t.nav.projects, link: "#projects" },
      { name: t.nav.map, link: "#map" },
      { name: t.nav.testimonials, link: "#testimonials" },
      { name: t.nav.contact, link: "#contact" },
    ];

    return [
      {
        id: "open-blog",
        label: "Open Knowledge Blog (/blog)",
        group: t.command.groups.quick,
        hint: "Blog",
        icon: <FiTerminal className="text-emerald-500 dark:text-emerald-300" />,
        run: () => {
          onClose();
          window.location.href = "/blog";
        },
      },
      {
        id: "open-client-portal",
        label: "Open Client Project Portal (/portal/client)",
        group: t.command.groups.quick,
        hint: "Client",
        icon: <FiLayers className="text-cyan-500 dark:text-cyan-300" />,
        run: () => {
          onClose();
          window.location.href = "/portal/client";
        },
      },
      {
        id: "open-student-portal",
        label: "Open Student Academy Hub (/portal/student)",
        group: t.command.groups.quick,
        hint: "Student",
        icon: <FiGlobe className="text-emerald-500 dark:text-emerald-300" />,
        run: () => {
          onClose();
          window.location.href = "/portal/student";
        },
      },
      {
        id: "open-admin-studio",
        label: "Open Admin Studio (/admin)",
        group: t.command.groups.quick,
        hint: "Admin",
        icon: <FiArrowUpRight className="text-amber-500" />,
        run: () => {
          onClose();
          window.location.href = "/admin";
        },
      },
      {
        id: "copy-email",
        label: copied
          ? t.command.emailCopied
          : `${t.command.copyEmail} (${CONTACT_EMAIL})`,
        group: t.command.groups.quick,
        hint: "Email",
        icon: copied ? (
          <FiCheck className="text-emerald-500" />
        ) : (
          <FiCopy className="text-emerald-500 dark:text-emerald-300" />
        ),
        run: () => {
          navigator.clipboard?.writeText(CONTACT_EMAIL);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: "toggle-theme",
        label: t.command.toggleTheme,
        group: t.command.groups.quick,
        hint: isDark ? "Light" : "Dark",
        icon: isDark ? (
          <FiSun className="text-amber-400" />
        ) : (
          <FiMoon className="text-emerald-600" />
        ),
        run: () => {
          setTheme(isDark ? "light" : "dark");
          onClose();
        },
      },
      ...LOCALES.filter((l) => l.code !== locale).map((l) => ({
        id: `lang-${l.code}`,
        label: `${t.command.switchLang}: ${l.native} (${l.label})`,
        group: t.command.groups.quick,
        hint: l.label,
        icon: <FiGlobe className="text-cyan-500 dark:text-cyan-300" />,
        run: () => {
          setLocale(l.code);
          onClose();
        },
      })),
      ...navItemsLocalized.map((n) => ({
        id: `nav-${n.link}`,
        label: `${t.command.jumpTo} ${n.name}`,
        group: t.command.groups.nav,
        hint: n.link,
        icon: <FiHash className="text-cyan-500 dark:text-cyan-300" />,
        run: () => {
          onClose();
          const el = document.querySelector(n.link);
          el?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...enterpriseProjects.map((ep) => ({
        id: `ent-${ep.id}`,
        label: `${ep.brand} — ${t.enterprise.items[ep.id]?.domain || ep.domain}`,
        group: t.command.groups.enterprise,
        hint: "Live",
        icon: <FiLayers style={{ color: ep.accentHex }} />,
        run: () => {
          window.open(ep.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.title} — ${t.projects.items[p.id]?.subtitle || p.subtitle}`,
        group: t.command.groups.projects,
        hint: t.projects.categories[p.category] || p.category,
        icon: <FiTerminal style={{ color: p.accentHex }} />,
        run: () => {
          window.open(p.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      ...socialMedia.map((s) => ({
        id: `soc-${s.id}`,
        label: `${t.command.open} ${s.name}`,
        group: t.command.groups.social,
        hint: "External",
        icon: <FiArrowUpRight className="text-slate-600 dark:text-white/70" />,
        run: () => {
          window.open(s.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];
  }, [copied, locale, onClose, resolvedTheme, setLocale, setTheme, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[7500] flex items-start justify-center bg-slate-950/60 dark:bg-black/75 backdrop-blur-md px-4 pt-[10vh] sm:pt-[12vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-100 shadow-[0_30px_100px_rgba(0,0,0,0.45)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-4 py-3.5">
              <FiSearch className="h-4 w-4 text-emerald-600 dark:text-emerald-300 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.command.placeholder}
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none"
              />
              <kbd className="rounded border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-white/50">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400 dark:text-white/40 font-mono">
                  {t.command.empty}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "bg-emerald-500/15 dark:bg-emerald-500/20 text-slate-950 dark:text-white border border-emerald-500/30"
                          : "text-slate-700 dark:text-white/75 border border-transparent hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {item.label}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500 dark:text-white/40">
                            {item.group}
                          </p>
                        </div>
                      </div>
                      {item.hint && (
                        <span className="shrink-0 rounded-full bg-slate-100 dark:bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-white/50">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 px-4 py-2.5 text-[11px] font-mono text-slate-500 dark:text-white/40">
              <span className="flex items-center gap-2">
                <ReziLogo size={18} showWordmark={false} />
                {t.command.footerTitle}
              </span>
              <span className="hidden sm:inline">{t.command.footerHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
