"use client";
import React, { useState } from "react";
import { CONTACT_EMAIL, socialMedia } from "@/data";
import { useLanguage } from "@/lib/i18n";
import { MagneticButton } from "./ui/MagneticButton";
import { ReziLogo } from "./ui/ReziLogo";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail } from "react-icons/fi";

const Footer = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative w-full pt-20 sm:pt-24 pb-10 sm:pb-12 scroll-mt-20 overflow-hidden"
    >
      <div
        className="relative z-10 rounded-3xl sm:rounded-[2rem] surface-card px-5 py-12 sm:px-12 sm:py-20 text-center overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 60% at 50% 100%, rgba(16, 185, 129, 0.16), transparent 70%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-backdrop [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] sm:text-xs text-emerald-700 dark:text-emerald-200 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            {t.footer.availability}
          </span>

          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl max-w-3xl leading-[1.08] text-slate-900 dark:text-white">
            {t.footer.headingStart}{" "}
            <span className="gradient-text">{t.footer.headingHighlight}</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm sm:text-base text-slate-600 dark:text-white/65 leading-relaxed">
            {t.footer.subtitle}
          </p>

          <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <MagneticButton href={`mailto:${CONTACT_EMAIL}`} variant="primary">
              <FiMail className="h-4 w-4 text-emerald-300" />
              <span>{t.footer.ctaEmail}</span>
              <FiArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton onClick={handleCopy} variant="secondary">
              {copied ? (
                <>
                  <FiCheck className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                  <span className="text-emerald-600 dark:text-emerald-300">
                    {t.footer.copiedPrefix} {CONTACT_EMAIL}
                  </span>
                </>
              ) : (
                <>
                  <FiCopy className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  <span className="font-mono text-xs sm:text-sm">
                    {CONTACT_EMAIL}
                  </span>
                </>
              )}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom colophon & social dock */}
      <div className="relative z-10 mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-200 dark:border-white/[0.08] pt-8">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <a href="#" aria-label="Back to top">
            <ReziLogo size={36} showWordmark={false} />
          </a>
          <div>
            <p className="text-sm text-slate-800 dark:text-white/80 font-medium">
              &copy; {new Date().getFullYear()} Rezi Karanadze. {t.footer.rights}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-white/45">
              {t.footer.crafted}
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
              className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-900 dark:bg-white/[0.05] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/50"
            >
              <img
                src={profile.img}
                alt={profile.name}
                width={20}
                height={20}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
