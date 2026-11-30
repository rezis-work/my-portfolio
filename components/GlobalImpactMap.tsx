"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mapProjectNodes, MapProjectNode, ORIGIN_HUB } from "@/data";
import {
  GEORGIA_PATH,
  MAP_HEIGHT,
  MAP_WIDTH,
  projectCoords,
  WORLD_LAND_PATH,
} from "@/data/worldMapPaths";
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
    // Local origin pulse loop for Tbilisi
    return `M ${from.x} ${from.y} Q ${from.x} ${from.y - 26} ${to.x + 0.1} ${to.y}`;
  }
  const midX = (from.x + to.x) / 2;
  const lift = Math.min(Math.max(dist * 0.28, 38), 145);
  const midY = Math.min(from.y, to.y) - lift;
  return `M ${from.x} ${from.y} Q ${midX} ${Math.max(12, midY)} ${to.x} ${to.y}`;
}

const GlobalImpactMap: React.FC = () => {
  const [filter, setFilter] = useState<FilterKind>("All");
  const [selectedId, setSelectedId] = useState<string>(mapProjectNodes[0].id);
  const [autoTour, setAutoTour] = useState<boolean>(true);

  const origin = useMemo(
    () => projectCoords(ORIGIN_HUB.lat, ORIGIN_HUB.lon),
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

  // Auto-tour radar cycling through visible project pins
  useEffect(() => {
    if (!autoTour || visibleNodes.length <= 1) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = visibleNodes.findIndex((n) => n.id === prev);
        const nextIdx = (idx + 1) % visibleNodes.length;
        return visibleNodes[nextIdx].id;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [autoTour, visibleNodes]);

  const handleSelectNode = (id: string) => {
    setSelectedId(id);
    setAutoTour(false);
  };

  return (
    <section id="map" className="relative py-24 scroll-mt-24">
      {/* Section Header */}
      <div className="mb-12 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/90 mb-3"
        >
          <FiRadio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
          04 / Global Engineering Footprint
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading"
        >
          Built in Georgia,{" "}
          <span className="gradient-text">Shipped Worldwide</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60"
        >
          Interactive mission-control map tracing every enterprise brand and
          personal product launched from{" "}
          <span className="text-emerald-300 font-medium">Tbilisi, Georgia</span>{" "}
          across North America, Europe, and APAC. Click any glowing node to
          inspect.
        </motion.p>

        {/* Controls: Layer Filter + Auto-Tour Toggle */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-obsidian-100/85 p-1.5 backdrop-blur-xl">
            {(
              [
                { id: "All", label: `All Nodes (${mapProjectNodes.length})` },
                { id: "Enterprise", label: "Enterprise (4)" },
                { id: "Personal", label: "Personal (5)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="map-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500/40 via-cyan-500/35 to-emerald-500/35 border border-white/15"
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
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-mono text-white/80 backdrop-blur-xl transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white"
          >
            {autoTour ? (
              <>
                <FiPause className="h-3.5 w-3.5 text-emerald-400" />
                <span>Auto-Tour: ON</span>
              </>
            ) : (
              <>
                <FiPlay className="h-3.5 w-3.5 text-violet-300" />
                <span>Auto-Tour: PAUSED</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Holographic Map + Live Showcase Card Shell */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] glass-panel shadow-[0_30px_100px_rgba(0,0,0,0.75)]"
      >
        {/* Dynamic Ambient Glow synced to active project color */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[680px] rounded-full opacity-20 blur-[120px] transition-colors duration-700"
          style={{ backgroundColor: activeNode.accentHex }}
        />

        {/* Top Telemetry Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 sm:px-7 py-3.5 bg-obsidian/55 backdrop-blur-md">
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs text-white/75">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-emerald-300 font-semibold">ORIGIN: TBILISI, GE</span>
            <span className="hidden sm:inline text-white/35">·</span>
            <span className="hidden sm:inline text-white/50">
              {ORIGIN_HUB.coordsLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-white/70">
            <FiGlobe className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-white/50">ACTIVE SIGNAL:</span>
            <span
              className="font-semibold transition-colors duration-300"
              style={{ color: activeNode.accentHex }}
            >
              {activeNode.title.toUpperCase()} · {activeNode.location}
            </span>
          </div>
        </div>

        {/* Map Canvas + Docked Active Showcase Panel */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Interactive World SVG Map */}
          <div className="lg:col-span-8 relative overflow-hidden bg-obsidian/70 p-3 sm:p-5 flex items-center justify-center min-h-[300px] sm:min-h-[440px]">
            {/* Subtle lat/lon radar grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-white/[0.025] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
            />

            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="relative z-10 w-full h-auto max-h-[470px] select-none overflow-visible"
              role="img"
              aria-label="Interactive global engineering impact map showing projects shipped from Tbilisi, Georgia"
            >
              <defs>
                {/* Dotted matrix texture inside continents */}
                <pattern
                  id="continent-dots"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.05" fill="rgba(167, 139, 250, 0.24)" />
                </pattern>

                <filter id="neon-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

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
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
                    <stop offset="50%" stopColor={node.accentHex} stopOpacity="1" />
                    <stop offset="100%" stopColor={node.accentHex} stopOpacity="0.95" />
                  </linearGradient>
                ))}
              </defs>

              {/* Subtle latitude / longitude reference curves */}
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

              {/* World Landmass Base + Holographic Dot Matrix Fill */}
              <path
                d={WORLD_LAND_PATH}
                fill="rgba(17, 20, 38, 0.85)"
                stroke="rgba(139, 92, 246, 0.22)"
                strokeWidth="0.7"
              />
              <path d={WORLD_LAND_PATH} fill="url(#continent-dots)" />

              {/* Illuminated Georgia Homeland */}
              {GEORGIA_PATH && (
                <path
                  d={GEORGIA_PATH}
                  fill="rgba(16, 185, 129, 0.55)"
                  stroke="#34D399"
                  strokeWidth="1.2"
                  filter="url(#neon-glow)"
                />
              )}

              {/* Pulsing Origin Radar Waves around Tbilisi */}
              <circle
                cx={origin.x}
                cy={origin.y}
                r={58}
                fill="url(#origin-radar)"
              />
              <circle
                cx={origin.x}
                cy={origin.y}
                r={14}
                fill="none"
                stroke="#10B981"
                strokeWidth="1"
                strokeOpacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="8;68"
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

              {/* Luminous Signal Arcs from Tbilisi -> Every Project Node */}
              {visibleNodes.map((node) => {
                const target = projectCoords(node.lat, node.lon);
                const d = buildArcPath(origin, target);
                const isActive = node.id === activeNode.id;

                return (
                  <g key={`arc-${node.id}`}>
                    {/* Soft glow under-beam */}
                    <path
                      d={d}
                      fill="none"
                      stroke={node.accentHex}
                      strokeWidth={isActive ? 4.5 : 1.5}
                      strokeOpacity={isActive ? 0.28 : 0.08}
                      filter={isActive ? "url(#neon-glow)" : undefined}
                      className="transition-all duration-500"
                    />
                    {/* Crisp main arc */}
                    <path
                      d={d}
                      fill="none"
                      stroke={`url(#arc-grad-${node.id})`}
                      strokeWidth={isActive ? 2.1 : 0.95}
                      strokeOpacity={isActive ? 0.95 : 0.28}
                      strokeDasharray={isActive ? undefined : "4 5"}
                      className="transition-all duration-500"
                    />
                    {/* Animated flying energy packets along the active arc */}
                    {isActive && (
                      <>
                        <circle
                          r="4"
                          fill="#FFFFFF"
                          filter="url(#neon-glow)"
                        >
                          <animateMotion
                            dur="2.2s"
                            repeatCount="indefinite"
                            path={d}
                          />
                        </circle>
                        <circle
                          r="2.8"
                          fill={node.accentHex}
                          filter="url(#neon-glow)"
                        >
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

              {/* Tbilisi Origin Core Dot */}
              <g>
                <circle
                  cx={origin.x}
                  cy={origin.y}
                  r={4.5}
                  fill="#10B981"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#neon-glow)"
                />
              </g>

              {/* Interactive Project Nodes */}
              {visibleNodes.map((node) => {
                const pos = projectCoords(node.lat, node.lon);
                const isActive = node.id === activeNode.id;

                return (
                  <g
                    key={`pin-${node.id}`}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => handleSelectNode(node.id)}
                    onMouseEnter={() => {
                      setSelectedId(node.id);
                      setAutoTour(false);
                    }}
                    className="cursor-pointer group"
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
                    {/* Invisible enlarged hit area for effortless clicking */}
                    <circle r={18} fill="transparent" />

                    {/* Expanding pulse ring */}
                    <circle
                      r={isActive ? 14 : 9}
                      fill={node.accentHex}
                      fillOpacity={isActive ? 0.25 : 0.12}
                    >
                      <animate
                        attributeName="r"
                        values={isActive ? "9;24" : "6;14"}
                        dur={isActive ? "1.8s" : "2.8s"}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="fill-opacity"
                        values={isActive ? "0.45;0" : "0.22;0"}
                        dur={isActive ? "1.8s" : "2.8s"}
                        repeatCount="indefinite"
                      />
                    </circle>

                    {/* Outer specular ring */}
                    <circle
                      r={isActive ? 9 : 6}
                      fill="#080914"
                      stroke={node.accentHex}
                      strokeWidth={isActive ? 2.4 : 1.5}
                      filter={isActive ? "url(#neon-glow)" : undefined}
                    />

                    {/* Inner glowing core */}
                    <circle
                      r={isActive ? 4.2 : 2.8}
                      fill={isActive ? "#FFFFFF" : node.accentHex}
                    />

                    {/* Label pill on active node */}
                    {isActive && (
                      <g
                        transform={`translate(${
                          pos.x > 760 ? -128 : 14
                        }, ${pos.y < 85 ? 16 : -26})`}
                      >
                        <rect
                          width="116"
                          height="24"
                          rx="12"
                          fill="rgba(8, 9, 20, 0.92)"
                          stroke={node.accentHex}
                          strokeWidth="1.2"
                        />
                        <text
                          x="58"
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

            {/* Bottom-left live coordinate HUD */}
            <div className="pointer-events-none absolute bottom-3 left-4 hidden sm:flex items-center gap-3 rounded-full border border-white/10 bg-obsidian/80 px-3.5 py-1.5 font-mono text-[10px] text-white/55 backdrop-blur-md">
              <span className="text-cyan-300">
                X:{activeCoords.x} · Y:{activeCoords.y}
              </span>
              <span>|</span>
              <span>{activeNode.coordsLabel}</span>
            </div>
          </div>

          {/* Right Docked Live Project Showcase Card */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-obsidian-100/90 p-5 sm:p-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Route Telemetry Strip */}
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider font-semibold"
                      style={{
                        borderColor: `${activeNode.accentHex}55`,
                        backgroundColor: `${activeNode.accentHex}18`,
                        color: activeNode.accentHex,
                      }}
                    >
                      {activeNode.kind}
                    </span>
                    <span className="font-mono text-[10px] text-white/50 flex items-center gap-1">
                      <FiMapPin
                        className="h-3 w-3"
                        style={{ color: activeNode.accentHex }}
                      />
                      {activeNode.location}
                    </span>
                  </div>

                  {/* Crisp Project Preview */}
                  <a
                    href={activeNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-obsidian aspect-[16/9] shadow-lg"
                  >
                    <img
                      src={activeNode.image}
                      alt={activeNode.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/80">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/80 px-2.5 py-0.5 border border-white/10 backdrop-blur-md">
                        <span>Tbilisi</span>
                        <FiArrowRight
                          className="h-2.5 w-2.5"
                          style={{ color: activeNode.accentHex }}
                        />
                        <span>{activeNode.location.split(",")[0]}</span>
                      </span>
                    </div>
                  </a>

                  {/* Title & Role */}
                  <div className="mt-4">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {activeNode.title}
                    </h3>
                    <p
                      className="mt-0.5 font-mono text-xs"
                      style={{ color: activeNode.accentHex }}
                    >
                      {activeNode.role} · {activeNode.regionTag}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/70">
                      {activeNode.summary}
                    </p>
                  </div>

                  {/* Tech Stack */}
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

                {/* Live CTA */}
                <div className="mt-6 pt-4 border-t border-white/[0.08]">
                  <a
                    href={activeNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] active:scale-95"
                    style={{
                      backgroundColor: activeNode.accentHex,
                      boxShadow: `0 0 26px ${activeNode.accentHex}55`,
                    }}
                  >
                    <span>Explore {activeNode.title}</span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Interactive Project Selector Dock */}
        <div className="relative z-10 border-t border-white/[0.08] bg-obsidian/65 px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {visibleNodes.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={`chip-${node.id}`}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white border-white/25 bg-white/[0.09] shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                      : "text-white/60 border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full transition-transform"
                    style={{
                      backgroundColor: node.accentHex,
                      boxShadow: isActive ? `0 0 10px ${node.accentHex}` : undefined,
                      transform: isActive ? "scale(1.25)" : "scale(1)",
                    }}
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
      </motion.div>
    </section>
  );
};

export default GlobalImpactMap;
