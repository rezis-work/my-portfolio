"use client";
import React, { useEffect, useState } from "react";
import Approach from "@/components/Approach";
import Clients from "@/components/Clients";
import EnterpriseWork from "@/components/EnterpriseWork";
import Footer from "@/components/Footer";
import GlobalImpactMap from "@/components/GlobalImpactMap";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProjects from "@/components/RecentProjects";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { PWAExperience } from "@/components/ui/PWAExperience";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const PortfolioShell: React.FC = () => {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-x-clip pb-20 md:pb-0 transition-colors duration-300">
      {/* Lightweight GPU-accelerated scroll beam */}
      <ScrollProgress />

      {/* Responsive Desktop Floating Dock & Mobile Top Bar */}
      <FloatingNav onOpenCommand={() => setCommandOpen(true)} />

      {/* Native-App Feeling Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* PWA Service Worker, Standalone Splash & Install Banner */}
      <PWAExperience />

      {/* Raycast-style ⌘K Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />

      {/* Full-width Hero */}
      <Hero onOpenCommand={() => setCommandOpen(true)} />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        <Grid />
        <EnterpriseWork />
        <RecentProjects />
        <GlobalImpactMap />
        <Approach />
        <Clients />
        <Footer />
      </div>
    </main>
  );
};
