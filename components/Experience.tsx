"use client";
import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { workExperience } from "@/data";
import { SpotlightCard } from "./ui/SpotlightCard";
import { FiBriefcase, FiCheck, FiMapPin } from "react-icons/fi";

const Experience = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-24 scroll-mt-24">
      <div className="mb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-violet-300/90 mb-3"
        >
          04 / 7+ Years Journey
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          Career <span className="gradient-text">Timeline</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60"
        >
          Over seven years evolving from pixel-perfect interactive frontends to
          full-stack architecture in TypeScript, Rust, and enterprise platforms.
        </motion.p>
      </div>

      {/* Scroll-linked timeline */}
      <div ref={containerRef} className="relative max-w-4xl mx-auto">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute left-5 sm:left-8 top-0 bottom-0 w-px bg-white/[0.08]"
        />

        {/* Animated glowing laser spine */}
        <motion.div
          aria-hidden="true"
          style={{ height: lineHeight }}
          className="absolute left-5 sm:left-8 top-0 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-violet-400 via-cyan-400 to-emerald-400 shadow-[0_0_20px_rgba(6,182,212,0.85)]"
        />

        <div className="space-y-8">
          {workExperience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-14 sm:pl-20"
            >
              {/* Glowing timeline node */}
              <div className="absolute left-[13px] sm:left-[25px] top-7 flex h-4 w-4 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/50" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-obsidian bg-gradient-to-tr from-violet-400 to-cyan-300 shadow-[0_0_14px_rgba(139,92,246,0.9)]" />
              </div>

              <SpotlightCard
                spotlightColor="rgba(139, 92, 246, 0.2)"
                className="p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-mono text-[11px] text-violet-200">
                    <FiBriefcase className="h-3 w-3" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-white/45">
                    <FiMapPin className="h-3 w-3 text-cyan-400" />
                    {item.location}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-300/90">
                  {item.company}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.desc}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/75"
                    >
                      <FiCheck className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
