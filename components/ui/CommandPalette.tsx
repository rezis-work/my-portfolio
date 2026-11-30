"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CONTACT_EMAIL,
  enterpriseProjects,
  navItems,
  projects,
  socialMedia,
} from "@/data";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiHash,
  FiLayers,
  FiSearch,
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
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const items: CommandAction[] = [
      {
        id: "copy-email",
        label: copied ? "Email Copied to Clipboard!" : `Copy Email (${CONTACT_EMAIL})`,
        group: "Quick Actions",
        hint: "Email",
        icon: copied ? (
          <FiCheck className="text-emerald-400" />
        ) : (
          <FiCopy className="text-violet-300" />
        ),
        run: () => {
          navigator.clipboard?.writeText(CONTACT_EMAIL);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 800);
        },
      },
      ...navItems.map((n) => ({
        id: `nav-${n.name}`,
        label: `Jump to ${n.name}`,
        group: "Navigation",
        hint: n.link,
        icon: <FiHash className="text-cyan-300" />,
        run: () => {
          onClose();
          const el = document.querySelector(n.link);
          el?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...enterpriseProjects.map((ep) => ({
        id: `ent-${ep.id}`,
        label: `${ep.brand} — ${ep.domain}`,
        group: "Enterprise Brands",
        hint: "Live",
        icon: <FiLayers style={{ color: ep.accentHex }} />,
        run: () => {
          window.open(ep.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      ...projects.slice(0, 5).map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.title} — ${p.subtitle}`,
        group: "Personal Projects",
        hint: p.category,
        icon: <FiTerminal style={{ color: p.accentHex }} />,
        run: () => {
          window.open(p.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      ...socialMedia.map((s) => ({
        id: `soc-${s.id}`,
        label: `Open ${s.name}`,
        group: "Social",
        hint: "External",
        icon: <FiArrowUpRight className="text-white/70" />,
        run: () => {
          window.open(s.link, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];
    return items;
  }, [copied, onClose]);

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
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[7500] flex items-start justify-center bg-black/70 backdrop-blur-md px-4 pt-[12vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-100/95 shadow-[0_30px_100px_rgba(0,0,0,0.85),0_0_50px_rgba(139,92,246,0.2)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <FiSearch className="h-4 w-4 text-violet-300 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, brands, sections, or actions..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-white/50">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-white/40 font-mono">
                  No matching command found.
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
                          ? "bg-violet-500/20 text-white border border-violet-400/30"
                          : "text-white/75 border border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] border border-white/10">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {item.label}
                          </p>
                          <p className="text-[11px] font-mono text-white/40">
                            {item.group}
                          </p>
                        </div>
                      </div>
                      {item.hint && (
                        <span className="shrink-0 rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-mono text-white/50">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] font-mono text-white/40">
              <span className="flex items-center gap-2">
                <ReziLogo size={18} showWordmark={false} />
                Rezi&apos;s Command Center
              </span>
              <span>↑↓ Navigate · ↵ Select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
