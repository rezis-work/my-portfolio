"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SpotlightCard } from "./ui/SpotlightCard";
import { CONTACT_EMAIL, techStackRows } from "@/data";
import { FiCheck, FiCopy, FiCpu, FiGlobe, FiLayers, FiUsers } from "react-icons/fi";
import { SiRust, SiTypescript } from "react-icons/si";

const RUST_SNIPPET = `#[tokio::main]
async fn main() -> Result<(), Error> {
  let app = Router::new()
    .route("/v1/health", get(health))
    .route("/v1/stream", get(realtime_ws))
    .layer(CompressionLayer::new());

  serve("0.0.0.0:8080", app).await
}`;

const TS_SNIPPET = `export async function shipFeature<T>(
  spec: ArchitectureSpec<T>
): Promise<ProductionRelease<T>> {
  const edge = await compileEdgeBundle(spec);
  return deployGlobal({
    frameworks: ["React", "Next", "Svelte", "Vue"],
    latencyTargetMs: 18,
    zeroDowntime: true,
    artifact: edge,
  });
}`;

interface ConfettiDot {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  distance: number;
}

const Grid = () => {
  const [timeStr, setTimeStr] = useState<string>("--:--:--");
  const [codeTab, setCodeTab] = useState<"rust" | "ts">("rust");
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState<ConfettiDot[]>([]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tbilisi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr("UTC+4");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    const palette = ["#A855F7", "#06B6D4", "#10B981", "#F59E0B", "#EC4899"];
    const dots: ConfettiDot[] = Array.from({ length: 22 }, (_, i) => ({
      id: Date.now() + i,
      x: 0,
      y: 0,
      color: palette[i % palette.length],
      angle: (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.3,
      distance: 55 + Math.random() * 65,
    }));
    setBurst(dots);
    setTimeout(() => setCopied(false), 2600);
    setTimeout(() => setBurst([]), 900);
  };

  return (
    <section id="about" className="relative py-24 scroll-mt-24">
      <div className="mb-14 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-violet-300/90 mb-3"
        >
          01 / Engineering DNA
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          Full-Stack Depth,{" "}
          <span className="gradient-text">Systems Precision</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
        {/* Card 1: End-to-End Architecture Pipeline */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(139, 92, 246, 0.24)"
          className="md:col-span-6 lg:col-span-7 min-h-[320px] p-7 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-mono text-violet-200">
                <FiLayers className="h-3 w-3" />
                End-to-End Systems
              </span>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                From Rust Backends to 60fps Interfaces
              </h3>
              <p className="mt-2.5 text-sm text-white/65 max-w-xl leading-relaxed">
                7+ years bridging low-latency backend services, strict TypeScript
                contracts, and fluid multi-framework frontends that scale cleanly to
                millions of users.
              </p>
            </div>
          </div>

          {/* Animated SVG Data Flow Pipeline */}
          <div className="mt-8 relative rounded-2xl border border-white/[0.07] bg-obsidian/80 p-4 sm:p-5 overflow-hidden">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 relative z-10 text-center">
              {[
                {
                  title: "Frontend Layer",
                  sub: "React · Next · Svelte · Vue",
                  color: "border-cyan-400/35 bg-cyan-500/10 text-cyan-200",
                },
                {
                  title: "Edge & API Mesh",
                  sub: "TypeScript · GraphQL · WS",
                  color: "border-violet-400/35 bg-violet-500/10 text-violet-200",
                },
                {
                  title: "Core Services",
                  sub: "Rust · Node.js · Postgres",
                  color: "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
                },
              ].map((node, idx) => (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                  className={`rounded-xl border px-2.5 py-3 backdrop-blur-md ${node.color}`}
                >
                  <p className="font-display text-xs sm:text-sm font-semibold text-white">
                    {node.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] sm:text-[11px] opacity-80">
                    {node.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Animated beam underneath */}
            <div className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                animate={{ x: ["-40%", "140%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.6,
                  ease: "easeInOut",
                }}
                className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-violet-400 shadow-[0_0_16px_rgba(6,182,212,0.9)]"
              />
            </div>
          </div>
        </SpotlightCard>

        {/* Card 2: Global Timezone & Orbital Radar */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(6, 182, 212, 0.24)"
          className="md:col-span-6 lg:col-span-5 min-h-[320px] p-7 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-mono text-cyan-200">
              <FiGlobe className="h-3 w-3" />
              Global Collaboration
            </span>
            <span className="font-mono text-xs text-emerald-300 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              UTC+4 · {timeStr}
            </span>
          </div>

          {/* Animated Orbital Radar */}
          <div className="relative my-5 flex items-center justify-center h-36">
            <div className="absolute h-36 w-36 rounded-full border border-cyan-400/15 animate-[spin_22s_linear_infinite]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06B6D4]" />
            </div>
            <div className="absolute h-24 w-24 rounded-full border border-violet-400/25 animate-[spin_14s_linear_infinite_reverse]">
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_#8B5CF6]" />
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center rounded-full h-14 w-14 border border-white/20 bg-obsidian-200/90 shadow-[0_0_30px_rgba(6,182,212,0.28)]">
              <span className="font-mono text-[10px] font-bold text-cyan-200">
                GEO
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Seamless Across US &amp; EU Time Zones
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-white/60">
              Based in Tbilisi, Georgia — experienced shipping daily with distributed
              engineering teams across America and Europe.
            </p>
          </div>
        </SpotlightCard>

        {/* Card 3: Polyglot Tech Stack Dual Kinetic Marquee */}
        <SpotlightCard
          spotlightColor="rgba(16, 185, 129, 0.2)"
          className="md:col-span-6 lg:col-span-6 p-7 sm:p-8 flex flex-col justify-between overflow-hidden"
        >
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-200">
              <FiCpu className="h-3 w-3" />
              Polyglot Stack
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              TypeScript, Rust &amp; Every Modern Frontend Framework
            </h3>
            <p className="mt-1.5 text-sm text-white/60">
              Framework-agnostic mastery — choosing the sharpest architecture for each
              product rather than forcing one tool everywhere.
            </p>
          </div>

          {/* Dual opposing infinite marquees */}
          <div className="space-y-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max gap-2.5 animate-scroll [--animation-duration:28s]">
              {[
                ...techStackRows.languagesAndBackend,
                ...techStackRows.languagesAndBackend,
              ].map((tech, i) => (
                <span
                  key={`b-${i}`}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-white/85 whitespace-nowrap transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex w-max gap-2.5 animate-scroll-reverse [--animation-duration:32s]">
              {[
                ...techStackRows.frontendFrameworks,
                ...techStackRows.frontendFrameworks,
              ].map((tech, i) => (
                <span
                  key={`f-${i}`}
                  className="rounded-xl border border-violet-400/15 bg-violet-500/[0.06] px-3.5 py-2 text-xs font-mono text-violet-100/90 whitespace-nowrap transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Card 4: Interactive Rust / TypeScript Code Playground */}
        <SpotlightCard
          spotlightColor="rgba(249, 115, 22, 0.22)"
          className="md:col-span-6 lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-obsidian/80 p-1">
              {(
                [
                  {
                    id: "rust",
                    label: "engine.rs",
                    icon: <SiRust className="h-3.5 w-3.5 text-orange-400" />,
                  },
                  {
                    id: "ts",
                    label: "platform.ts",
                    icon: <SiTypescript className="h-3.5 w-3.5 text-sky-400" />,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCodeTab(tab.id)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono transition-colors ${
                    codeTab === tab.id ? "text-white" : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {codeTab === tab.id && (
                    <motion.span
                      layoutId="code-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 border border-white/15"
                    />
                  )}
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <motion.pre
            key={codeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-x-auto rounded-2xl border border-white/[0.07] bg-obsidian/90 p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-violet-100/90"
          >
            <code>{codeTab === "rust" ? RUST_SNIPPET : TS_SNIPPET}</code>
          </motion.pre>
        </SpotlightCard>

        {/* Card 5: Mentorship & Engineering Leadership */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(236, 72, 153, 0.2)"
          className="md:col-span-3 lg:col-span-7 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1 text-[11px] font-mono text-fuchsia-200">
              <FiUsers className="h-3 w-3" />
              Mentorship &amp; Craft
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              Mentored 100+ Engineers Into Production
            </h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">
              Beyond shipping code, I love raising engineering bars — teaching modern
              architecture, TypeScript rigor, clean abstractions, and product thinking.
            </p>
          </div>
          <div className="shrink-0 flex items-end gap-2.5 h-24 px-4 py-3 rounded-2xl border border-white/[0.07] bg-obsidian/70">
            {[38, 54, 68, 82, 100].map((h, i) => (
              <motion.div
                key={h}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-4 rounded-t-md bg-gradient-to-t from-violet-600 via-fuchsia-400 to-cyan-300 shadow-[0_0_12px_rgba(168,85,247,0.45)]"
              />
            ))}
          </div>
        </SpotlightCard>

        {/* Card 6: Interactive Email Copy CTA with Particle Burst */}
        <SpotlightCard
          spotlightColor="rgba(168, 85, 247, 0.3)"
          className="md:col-span-3 lg:col-span-5 p-7 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/25 via-fuchsia-600/15 to-cyan-500/20 animate-pulse-slow"
          />
          <div className="relative z-10 flex flex-col items-center">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Ready to build something extraordinary?
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-white/65">
              One click to grab my direct email.
            </p>

            <div className="relative mt-5">
              {/* Particle burst confetti */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {burst.map((dot) => (
                  <motion.span
                    key={dot.id}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(dot.angle) * dot.distance,
                      y: Math.sin(dot.angle) * dot.distance,
                      opacity: 0,
                      scale: 0.2,
                    }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                    className="absolute h-2 w-2 rounded-full"
                    style={{ backgroundColor: dot.color }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group relative inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-obsidian/90 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.3)] transition-all hover:scale-105 hover:border-violet-300/60 active:scale-95"
              >
                {copied ? (
                  <>
                    <FiCheck className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="h-4 w-4 text-violet-300" />
                    <span>Copy my email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

export default Grid;
