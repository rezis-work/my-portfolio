"use client";
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PersonalProject, projects } from "@/data";
import { useLanguage } from "@/lib/i18n";
import { SpotlightCard } from "./ui/SpotlightCard";
import { FiArrowUpRight, FiExternalLink, FiInfo, FiStar, FiX } from "react-icons/fi";

const CATEGORIES = [
  "All",
  "FinTech",
  "Entertainment",
  "Food & Discovery",
  "Creator Platform",
  "Gaming",
] as const;

const RecentProjects = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<PersonalProject | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mb-10 sm:mb-12 text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300/90 mb-3">
          {t.projects.eyebrow}
        </span>
        <h2 className="heading">
          {t.projects.headingStart}{" "}
          <span className="gradient-text">{t.projects.headingHighlight}</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-white/60">
          {t.projects.subtitlePrefix}{" "}
          <span className="text-emerald-600 dark:text-emerald-300 font-medium">
            Financinio
          </span>
          ,{" "}
          <span className="text-amber-600 dark:text-amber-300 font-medium">
            CineBridge
          </span>
          ,{" "}
          <span className="text-orange-600 dark:text-orange-300 font-medium">
            GeoRestaurants
          </span>
          ,{" "}
          <span className="text-rose-600 dark:text-rose-300 font-medium">
            GeTube
          </span>
          , &amp;{" "}
          <span className="text-teal-600 dark:text-teal-300 font-medium">
            Neon Vault
          </span>
          .
        </p>

        {/* Horizontal scroll-friendly mobile filter pills */}
        <div className="mt-7 flex justify-center">
          <div className="max-w-full overflow-x-auto no-scrollbar">
            <div className="relative z-0 isolate inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-obsidian-100/90 p-1.5 shadow-sm">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "text-white"
                        : "text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600"
                      />
                    )}
                    {t.projects.categories[cat] || cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Projects Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const loc = t.projects.items[project.id];
            const subtitle = loc?.subtitle || project.subtitle;
            const des = loc?.des || project.des;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`${
                  filtered.length % 2 === 1 && idx === filtered.length - 1
                    ? "lg:col-span-2 lg:w-[calc(50%-0.75rem)] lg:mx-auto"
                    : ""
                }`}
              >
                <SpotlightCard
                  enableTilt
                  spotlightColor={`${project.accentHex}26`}
                  className="group h-full flex flex-col p-4 sm:p-6"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-obsidian aspect-[16/9]"
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1">
                      <FiStar
                        className="h-3 w-3"
                        style={{ color: project.accentHex }}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white">
                        {t.projects.featured} · {project.year}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] text-white/90">
                      {t.projects.categories[project.category] ||
                        project.category}
                    </div>
                  </a>

                  <div className="mt-4 sm:mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                        {project.title}
                      </h3>
                      <p
                        className="text-xs font-mono mt-0.5 font-medium"
                        style={{ color: project.accentHex }}
                      >
                        {subtitle}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-white/65">
                        {des}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-white/85 hover:border-emerald-500/45 transition-colors"
                        >
                          <FiInfo className="h-3.5 w-3.5" />
                          {t.projects.details}
                        </button>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-obsidian transition-transform hover:scale-105 active:scale-95"
                          style={{
                            backgroundColor: project.accentHex,
                          }}
                        >
                          <span>{t.projects.liveApp}</span>
                          <FiArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Portaled Case Study Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeProject.title} details`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="fixed inset-0 z-[7500] flex items-end sm:items-center justify-center bg-slate-950/70 dark:bg-black/80 backdrop-blur-md p-0 sm:p-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-100 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close modal"
                    className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-white hover:bg-obsidian transition-colors"
                  >
                    <FiX className="h-4 w-4" />
                  </button>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian border-b border-slate-200 dark:border-white/10">
                    <img
                      src={activeProject.img}
                      alt={activeProject.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span
                        className="rounded-full px-3 py-0.5 text-obsidian font-semibold"
                        style={{ backgroundColor: activeProject.accentHex }}
                      >
                        {t.projects.categories[activeProject.category] ||
                          activeProject.category}
                      </span>
                      <span className="text-slate-500 dark:text-white/50">
                        {activeProject.year}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {activeProject.title}
                    </h3>
                    <p
                      className="text-sm font-mono mt-0.5 font-medium"
                      style={{ color: activeProject.accentHex }}
                    >
                      {t.projects.items[activeProject.id]?.subtitle ||
                        activeProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-white/75">
                      {t.projects.items[activeProject.id]?.longDes ||
                        activeProject.longDes}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-800 dark:text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(null)}
                        className="rounded-full border border-slate-300 dark:border-white/15 px-5 py-2.5 text-sm text-slate-700 dark:text-white/75 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                      >
                        {t.projects.close}
                      </button>
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-6 py-2.5 text-sm font-semibold text-white dark:text-obsidian hover:opacity-90 transition-opacity"
                      >
                        <span>{t.projects.launchLive}</span>
                        <FiExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default RecentProjects;
