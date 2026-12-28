"use client";

import React, { useEffect, useRef, useState } from "react";
import { AppsShowcaseSection } from "./AppsShowcaseSection";
import { ArchitectureDiagramSection } from "./ArchitectureDiagramSection";
import {
  ContactFooterSection,
  StudioContactModal,
} from "./ContactFooterSection";
import { ExperienceTimelineSection } from "./ExperienceTimelineSection";
import { SplashIntro } from "./MotionPrimitives";
import { SearchEverywhereModal } from "./SearchEverywhereModal";
import { SkillsCertsSection } from "./SkillsCertsSection";
import { StudioHero } from "./StudioHero";
import { StudioNavbar } from "./StudioNavbar";

const TRACKED_SECTIONS = ["architecture", "experience", "apps", "skills", "contact"];

export function StudioPortfolio() {
  const [activeSection, setActiveSection] = useState<string>("architecture");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lastShiftRef = useRef<number>(0);

  // Cmd/Ctrl+K and authentic Android Studio Double-Shift (Shift+Shift) shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === "Shift" && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
        ) {
          return;
        }
        const now = Date.now();
        if (now - lastShiftRef.current < 320) {
          setSearchOpen(true);
          lastShiftRef.current = 0;
        } else {
          lastShiftRef.current = now;
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll progress & active nav section tracking
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        maxScroll > 0 ? Math.min(1, Math.max(0, top / maxScroll)) : 0
      );

      const probe = top + 200;
      let current = "";
      for (const id of TRACKED_SECTIONS) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-studio-bg text-studio-ink">
      <SplashIntro />
      <StudioNavbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <StudioHero
          onOpenContact={() => setContactOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <ArchitectureDiagramSection />
        <ExperienceTimelineSection />
        <AppsShowcaseSection />
        <SkillsCertsSection />
        <ContactFooterSection onOpenContact={() => setContactOpen(true)} />
      </main>

      {searchOpen && (
        <SearchEverywhereModal
          onClose={() => setSearchOpen(false)}
          onOpenContact={() => setContactOpen(true)}
        />
      )}

      <StudioContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
