"use client";
import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [cursor, setCursor] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* Top neon scroll beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[6000] bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 shadow-[0_0_16px_rgba(139,92,246,0.9)]"
      />

      {/* Ambient desktop cursor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden md:block transition-opacity duration-500"
        style={{
          opacity: cursor.visible ? 1 : 0,
          background: `radial-gradient(600px circle at ${cursor.x}px ${cursor.y}px, rgba(139, 92, 246, 0.075), transparent 55%)`,
        }}
      />
    </>
  );
};
