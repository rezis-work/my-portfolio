"use client";
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PersonalProject, projects } from "@/data";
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
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<PersonalProject | null>(null);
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

  const featuredProjects = useMemo(
    () => filtered.filter((p) => p.featured),
    [filtered]
  );
  const otherProjects = useMemo(
    () => filtered.filter((p) => !p.featured),
    [filtered]
  );

  return (
    <section id="projects" className="relative py-24 scroll-mt-24">
      {/* Header */}
      <div className="mb-12 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-emerald-300/90 mb-3"
        >
          03 / Personal Products &amp; Labs
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          Selected <span className="gradient-text">Personal Projects</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60"
        >
          Independent products I designed, engineered, and shipped end-to-end —{" "}
          <span className="text-emerald-300 font-medium">Financinio</span>,{" "}
          <span className="text-amber-300 font-medium">CineBridge</span>,{" "}
          <span className="text-orange-300 font-medium">GeoRestaurants</span>,{" "}
          <span className="text-rose-300 font-medium">GeTube</span>, and{" "}
          <span className="text-teal-300 font-medium">Neon Vault</span>.
        </motion.p>

        {/* Interactive Spring Filter Tabs */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-obsidian-100/80 p-1.5 backdrop-blur-xl">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500/40 via-cyan-500/30 to-emerald-500/35 border border-white/15 shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Flagship Personal Projects (Financinio & CineBridge) */}
      {featuredProjects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <AnimatePresence mode="popLayout">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`perspective-1000 ${
                  featuredProjects.length % 2 === 1 &&
                  idx === featuredProjects.length - 1
                    ? "lg:col-span-2 lg:w-[calc(50%-0.75rem)] lg:mx-auto"
                    : ""
                }`}
              >
                <SpotlightCard
                  enableTilt
                  spotlightColor={`${project.accentHex}33`}
                  className="group h-full flex flex-col p-5 sm:p-6"
                >
                  {/* Visual Preview */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block overflow-hidden rounded-2xl border border-white/10 bg-obsidian aspect-[16/9]"
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-3 py-1 backdrop-blur-xl">
                      <FiStar
                        className="h-3 w-3"
                        style={{ color: project.accentHex }}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white">
                        Featured · {project.year}
                      </span>
                    </div>

                    <div className="absolute top-3.5 right-3.5 rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 font-mono text-[10px] text-white/80 backdrop-blur-xl">
                      {project.category}
                    </div>
                  </a>

                  {/* Details */}
                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-2xl font-bold text-white group-hover:text-violet-200 transition-colors">
                            {project.title}
                          </h3>
                          <p
                            className="text-xs font-mono mt-0.5"
                            style={{ color: project.accentHex }}
                          >
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-white/65">
                        {project.des}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80 hover:border-white/25 hover:text-white transition-colors"
                        >
                          <FiInfo className="h-3.5 w-3.5" />
                          Details
                        </button>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-obsidian transition-transform hover:scale-105 active:scale-95"
                          style={{
                            backgroundColor: project.accentHex,
                            boxShadow: `0 0 22px ${project.accentHex}55`,
                          }}
                        >
                          <span>Live App</span>
                          <FiArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Additional Personal Projects Grid */}
      {otherProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {otherProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="perspective-1000"
              >
                <SpotlightCard
                  enableTilt
                  spotlightColor={`${project.accentHex}2A`}
                  className="group h-full flex flex-col p-4 sm:p-5"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#1b2038] via-[#121629] to-[#0a0c18] aspect-[16/10] flex items-center justify-center p-4"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-35"
                      style={{
                        background: `radial-gradient(circle at 50% 45%, ${project.accentHex}88, transparent 72%)`,
                      }}
                    />
                    <img
                      src={project.img}
                      alt={project.title}
                      className="relative z-10 max-h-full max-w-full object-contain rounded-lg drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-1"
                    />
                    <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-obsidian/80 px-2.5 py-0.5 font-mono text-[10px] text-white/75 backdrop-blur-md">
                      {project.category}
                    </span>
                  </a>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-violet-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[11px] font-mono text-white/50">
                        {project.subtitle}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm text-white/65 line-clamp-2 leading-relaxed">
                        {project.des}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Inspect ${project.title}`}
                          className="rounded-full border border-white/10 p-1.5 text-white/65 hover:border-white/30 hover:text-white transition-colors"
                        >
                          <FiInfo className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-white transition-colors"
                        >
                          Live
                          <FiArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Interactive Case Study Modal (portaled above FloatingNav) */}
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
                className="fixed inset-0 z-[7500] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-obsidian-100 shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close modal"
                    className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-white/80 backdrop-blur-md hover:bg-white/15 hover:text-white transition-colors"
                  >
                    <FiX className="h-4 w-4" />
                  </button>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian border-b border-white/10">
                    <img
                      src={activeProject.img}
                      alt={activeProject.title}
                      className={`h-full w-full ${
                        activeProject.featured
                          ? "object-cover"
                          : "object-contain p-6"
                      }`}
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span
                        className="rounded-full px-3 py-0.5 text-obsidian font-semibold"
                        style={{ backgroundColor: activeProject.accentHex }}
                      >
                        {activeProject.category}
                      </span>
                      <span className="text-white/50">{activeProject.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeProject.title}
                    </h3>
                    <p
                      className="text-sm font-mono mt-0.5"
                      style={{ color: activeProject.accentHex }}
                    >
                      {activeProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                      {activeProject.longDes}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(null)}
                        className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        Close
                      </button>
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-obsidian hover:bg-violet-200 transition-colors"
                      >
                        <span>Launch Live App</span>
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
