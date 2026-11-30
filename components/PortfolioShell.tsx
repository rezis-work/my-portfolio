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
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { navItems } from "@/data";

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
    <main className="relative bg-obsidian text-white flex flex-col items-center overflow-x-clip">
      {/* Subtle film noise grain overlay */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-[50] opacity-[0.025]"
      />

      {/* Scroll laser beam & cursor spotlight aura */}
      <ScrollProgress />

      {/* Persistent floating dock */}
      <FloatingNav
        navItems={navItems}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Raycast-style ⌘K Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />

      {/* Full-width Hero */}
      <Hero onOpenCommand={() => setCommandOpen(true)} />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl px-5 sm:px-10">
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
