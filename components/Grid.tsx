"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SpotlightCard } from "./ui/SpotlightCard";
import { CONTACT_EMAIL, techStackRows } from "@/data";
import { useLanguage } from "@/lib/i18n";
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
  color: string;
  angle: number;
  distance: number;
}

const Grid = () => {
  const { t } = useLanguage();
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
    const dots: ConfettiDot[] = Array.from({ length: 18 }, (_, i) => ({
      id: Date.now() + i,
      color: palette[i % palette.length],
      angle: (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25,
      distance: 50 + Math.random() * 55,
    }));
    setBurst(dots);
    setTimeout(() => setCopied(false), 2600);
    setTimeout(() => setBurst([]), 850);
  };

  const pipeStyles = [
    "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-200",
    "border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-200",
    "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200",
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mb-12 sm:mb-14 text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300/90 mb-3">
          {t.bento.eyebrow}
        </span>
        <h2 className="heading">
          {t.bento.headingStart}{" "}
          <span className="gradient-text">{t.bento.headingHighlight}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Card 1: End-to-End Architecture Pipeline */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(139, 92, 246, 0.2)"
          className="md:col-span-6 lg:col-span-7 min-h-[300px] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-mono text-violet-700 dark:text-violet-200">
              <FiLayers className="h-3 w-3" />
              {t.bento.card1Badge}
            </span>
            <h3 className="mt-4 font-display text-xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {t.bento.card1Title}
            </h3>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-white/65 max-w-xl leading-relaxed">
              {t.bento.card1Desc}
            </p>
          </div>

          <div className="mt-7 relative rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-slate-50 dark:bg-obsidian/80 p-3.5 sm:p-5 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 relative z-10 text-center">
              {t.bento.pipeline.map((node, idx) => (
                <div
                  key={node.title}
                  className={`rounded-xl border px-3 py-3 ${pipeStyles[idx]}`}
                >
                  <p className="font-display text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {node.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] sm:text-[11px] opacity-85">
                    {node.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.06]">
              <motion.div
                animate={{ x: ["-40%", "140%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.6,
                  ease: "easeInOut",
                }}
                className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-cyan-500 to-violet-500"
              />
            </div>
          </div>
        </SpotlightCard>

        {/* Card 2: Global Timezone & Orbital Radar */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(6, 182, 212, 0.2)"
          className="md:col-span-6 lg:col-span-5 min-h-[300px] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-mono text-cyan-700 dark:text-cyan-200">
              <FiGlobe className="h-3 w-3" />
              {t.bento.card2Badge}
            </span>
            <span className="font-mono text-xs text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              UTC+4 · {timeStr}
            </span>
          </div>

          <div className="relative my-5 flex items-center justify-center h-32">
            <div className="absolute h-32 w-32 rounded-full border border-cyan-500/25 animate-[spin_22s_linear_infinite]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-500" />
            </div>
            <div className="absolute h-20 w-20 rounded-full border border-violet-500/35 animate-[spin_14s_linear_infinite_reverse]">
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 rounded-full bg-violet-500" />
            </div>
            <div className="relative z-10 flex items-center justify-center rounded-full h-12 w-12 border border-slate-300 dark:border-white/20 bg-white dark:bg-obsidian-200 shadow-md">
              <span className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-200">
                GEO
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.bento.card2Title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-white/60">
              {t.bento.card2Desc}
            </p>
          </div>
        </SpotlightCard>

        {/* Card 3: Polyglot Tech Stack Dual Kinetic Marquee */}
        <SpotlightCard
          spotlightColor="rgba(16, 185, 129, 0.18)"
          className="md:col-span-6 lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
        >
          <div className="mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-200">
              <FiCpu className="h-3 w-3" />
              {t.bento.card3Badge}
            </span>
            <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.bento.card3Title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-white/60">
              {t.bento.card3Desc}
            </p>
          </div>

          <div className="space-y-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max gap-2.5 animate-scroll [--animation-duration:28s]">
              {[
                ...techStackRows.languagesAndBackend,
                ...techStackRows.languagesAndBackend,
              ].map((tech, i) => (
                <span
                  key={`b-${i}`}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-slate-800 dark:text-white/85 whitespace-nowrap"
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
                  className="rounded-xl border border-violet-500/20 bg-violet-500/[0.08] px-3.5 py-2 text-xs font-mono text-violet-800 dark:text-violet-100/90 whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Card 4: Interactive Rust / TypeScript Code Playground */}
        <SpotlightCard
          spotlightColor="rgba(249, 115, 22, 0.18)"
          className="md:col-span-6 lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
            </div>

            <div className="relative z-0 isolate flex items-center gap-1 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-obsidian/80 p-1">
              {(
                [
                  {
                    id: "rust",
                    label: "engine.rs",
                    icon: <SiRust className="h-3.5 w-3.5 text-orange-500" />,
                  },
                  {
                    id: "ts",
                    label: "platform.ts",
                    icon: <SiTypescript className="h-3.5 w-3.5 text-sky-500" />,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCodeTab(tab.id)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono transition-colors ${
                    codeTab === tab.id
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-500 dark:text-white/50 hover:text-slate-800 dark:hover:text-white/80"
                  }`}
                >
                  {codeTab === tab.id && (
                    <motion.span
                      layoutId="code-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white dark:bg-white/12 border border-slate-200 dark:border-white/15 shadow-sm"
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
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b0d18] p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-violet-100"
          >
            <code>{codeTab === "rust" ? RUST_SNIPPET : TS_SNIPPET}</code>
          </motion.pre>
        </SpotlightCard>

        {/* Card 5: Mentorship & Engineering Leadership */}
        <SpotlightCard
          enableTilt
          spotlightColor="rgba(236, 72, 153, 0.18)"
          className="md:col-span-3 lg:col-span-7 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] font-mono text-fuchsia-700 dark:text-fuchsia-200">
              <FiUsers className="h-3 w-3" />
              {t.bento.card5Badge}
            </span>
            <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.bento.card5Title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-white/60 leading-relaxed">
              {t.bento.card5Desc}
            </p>
          </div>
          <div className="shrink-0 flex items-end gap-2.5 h-24 px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-slate-50 dark:bg-obsidian/70">
            {[38, 54, 68, 82, 100].map((h, i) => (
              <motion.div
                key={h}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.08 }}
                className="w-4 rounded-t-md bg-gradient-to-t from-violet-600 via-fuchsia-500 to-cyan-400"
              />
            ))}
          </div>
        </SpotlightCard>

        {/* Card 6: Interactive Email Copy CTA with Particle Burst */}
        <SpotlightCard
          spotlightColor="rgba(168, 85, 247, 0.25)"
          className="md:col-span-3 lg:col-span-5 p-6 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/15 via-fuchsia-600/10 to-cyan-500/15"
          />
          <div className="relative z-10 flex flex-col items-center">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.bento.card6Title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-white/65">
              {t.bento.card6Desc}
            </p>

            <div className="relative mt-5">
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
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="absolute h-2 w-2 rounded-full"
                    style={{ backgroundColor: dot.color }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group relative inline-flex items-center gap-2.5 rounded-full border border-slate-900 dark:border-white/20 bg-slate-950 dark:bg-obsidian/90 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                {copied ? (
                  <>
                    <FiCheck className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">{t.bento.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="h-4 w-4 text-violet-300" />
                    <span>{t.bento.copyEmail}</span>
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
