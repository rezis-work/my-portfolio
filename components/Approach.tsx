"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { approachPhases } from "@/data";

const Approach = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="relative py-24">
      <div className="mb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/90 mb-3"
        >
          05 / Engineering Process
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          How I <span className="gradient-text">Architect &amp; Ship</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {approachPhases.map((phase, idx) => {
          const isOpen = activeIdx === idx;
          return (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={() => setActiveIdx(isOpen ? null : idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIdx(isOpen ? null : idx);
                }
              }}
              className="group relative min-h-[340px] sm:min-h-[380px] overflow-hidden rounded-3xl border border-white/[0.1] bg-obsidian-100/80 p-7 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-500 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              style={{
                boxShadow: isOpen
                  ? `0 0 50px -10px ${phase.borderGlow}`
                  : undefined,
              }}
            >
              {/* Animated background wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${phase.gradient} transition-opacity duration-500 ${
                  isOpen ? "opacity-100" : "opacity-35 group-hover:opacity-100"
                }`}
              />

              {/* Animated dot matrix grid */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-dot-white/[0.14] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)] transition-all duration-700 ${
                  isOpen
                    ? "opacity-90 scale-105"
                    : "opacity-25 group-hover:opacity-90 group-hover:scale-105"
                }`}
              />

              {/* Top phase pill with spinning conic aura */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px]">
                  <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#A855F7_0%,#06B6D4_50%,#A855F7_100%)]" />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-obsidian px-4 py-1.5 font-mono text-xs font-semibold text-white">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: phase.dotColor,
                        boxShadow: `0 0 10px ${phase.dotColor}`,
                      }}
                    />
                    {phase.phase}
                  </span>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-widest text-white/45">
                  {phase.subtitle}
                </span>
              </div>

              {/* Main content — always readable on mobile & desktop, dynamically elevates on hover/active */}
              <div className="relative z-10 mt-10 transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {phase.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/75 group-hover:text-white/95 transition-colors">
                  {phase.des}
                </p>
              </div>

              {/* Bottom kinetic bar */}
              <div className="relative z-10 mt-6 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <motion.div
                  animate={{
                    width: isOpen ? "100%" : "28%",
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: phase.dotColor,
                    boxShadow: `0 0 14px ${phase.dotColor}`,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Approach;
