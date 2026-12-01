"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/utils/cn";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  spotlightColor = "rgba(16, 185, 129, 0.17)",
  enableTilt = false,
  onClick,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4.5, -4.5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4.5, 4.5]), {
    stiffness: 260,
    damping: 26,
  });

  // Zero React state updates on pointer move -> silky 120fps scrolling & hover!
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(460px circle at ${x}px ${y}px, ${spotlightColor}, transparent 62%)`;
      spotRef.current.style.opacity = "1";
    }
    if (enableTilt && window.innerWidth >= 1024) {
      mouseX.set(x / rect.width);
      mouseY.set(y / rect.height);
    }
  };

  const handleMouseLeave = () => {
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
    if (enableTilt) {
      mouseX.set(0.5);
      mouseY.set(0.5);
    }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={cn(
        "relative overflow-hidden rounded-3xl surface-card transition-colors duration-300 hover:border-emerald-500/35 dark:hover:border-emerald-400/25",
        className
      )}
    >
      {/* Direct-DOM cursor spotlight (0 re-renders) */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 hidden md:block"
      />
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 dark:via-emerald-300/25 to-transparent opacity-70"
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
};
