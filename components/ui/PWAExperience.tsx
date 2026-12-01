"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ReziLogo } from "./ReziLogo";
import { useLanguage } from "@/lib/i18n";
import { FiDownload, FiShare, FiX } from "react-icons/fi";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "rezi-pwa-dismissed-v1";

export const PWAExperience: React.FC = () => {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOSHint, setIsIOSHint] = useState(false);
  const [showStandaloneSplash, setShowStandaloneSplash] = useState(false);

  useEffect(() => {
    // 1. Register Service Worker for offline-ready PWA
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW errors in restricted environments
      });
    }

    // 2. Standalone PWA animated launch splash (fast 750ms signature animation)
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.location.search.includes("source=pwa");

    if (isStandalone) {
      setShowStandaloneSplash(true);
      const timer = setTimeout(() => setShowStandaloneSplash(false), 850);
      return () => clearTimeout(timer);
    }

    // 3. Respect prior dismissal
    try {
      if (window.localStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // ignore
    }

    // 4. Listen for native Chromium install prompt
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setTimeout(() => setShowBanner(true), 2200);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    // 5. iOS Safari subtle install hint on mobile
    const ua = window.navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS/.test(ua);
    let iosTimer: ReturnType<typeof setTimeout> | undefined;
    if (isIOS && isSafari && !isStandalone) {
      setIsIOSHint(true);
      iosTimer = setTimeout(() => setShowBanner(true), 3200);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      if (iosTimer) clearTimeout(iosTimer);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setShowBanner(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Animated PWA Standalone Boot Splash */}
      <AnimatePresence>
        {showStandaloneSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9000] flex flex-col items-center justify-center bg-[#05050A]"
          >
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="flex flex-col items-center gap-4"
            >
              <ReziLogo size={76} showWordmark={false} />
              <div className="h-1 w-28 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.75, ease: "easeInOut" }}
                  className="h-full w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-300"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Floating PWA Install Prompt */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed bottom-24 md:bottom-6 right-4 left-4 sm:left-auto sm:w-[350px] z-[5500] rounded-2xl border border-emerald-500/30 bg-white/95 dark:bg-obsidian-100/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.28)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            <div className="flex items-start gap-3">
              <ReziLogo size={40} showWordmark={false} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {t.pwa.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-white/65">
                  {isIOSHint ? t.pwa.iosHint : t.pwa.subtitle}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  {!isIOSHint && deferredPrompt ? (
                    <button
                      type="button"
                      onClick={handleInstall}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md hover:opacity-95 active:scale-95 transition-all"
                    >
                      <FiDownload className="h-3.5 w-3.5" />
                      {t.pwa.install}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
                      <FiShare className="h-3 w-3" />
                      {t.pwa.iosHint}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-white/55 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    {t.pwa.dismiss}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close install banner"
                className="rounded-full p-1 text-slate-400 hover:text-slate-700 dark:text-white/40 dark:hover:text-white transition-colors"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
