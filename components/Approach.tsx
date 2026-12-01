"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { approachPhases } from "@/data";
import { useLanguage } from "@/lib/i18n";

const Approach = () => {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mb-12 sm:mb-16 text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-300/90 mb-3">
          {t.approach.eyebrow}
        </span>
        <h2 className="heading">
          {t.approach.headingStart}{" "}
          <span className="gradient-text">{t.approach.headingHighlight}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {approachPhases.map((phase, idx) => {
          const isOpen = activeIdx === idx;
          const loc = t.approach.phases[idx];

          return (
            <div
              key={phase.phase}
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
              className="group relative min-h-[300px] sm:min-h-[360px] overflow-hidden rounded-3xl surface-card p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-emerald-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${phase.gradient} transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-35 group-hover:opacity-100"
                }`}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px]">
                  <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10B981_0%,#14B8A6_45%,#A3E635_75%,#10B981_100%)]" />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-obsidian px-4 py-1.5 font-mono text-xs font-semibold text-white">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: phase.dotColor }}
                    />
                    {loc?.phase || phase.phase}
                  </span>
                </div>

                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 dark:text-white/50 text-right">
                  {loc?.subtitle || phase.subtitle}
                </span>
              </div>

              <div className="relative z-10 mt-8 transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                  {loc?.title || phase.title}
                </h3>
                <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-white/75">
                  {loc?.des || phase.des}
                </p>
              </div>

              <div className="relative z-10 mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                <motion.div
                  animate={{ width: isOpen ? "100%" : "28%" }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: phase.dotColor }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Approach;
