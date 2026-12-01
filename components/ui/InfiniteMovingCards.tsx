"use client";

import { cn } from "@/utils/cn";
import React, { useEffect, useState } from "react";
import { TestimonialItem } from "@/data";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}: {
  items: TestimonialItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;
    if (scrollerRef.current.dataset.cloned === "true") {
      setStart(true);
      return;
    }

    const scrollerContent = Array.from(scrollerRef.current.children);
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      scrollerRef.current?.appendChild(duplicatedItem);
    });
    scrollerRef.current.dataset.cloned = "true";

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );
    const duration =
      speed === "fast" ? "25s" : speed === "normal" ? "45s" : "65s";
    containerRef.current.style.setProperty("--animation-duration", duration);

    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-full max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-5 sm:gap-6 py-4 w-max flex-nowrap will-change-transform",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            className="w-[82vw] sm:w-[440px] md:w-[500px] relative rounded-3xl surface-card flex-shrink-0 p-6 sm:p-8 transition-colors duration-300 hover:border-emerald-500/40"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"
            />
            <blockquote className="flex h-full flex-col justify-between gap-5">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-emerald-500/30 select-none block -mb-3"
                >
                  &ldquo;
                </span>
                <p className="relative z-10 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-white/85 font-normal">
                  {item.quote}
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-3.5 pt-4 border-t border-slate-200 dark:border-white/[0.07]">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-emerald-500/30 bg-emerald-500/15 p-0.5">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-display font-semibold text-slate-900 dark:text-white truncate">
                    {item.name}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-white/55 truncate">
                    {item.title}
                  </p>
                </div>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
