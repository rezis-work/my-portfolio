"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mapProjectNodes, MapProjectNode, ORIGIN_HUB } from "@/data";
import {
  GEORGIA_PATH,
  MAP_HEIGHT,
  MAP_WIDTH,
  projectCoords,
  WORLD_LAND_PATH,
} from "@/data/worldMapPaths";
import { useLanguage } from "@/lib/i18n";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGlobe,
  FiMapPin,
  FiPause,
  FiPlay,
  FiRadio,
} from "react-icons/fi";

type FilterKind = "All" | "Enterprise" | "Personal";

function buildArcPath(
  from: { x: number; y: number },
  to: { x: number; y: number }
): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 4) {
    return `M ${from.x} ${from.y} Q ${from.x} ${from.y - 26} ${to.x + 0.1} ${to.y}`;
  }
  const midX = (from.x + to.x) / 2;
  const lift = Math.min(Math.max(dist * 0.28, 38), 145);
  const midY = Math.min(from.y, to.y) - lift;
  return `M ${from.x} ${from.y} Q ${midX} ${Math.max(12, midY)} ${to.x} ${to.y}`;
}

const GlobalImpactMap: React.FC = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [filter, setFilter] = useState<FilterKind>("All");
  const [selectedId, setSelectedId] = useState<string>(mapProjectNodes[0].id);
  const [autoTour, setAutoTour] = useState<boolean>(true);

  const origin = useMemo(
    () => projectCoords(ORIGIN_HUB.lat, ORIGIN_HUB.lon),
    []
  );

  const enterpriseCount = useMemo(
    () => mapProjectNodes.filter((n) => n.kind === "Enterprise").length,
    []
  );
  const personalCount = useMemo(
    () => mapProjectNodes.filter((n) => n.kind === "Personal").length,
    []
  );

  const visibleNodes = useMemo(() => {
    if (filter === "All") return mapProjectNodes;
    return mapProjectNodes.filter((n) => n.kind === filter);
  }, [filter]);

  const activeNode: MapProjectNode = useMemo(() => {
    return (
      visibleNodes.find((n) => n.id === selectedId) ||
      visibleNodes[0] ||
      mapProjectNodes[0]
    );
  }, [visibleNodes, selectedId]);

  const activeCoords = useMemo(
    () => projectCoords(activeNode.lat, activeNode.lon),
    [activeNode]
  );

  // Only animate auto-tour when section is visible in viewport (saves main-thread work during scroll!)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!autoTour || !isInView || visibleNodes.length <= 1) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = visibleNodes.findIndex((n) => n.id === prev);
        const nextIdx = (idx + 1) % visibleNodes.length;
        return visibleNodes[nextIdx].id;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [autoTour, isInView, visibleNodes]);

  const handleSelectNode = (id: string) => {
    setSelectedId(id);
    setAutoTour(false);
  };

  const localizedSummary = t.map.summaries[activeNode.id];

  return (
    <section
      ref={sectionRef}
      id="map"
      className="relative py-20 sm:py-24 scroll-mt-24"
    >
      <div className="mb-10 sm:mb-12 text-center">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-300/90 mb-3">
          <FiRadio className="h-3.5 w-3.5 animate-pulse text-emerald-500 dark:text-emerald-400" />
          {t.map.eyebrow}
        </span>
        <h2 className="heading">
          {t.map.headingStart}{" "}
          <span className="gradient-text">{t.map.headingHighlight}</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-white/60">
          {t.map.subtitleBefore}{" "}
          <span className="text-emerald-600 dark:text-emerald-300 font-medium">
            {t.map.subtitleCity}
          </span>{" "}
          {t.map.subtitleAfter}
        </p>

        {/* Controls: Layer Filter + Auto-Tour Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <div className="relative z-0 isolate inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-obsidian-100/90 p-1 shadow-sm">
            {(
              [
                { id: "All", label: `${t.map.allNodes} (${mapProjectNodes.length})` },
                { id: "Enterprise", label: `${t.map.enterprise} (${enterpriseCount})` },
                { id: "Personal", label: `${t.map.personal} (${personalCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-3 sm:px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="map-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/12 bg-white dark:bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-slate-700 dark:text-white/80 hover:border-cyan-500/50 transition-colors shadow-sm dark:shadow-none"
          >
            {autoTour ? (
              <>
                <FiPause className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                <span>{t.map.autoTourOn}</span>
              </>
            ) : (
              <>
                <FiPlay className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
                <span>{t.map.autoTourPaused}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Holographic Map + Live Showcase Card Shell */}
      <div className="relative overflow-hidden rounded-3xl sm:rounded-[2rem] border border-slate-200 dark:border-white/[0.1] bg-[#080914] text-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.75)]">
        {/* Top Telemetry Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 sm:px-7 py-3 bg-[#060710]">
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-white/80">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-emerald-300 font-semibold">
              {t.map.originLabel}
            </span>
            <span className="hidden sm:inline text-white/35">·</span>
            <span className="hidden sm:inline text-white/50">
              {ORIGIN_HUB.coordsLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-white/75">
            <FiGlobe className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span className="hidden sm:inline text-white/50">
              {t.map.activeSignal}
            </span>
            <span
              className="font-semibold truncate max-w-[200px] sm:max-w-none"
              style={{ color: activeNode.accentHex }}
            >
              {activeNode.title.toUpperCase()} · {activeNode.location}
            </span>
          </div>
        </div>

        {/* Map Canvas + Docked Active Showcase Panel */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Interactive World SVG Map (CPU-light, zero feGaussianBlur!) */}
          <div
            className="lg:col-span-8 relative overflow-hidden p-2.5 sm:p-5 flex items-center justify-center min-h-[250px] sm:min-h-[420px]"
            style={{
              background: `radial-gradient(ellipse 65% 55% at 50% 45%, ${activeNode.accentHex}16, #070812 72%)`,
            }}
          >
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="relative z-10 w-full h-auto max-h-[460px] select-none overflow-visible"
              role="img"
              aria-label="Interactive global engineering impact map showing projects shipped from Tbilisi, Georgia"
            >
              <defs>
                <pattern
                  id="continent-dots"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.05" fill="rgba(167, 139, 250, 0.25)" />
                </pattern>

                <radialGradient id="origin-radar" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#06B6D4" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                </radialGradient>

                {visibleNodes.map((node) => (
                  <linearGradient
                    key={`grad-${node.id}`}
                    id={`arc-grad-${node.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.95" />
                    <stop offset="55%" stopColor={node.accentHex} stopOpacity="1" />
                    <stop offset="100%" stopColor={node.accentHex} stopOpacity="1" />
                  </linearGradient>
                ))}
              </defs>

              {[120, 240, 360].map((y) => (
                <line
                  key={`lat-${y}`}
                  x1={0}
                  y1={y}
                  x2={MAP_WIDTH}
                  y2={y}
                  stroke="rgba(255,255,255,0.035)"
                  strokeDasharray="3 6"
                />
              ))}

              {/* Continents + Holographic Dot Matrix */}
              <path
                d={WORLD_LAND_PATH}
                fill="rgba(18, 21, 40, 0.9)"
                stroke="rgba(16, 185, 129, 0.24)"
                strokeWidth="0.7"
              />
              <path d={WORLD_LAND_PATH} fill="url(#continent-dots)" />

              {/* Illuminated Georgia Homeland */}
              {GEORGIA_PATH && (
                <path
                  d={GEORGIA_PATH}
                  fill="rgba(16, 185, 129, 0.65)"
                  stroke="#34D399"
                  strokeWidth="1.2"
                />
              )}

              {/* Origin Halo */}
              <circle cx={origin.x} cy={origin.y} r={54} fill="url(#origin-radar)" />
              {isInView && (
                <circle
                  cx={origin.x}
                  cy={origin.y}
                  r={14}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="1.1"
                  strokeOpacity="0.55"
                >
                  <animate
                    attributeName="r"
                    values="8;64"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.7;0"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Signal Arcs */}
              {visibleNodes.map((node) => {
                const target = projectCoords(node.lat, node.lon);
                const d = buildArcPath(origin, target);
                const isActive = node.id === activeNode.id;

                return (
                  <g key={`arc-${node.id}`}>
                    {isActive && (
                      <path
                        d={d}
                        fill="none"
                        stroke={node.accentHex}
                        strokeWidth={7}
                        strokeOpacity={0.18}
                        strokeLinecap="round"
                      />
                    )}
                    <path
                      d={d}
                      fill="none"
                      stroke={`url(#arc-grad-${node.id})`}
                      strokeWidth={isActive ? 2.2 : 0.95}
                      strokeOpacity={isActive ? 0.98 : 0.26}
                      strokeDasharray={isActive ? undefined : "4 5"}
                    />
                    {isActive && isInView && (
                      <>
                        <circle r="4.2" fill="#FFFFFF">
                          <animateMotion
                            dur="2.2s"
                            repeatCount="indefinite"
                            path={d}
                          />
                        </circle>
                        <circle r="3" fill={node.accentHex}>
                          <animateMotion
                            dur="2.2s"
                            begin="1.1s"
                            repeatCount="indefinite"
                            path={d}
                          />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Origin Core Dot */}
              <circle
                cx={origin.x}
                cy={origin.y}
                r={4.5}
                fill="#10B981"
                stroke="#FFFFFF"
                strokeWidth="1.4"
              />

              {/* Interactive Project Pins */}
              {visibleNodes.map((node) => {
                const pos = projectCoords(node.lat, node.lon);
                const isActive = node.id === activeNode.id;

                return (
                  <g
                    key={`pin-${node.id}`}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => handleSelectNode(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.title} in ${node.location}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectNode(node.id);
                      }
                    }}
                  >
                    <circle r={20} fill="transparent" />

                    {isActive && isInView && (
                      <circle
                        r={12}
                        fill={node.accentHex}
                        fillOpacity={0.28}
                      >
                        <animate
                          attributeName="r"
                          values="9;24"
                          dur="1.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="fill-opacity"
                          values="0.45;0"
                          dur="1.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}

                    <circle
                      r={isActive ? 9 : 6}
                      fill="#080914"
                      stroke={node.accentHex}
                      strokeWidth={isActive ? 2.4 : 1.5}
                    />
                    <circle
                      r={isActive ? 4.2 : 2.8}
                      fill={isActive ? "#FFFFFF" : node.accentHex}
                    />

                    {isActive && (
                      <g
                        transform={`translate(${
                          pos.x > 760 ? -128 : 14
                        }, ${pos.y < 85 ? 16 : -26})`}
                      >
                        <rect
                          width="118"
                          height="24"
                          rx="12"
                          fill="rgba(8, 9, 20, 0.94)"
                          stroke={node.accentHex}
                          strokeWidth="1.2"
                        />
                        <text
                          x="59"
                          y="15.5"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="10.5"
                          fontWeight="700"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          {node.title}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="pointer-events-none absolute bottom-3 left-4 hidden sm:flex items-center gap-3 rounded-full border border-white/10 bg-[#080914]/90 px-3.5 py-1.5 font-mono text-[10px] text-white/55">
              <span className="text-cyan-300">
                X:{activeCoords.x} · Y:{activeCoords.y}
              </span>
              <span>|</span>
              <span>{activeNode.coordsLabel}</span>
            </div>
          </div>

          {/* Right Docked Live Project Showcase Card */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#0B0D18] p-4 sm:p-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider font-semibold"
                      style={{
                        borderColor: `${activeNode.accentHex}55`,
                        backgroundColor: `${activeNode.accentHex}18`,
                        color: activeNode.accentHex,
                      }}
                    >
                      {activeNode.kind === "Enterprise"
                        ? t.map.kindEnterprise
                        : t.map.kindPersonal}
                    </span>
                    <span className="font-mono text-[10px] text-white/55 flex items-center gap-1">
                      <FiMapPin
                        className="h-3 w-3"
                        style={{ color: activeNode.accentHex }}
                      />
                      {activeNode.location}
                    </span>
                  </div>

                  <a
                    href={activeNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-obsidian aspect-[16/9]"
                  >
                    <img
                      src={activeNode.image}
                      alt={activeNode.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 flex items-center text-[10px] font-mono text-white/85">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/85 px-2.5 py-0.5 border border-white/10">
                        <span>Tbilisi</span>
                        <FiArrowRight
                          className="h-2.5 w-2.5"
                          style={{ color: activeNode.accentHex }}
                        />
                        <span>{activeNode.location.split(",")[0]}</span>
                      </span>
                    </div>
                  </a>

                  <div className="mt-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {activeNode.title}
                    </h3>
                    <p
                      className="mt-0.5 font-mono text-xs"
                      style={{ color: activeNode.accentHex }}
                    >
                      {localizedSummary?.role || activeNode.role} ·{" "}
                      {activeNode.regionTag}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/70">
                      {localizedSummary?.summary || activeNode.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeNode.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.08]">
                  <a
                    href={activeNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] active:scale-95"
                    style={{ backgroundColor: activeNode.accentHex }}
                  >
                    <span>
                      {t.map.explore} {activeNode.title}
                    </span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Interactive Project Selector Strip (horizontally swipeable on mobile!) */}
        <div className="relative z-10 border-t border-white/[0.08] bg-[#060710] px-3 sm:px-6 py-3.5 overflow-x-auto no-scrollbar">
          <div className="flex sm:flex-wrap items-center sm:justify-center gap-2 w-max sm:w-full">
            {visibleNodes.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={`chip-${node.id}`}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-white border-white/30 bg-white/[0.1]"
                      : "text-white/60 border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: node.accentHex }}
                  />
                  <span>{node.title}</span>
                  <span className="hidden md:inline font-mono text-[10px] text-white/40">
                    {node.kind === "Enterprise" ? "ENT" : "APP"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalImpactMap;
