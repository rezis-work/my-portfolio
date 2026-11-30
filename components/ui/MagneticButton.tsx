"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/utils/cn";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className,
  innerClassName,
  variant = "primary",
  onClick,
  href,
  target,
  rel,
  type = "button",
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    x.set(dx);
    y.set(dy);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content =
    variant === "primary" ? (
      <span
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] transition-transform active:scale-95",
          className
        )}
      >
        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#A855F7_0%,#06B6D4_35%,#10B981_65%,#A855F7_100%)]" />
        <span
          className={cn(
            "relative inline-flex h-full w-full items-center justify-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-2xl transition-all duration-300 group-hover:bg-obsidian-100/90",
            innerClassName
          )}
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {children}
        </span>
      </span>
    ) : variant === "secondary" ? (
      <span
        className={cn(
          "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white/90 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.09] hover:text-white active:scale-95",
          className,
          innerClassName
        )}
      >
        {children}
      </span>
    ) : (
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm text-white/75 transition-colors hover:text-white",
          className,
          innerClassName
        )}
      >
        {children}
      </span>
    );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={target === "_blank" ? rel || "noopener noreferrer" : rel}
          aria-label={ariaLabel}
          className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-full"
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-full"
        >
          {content}
        </button>
      )}
    </motion.div>
  );
};
