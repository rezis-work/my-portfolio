"use client";
import React from "react";
import { motion } from "framer-motion";
import { enterpriseProjects } from "@/data";
import { useLanguage } from "@/lib/i18n";
import { SpotlightCard } from "./ui/SpotlightCard";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const EnterpriseWork = () => {
  const { t } = useLanguage();

  return (
    <section id="enterprise" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mb-12 sm:mb-16 text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-300/90 mb-3">
          {t.enterprise.eyebrow}
        </span>
        <h2 className="heading">
          {t.enterprise.headingStart}{" "}
          <span className="gradient-text">{t.enterprise.headingHighlight}</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-white/60">
          {t.enterprise.subtitle}
        </p>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {enterpriseProjects.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          const loc = t.enterprise.items[item.id];
          const role = loc?.role || item.role;
          const domain = loc?.domain || item.domain;
          const badge = loc?.badge || item.badge;
          const tagline = loc?.tagline || item.tagline;
          const description = loc?.description || item.description;
          const highlights = loc?.highlights || item.highlights;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor={`${item.accentHex}29`}
                className="group overflow-hidden p-4 sm:p-7 lg:p-8"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center ${
                    isReversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Visual Showcase Frame */}
                  <div className="lg:col-span-7 relative">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-obsidian aspect-[16/9] shadow-xl"
                    >
                      <img
                        src={item.image}
                        alt={`${item.brand} digital platform showcase`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/85 px-3 py-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: item.accentHex,
                            boxShadow: `0 0 10px ${item.accentHex}`,
                          }}
                        />
                        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/95">
                          {badge}
                        </span>
                      </div>

                      <div className="hidden sm:flex absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 items-center gap-1.5 rounded-full border border-white/20 bg-obsidian/90 px-4 py-2 text-xs font-semibold text-white">
                        <span>
                          {t.enterprise.visit} {item.brand}
                        </span>
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </a>
                  </div>

                  {/* Brand Story & Engineering Highlights */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-4 sm:space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-white/55">
                        <span style={{ color: item.accentHex }}>0{idx + 1}</span>
                        <span>/</span>
                        <span>{domain}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                          {item.brand}
                        </h3>
                        <span
                          className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold"
                          style={{
                            borderColor: `${item.accentHex}66`,
                            backgroundColor: `${item.accentHex}18`,
                            color: item.accentHex,
                          }}
                        >
                          {role}
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-medium text-slate-800 dark:text-white/90">
                        {tagline}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-white/70">
                        {description}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-white/75"
                        >
                          <FiCheckCircle
                            className="h-4 w-4 mt-0.5 shrink-0"
                            style={{ color: item.accentHex }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-slate-950 dark:bg-white/[0.06] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 dark:hover:bg-white/[0.12]"
                      >
                        <span>
                          {t.enterprise.explore} {item.brand}
                        </span>
                        <FiArrowUpRight
                          className="h-4 w-4"
                          style={{ color: item.accentHex }}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default EnterpriseWork;
