"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/_";

export const TextScramble: React.FC<{
  words: string[];
  className?: string;
  intervalMs?: number;
}> = ({ words, className = "", intervalMs = 3200 }) => {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(words[0] || "");

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [words.length, intervalMs]);

  useEffect(() => {
    const target = words[index];
    let frame = 0;
    const totalFrames = Math.max(target.length * 2, 18);

    const anim = setInterval(() => {
      frame += 1;
      const resolved = Math.floor((frame / totalFrames) * target.length);
      let next = "";
      for (let i = 0; i < target.length; i++) {
        if (target[i] === " ") {
          next += " ";
        } else if (i < resolved) {
          next += target[i];
        } else {
          next += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(target);
        clearInterval(anim);
      }
    }, 24);

    return () => clearInterval(anim);
  }, [index, words]);

  return (
    <span className={`inline-flex items-center font-mono max-w-full overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0.65, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.25 }}
          className="truncate block max-w-full"
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
