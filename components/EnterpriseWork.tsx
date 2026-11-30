"use client";
import React from "react";
import { motion } from "framer-motion";
import { enterpriseProjects } from "@/data";
import { SpotlightCard } from "./ui/SpotlightCard";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const EnterpriseWork = () => {
  return (
    <section id="enterprise" className="relative py-24 scroll-mt-24">
      {/* Subtle section header */}
      <div className="mb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/90 mb-3"
        >
          02 / Global Enterprise Impact
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          Flagship Platforms for{" "}
          <span className="gradient-text">World-Class Brands</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60"
        >
          High-scale consumer and enterprise digital products engineered for global
          traffic, uncompromising design fidelity, and rock-solid performance.
        </motion.p>
      </div>

      {/* Alternating large studio showcase cards */}
      <div className="space-y-8">
        {enterpriseProjects.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="perspective-1000"
            >
              <SpotlightCard
                spotlightColor={`${item.accentHex}33`}
                className="group overflow-hidden p-5 sm:p-7 lg:p-8"
              >
                {/* Brand ambient radial aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-[100px] transition-opacity duration-500 group-hover:opacity-40"
                  style={{
                    background: `radial-gradient(circle, ${item.accentFrom}, ${item.accentTo})`,
                  }}
                />

                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center ${
                    isReversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Visual Showcase Frame */}
                  <div className="lg:col-span-7 relative">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian aspect-[16/9] shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
                    >
                      <motion.img
                        src={item.image}
                        alt={`${item.brand} digital platform showcase`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      {/* Glossy sheen sweep on hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 opacity-70 transition-opacity duration-500 group-hover:opacity-40"
                      />
                      {/* Floating Brand Pill */}
                      <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/80 px-3.5 py-1.5 backdrop-blur-xl">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: item.accentHex,
                            boxShadow: `0 0 12px ${item.accentHex}`,
                          }}
                        />
                        <span className="font-mono text-[11px] uppercase tracking-widest text-white/90">
                          {item.badge}
                        </span>
                      </div>

                      {/* Hover Launch Badge */}
                      <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-1.5 rounded-full border border-white/20 bg-obsidian/90 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl shadow-lg">
                        <span>Visit {item.brand}</span>
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </a>
                  </div>

                  {/* Brand Story & Engineering Highlights */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/55">
                        <span style={{ color: item.accentHex }}>0{idx + 1}</span>
                        <span>/</span>
                        <span>{item.domain}</span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                          {item.brand}
                        </h3>
                        <span
                          className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
                          style={{
                            borderColor: `${item.accentHex}55`,
                            backgroundColor: `${item.accentHex}18`,
                            color: item.accentTo,
                          }}
                        >
                          {item.role}
                        </span>
                      </div>

                      <p
                        className="mt-1.5 text-sm font-medium"
                        style={{ color: item.accentTo }}
                      >
                        {item.tagline}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-white/70">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/75"
                        >
                          <FiCheckCircle
                            className="h-4 w-4 mt-0.5 shrink-0"
                            style={{ color: item.accentHex }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:bg-white/[0.12] hover:border-white/30"
                      >
                        <span>Explore {item.brand}</span>
                        <FiArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
