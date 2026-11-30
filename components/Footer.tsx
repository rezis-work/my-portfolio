"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_EMAIL, socialMedia } from "@/data";
import { MagneticButton } from "./ui/MagneticButton";
import { ReziLogo } from "./ui/ReziLogo";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail } from "react-icons/fi";

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative w-full pt-24 pb-12 scroll-mt-20 overflow-hidden"
    >
      {/* Dramatic horizon aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 h-[340px] w-[760px] rounded-full bg-gradient-to-r from-violet-600/25 via-cyan-500/20 to-emerald-500/20 blur-[130px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 rounded-[2rem] border border-white/[0.1] glass-panel px-6 py-14 sm:px-12 sm:py-20 text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-white/[0.03] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1 font-mono text-xs text-emerald-200 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Select Projects &amp; Senior Roles
          </span>

          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl max-w-3xl leading-[1.06] text-white">
            Ready to Engineer Your{" "}
            <span className="gradient-text">Next Breakthrough?</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
            Whether you&apos;re scaling a high-traffic enterprise web platform,
            architecting a Rust/TypeScript backend, or launching a bold new product —
            let&apos;s talk.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={`mailto:${CONTACT_EMAIL}`} variant="primary">
              <FiMail className="h-4 w-4 text-cyan-300" />
              <span>Let&apos;s Get in Touch</span>
              <FiArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton onClick={handleCopy} variant="secondary">
              {copied ? (
                <>
                  <FiCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied {CONTACT_EMAIL}</span>
                </>
              ) : (
                <>
                  <FiCopy className="h-4 w-4 text-violet-300" />
                  <span className="font-mono text-xs sm:text-sm">
                    {CONTACT_EMAIL}
                  </span>
                </>
              )}
            </MagneticButton>
          </div>
        </div>
      </motion.div>

      {/* Bottom colophon & social dock */}
      <div className="relative z-10 mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/[0.08] pt-8">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <a href="#" aria-label="Back to top">
            <ReziLogo size={36} showWordmark={false} />
          </a>
          <div>
            <p className="text-sm text-white/75 font-medium">
              &copy; {new Date().getFullYear()} Rezi Karanadze. All rights reserved.
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-white/40">
              Crafted with Next.js · TypeScript · Framer Motion · Press ⌘K anywhere
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socialMedia.map((profile) => (
            <a
              key={profile.id}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={profile.name}
              title={profile.name}
              className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/15 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]"
            >
              <img
                src={profile.img}
                alt={profile.name}
                width={20}
                height={20}
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
