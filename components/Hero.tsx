"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroCanvas } from "./ui/HeroCanvas";
import { MagneticButton } from "./ui/MagneticButton";
import { TextScramble } from "./ui/TextScramble";
import { heroStats } from "@/data";
import { FiArrowDownRight, FiCommand, FiLayers } from "react-icons/fi";
import { SiRust, SiTypescript } from "react-icons/si";

const SCRAMBLE_ROLES = [
  "TypeScript · Rust · Full-Stack Systems",
  "React · Next.js · SvelteKit · Vue · Angular",
  "Headspace · Philips · Tory Burch · MyFreeCarValue",
  "Forward Deployed & High-Scale Web Engineering",
];

const CountUp: React.FC<{ target: number; suffix: string }> = ({
  target,
  suffix,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 24;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
};

const Hero: React.FC<{ onOpenCommand?: () => void }> = ({ onOpenCommand }) => {
  return (
    <section className="relative min-h-[96vh] w-full flex flex-col justify-center items-center pt-28 pb-16 overflow-hidden">
      {/* Interactive particle constellation canvas */}
      <HeroCanvas />

      {/* Animated layered aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[780px] rounded-full bg-gradient-to-r from-violet-600/25 via-fuchsia-500/15 to-cyan-500/25 blur-[130px] animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-32 h-[360px] w-[420px] rounded-full bg-emerald-500/12 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -right-32 h-[360px] w-[420px] rounded-full bg-cyan-500/14 blur-[120px] animate-pulse-slow"
      />

      {/* Subtle perspective grid fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-white/[0.03] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,black_30%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 flex flex-col items-center text-center">
        {/* Top status badge */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.18)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/85">
            7+ Years · Senior Full-Stack Software Engineer
          </span>
        </motion.div>

        {/* Main kinetic headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-tight text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[1.03] text-white max-w-4xl"
        >
          Architecting{" "}
          <span className="relative inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 via-cyan-200 to-emerald-300">
              High-Scale Web
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 opacity-80"
            />
          </span>{" "}
          &amp; Resilient Systems
        </motion.h1>

        {/* Kinetic scrambling specialty ticker */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-6 flex items-center justify-center gap-2.5 rounded-2xl border border-violet-400/20 bg-obsidian-100/70 px-4 py-2 backdrop-blur-md"
        >
          <SiTypescript className="h-4 w-4 text-sky-400 shrink-0" />
          <SiRust className="h-4 w-4 text-orange-400 shrink-0" />
          <span className="h-3.5 w-px bg-white/15" />
          <TextScramble
            words={SCRAMBLE_ROLES}
            className="text-xs sm:text-sm text-violet-200 tracking-wide"
          />
        </motion.div>

        {/* Concise impactful bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-white/70"
        >
          Hi, I&apos;m <span className="text-white font-semibold">Rezi Karanadze</span> — a
          full-stack software engineer with{" "}
          <span className="text-white font-medium">7+ years of experience</span> across
          backend and frontend engineering in{" "}
          <span className="text-sky-300 font-medium">TypeScript</span>,{" "}
          <span className="text-orange-300 font-medium">Rust</span>, and every modern
          frontend framework. Shipping battle-tested platforms for global brands and
          ambitious products.
        </motion.p>

        {/* Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#enterprise" variant="primary">
            <FiLayers className="h-4 w-4 text-cyan-300" />
            <span>Explore Enterprise &amp; Projects</span>
            <FiArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton onClick={onOpenCommand} variant="secondary">
            <FiCommand className="h-4 w-4 text-violet-300" />
            <span>Command Palette</span>
            <kbd className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-white/70">
              ⌘K
            </kbd>
          </MagneticButton>
        </motion.div>

        {/* Trusted Enterprise Brands Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="mt-14 w-full max-w-3xl"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-white/40 mb-4">
            Engineered Production Web Experiences For
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {[
              {
                name: "HEADSPACE",
                dot: "#F47D31",
                href: "#enterprise",
              },
              {
                name: "PHILIPS",
                dot: "#00A8E8",
                href: "#enterprise",
              },
              {
                name: "TORY BURCH",
                dot: "#D4AF37",
                href: "#enterprise",
              },
              {
                name: "MYFREECARVALUE",
                dot: "#14B8A6",
                href: "#enterprise",
              },
            ].map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                className="group flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-5 py-2.5 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-0.5"
              >
                <span
                  className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                  style={{
                    backgroundColor: brand.dot,
                    boxShadow: `0 0 12px ${brand.dot}`,
                  }}
                />
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.22em] text-white/80 group-hover:text-white transition-colors">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Animated metrics grid */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.68 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.07] bg-obsidian-100/60 px-4 py-4 backdrop-blur-md transition-colors hover:border-violet-400/30"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/65">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-[11px] sm:text-xs font-mono text-white/50">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
