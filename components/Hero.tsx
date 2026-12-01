"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroCanvas } from "./ui/HeroCanvas";
import { MagneticButton } from "./ui/MagneticButton";
import { TextScramble } from "./ui/TextScramble";
import { heroStats } from "@/data";
import { useLanguage } from "@/lib/i18n";
import { FiArrowDownRight, FiCommand, FiLayers } from "react-icons/fi";
import { SiRust, SiTypescript } from "react-icons/si";

const CountUp: React.FC<{ target: number; suffix: string }> = ({
  target,
  suffix,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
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
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] sm:min-h-[94vh] w-full flex flex-col justify-center items-center pt-24 sm:pt-28 pb-14 sm:pb-16 overflow-hidden">
      {/* Lightweight IntersectionObserver-paused particle canvas */}
      <HeroCanvas />

      {/* Lightweight CSS radial aura (zero filter:blur GPU repaint lag!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:opacity-100 opacity-75"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 10%, rgba(16, 185, 129, 0.22), transparent 65%), radial-gradient(ellipse 40% 35% at 85% 35%, rgba(20, 184, 166, 0.14), transparent 70%), radial-gradient(ellipse 40% 35% at 15% 75%, rgba(163, 230, 53, 0.09), transparent 70%)",
        }}
      />

      {/* Subtle perspective grid fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-backdrop [mask-image:radial-gradient(ellipse_68%_55%_at_50%_40%,black_25%,transparent_100%)]"
      />

      <div className="relative z-10 w-full max-w-5xl min-w-0 mx-auto px-4 flex flex-col items-center text-center">
        {/* Top status badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 max-w-full inline-flex items-center justify-center gap-2 rounded-full border border-slate-300/80 dark:border-white/15 bg-white/85 dark:bg-white/[0.04] px-3 sm:px-4 py-1.5 shadow-sm"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
          </span>
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.18em] text-slate-700 dark:text-white/85 truncate">
            {t.hero.badge}
          </span>
        </motion.div>

        {/* Main kinetic headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="w-full font-display font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-[4.65rem] leading-[1.08] text-slate-900 dark:text-white max-w-4xl break-words"
        >
          {t.hero.titleStart}{" "}
          <span className="relative inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-teal-600 to-lime-600 dark:from-emerald-300 dark:via-teal-200 dark:to-lime-200">
              {t.hero.titleHighlight}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.4 }}
              className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-300 opacity-85"
            />
          </span>{" "}
          {t.hero.titleEnd}
        </motion.h1>

        {/* Kinetic scrambling specialty ticker */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-5 w-full sm:w-auto max-w-full min-w-0 flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/25 bg-white/90 dark:bg-obsidian-100/85 px-3.5 sm:px-4 py-2 shadow-sm overflow-hidden"
        >
          <SiTypescript className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
          <SiRust className="h-4 w-4 text-orange-600 dark:text-orange-400 shrink-0" />
          <span className="h-3.5 w-px bg-slate-300 dark:bg-white/15 shrink-0" />
          <TextScramble
            words={t.hero.scramble}
            className="min-w-0 text-[11px] sm:text-sm text-emerald-700 dark:text-emerald-200 tracking-wide truncate"
          />
        </motion.div>

        {/* Concise impactful bio */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-600 dark:text-white/70"
        >
          {t.hero.bioBeforeName}{" "}
          <span className="text-slate-950 dark:text-white font-semibold">
            Rezi Karanadze
          </span>{" "}
          {t.hero.bioAfterName}{" "}
          <span className="text-slate-950 dark:text-white font-medium">
            {t.hero.bioYears}
          </span>{" "}
          {t.hero.bioMiddle}{" "}
          <span className="text-sky-600 dark:text-sky-300 font-semibold">
            TypeScript
          </span>
          ,{" "}
          <span className="text-orange-600 dark:text-orange-300 font-semibold">
            Rust
          </span>
          , {t.hero.bioAfterStack}
        </motion.p>

        {/* Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <MagneticButton href="#enterprise" variant="primary">
            <FiLayers className="h-4 w-4 text-emerald-300" />
            <span>{t.hero.ctaPrimary}</span>
            <FiArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton onClick={onOpenCommand} variant="secondary">
            <FiCommand className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
            <span>{t.hero.ctaCommand}</span>
            <kbd className="hidden sm:inline ml-1 rounded bg-slate-200 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-slate-700 dark:text-white/70">
              ⌘K
            </kbd>
          </MagneticButton>
        </motion.div>

        {/* Trusted Enterprise Brands Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="mt-12 w-full max-w-3xl"
        >
          <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-white/40 mb-3.5">
            {t.hero.trustedBy}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {[
              { name: "HEADSPACE", dot: "#F47D31", href: "#enterprise" },
              { name: "PHILIPS", dot: "#00A8E8", href: "#enterprise" },
              { name: "TORY BURCH", dot: "#D4AF37", href: "#enterprise" },
              { name: "MYFREECARVALUE", dot: "#14B8A6", href: "#enterprise" },
              { name: "SCAFFOLD AI", dot: "#F43F5E", href: "#enterprise" },
              { name: "TIMEWARP", dot: "#FACC15", href: "#enterprise" },
            ].map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                className="group flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/[0.08] bg-white/90 dark:bg-white/[0.03] px-4 py-2 transition-all duration-200 hover:border-emerald-500/50 dark:hover:border-emerald-400/30 hover:-translate-y-0.5 shadow-sm dark:shadow-none"
              >
                <span
                  className="h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{
                    backgroundColor: brand.dot,
                    boxShadow: `0 0 10px ${brand.dot}`,
                  }}
                />
                <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.2em] text-slate-800 dark:text-white/85 group-hover:text-slate-950 dark:group-hover:text-white">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Animated metrics grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl"
        >
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-2xl surface-card px-3.5 py-4 transition-colors hover:border-emerald-500/40"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-[10px] sm:text-xs font-mono text-slate-500 dark:text-white/55">
                {t.hero.stats[i]?.label || stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
