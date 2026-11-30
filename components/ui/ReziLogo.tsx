"use client";
import React, { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface ReziLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export const ReziLogo: React.FC<ReziLogoProps> = ({
  size = 32,
  showWordmark = true,
  className,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={cn("group inline-flex items-center gap-2.5 select-none", className)}
    >
      <span
        className="relative inline-flex items-center justify-center rounded-xl transition-shadow duration-300 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.55)]"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="overflow-visible"
        >
          <defs>
            <linearGradient
              id={`bg-${uid}`}
              x1="4"
              y1="4"
              x2="60"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#161933" />
              <stop offset="55%" stopColor="#090A16" />
              <stop offset="100%" stopColor="#05060D" />
            </linearGradient>
            <linearGradient
              id={`ring-${uid}`}
              x1="2"
              y1="2"
              x2="62"
              y2="62"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient
              id={`main-${uid}`}
              x1="16"
              y1="14"
              x2="48"
              y2="50"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E9D5FF" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient
              id={`leg-${uid}`}
              x1="30"
              y1="32"
              x2="50"
              y2="50"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#bg-${uid})`} />
          <rect
            x="2.75"
            y="2.75"
            width="58.5"
            height="58.5"
            rx="15.25"
            stroke={`url(#ring-${uid})`}
            strokeWidth="2.2"
          />

          <path
            d="M19 48V17H34.5C41.4 17 46 21.1 46 27.2C46 32.2 42.9 35.8 37.8 36.9L31.2 38.2H26.2V48H19ZM26.2 31.8H33.8C36.9 31.8 38.8 30 38.8 27.3C38.8 24.6 36.9 22.9 33.8 22.9H26.2V31.8Z"
            fill={`url(#main-${uid})`}
          />

          <path
            d="M32.4 35.5L40.4 35.5L48.5 48H40.1L32.4 35.5Z"
            fill={`url(#leg-${uid})`}
          />

          <circle
            cx="47.5"
            cy="17.5"
            r="2.8"
            fill="#10B981"
            className="animate-pulse"
          />
        </svg>
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-[0.18em] text-slate-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:via-cyan-600 group-hover:to-emerald-600 dark:group-hover:from-violet-200 dark:group-hover:via-cyan-200 dark:group-hover:to-emerald-200 transition-all">
            REZI
          </span>
          <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-slate-500 dark:text-white/45 uppercase">
            .DEV
          </span>
        </span>
      )}
    </motion.span>
  );
};
