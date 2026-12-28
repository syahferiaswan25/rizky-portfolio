"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "../data/profile";
import {
  CloseIcon,
  GitBranchIcon,
  MenuIcon,
  PlayIcon,
  SearchIcon,
} from "./Icons";

const HEADER_LINKS = [
  { id: "architecture", label: "Architecture" },
  { id: "experience", label: "Experience" },
  { id: "apps", label: "Apps & Games" },
  { id: "skills", label: "Skills" },
] as const;

interface StudioNavbarProps {
  activeSection: string;
  scrollProgress: number;
  onOpenSearch: () => void;
  onOpenContact: () => void;
}

export function StudioNavbar({
  activeSection,
  scrollProgress,
  onOpenSearch,
  onOpenContact,
}: StudioNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto relative mx-auto transition-all duration-300 ease-out overflow-hidden ${
          scrolled
            ? "max-w-4xl rounded-full bg-studio-panel/92 backdrop-blur-md border border-studio-line shadow-xl shadow-black/35"
            : "max-w-6xl rounded-2xl bg-studio-editor/80 backdrop-blur-sm border border-studio-line/60"
        }`}
      >
        <div className="h-14 px-3.5 sm:px-5 flex items-center justify-between gap-3">
          {/* Project Identity (Android Studio New UI badge style) */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 min-w-0 group"
          >
            <span className="w-7 h-7 rounded-md bg-studio-blue/20 border border-studio-blue/40 text-studio-blue-soft font-mono text-xs font-bold inline-flex items-center justify-center shrink-0">
              RA
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold text-studio-ink truncate">
              rizky_aswan
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-studio-elevated border border-studio-line font-mono text-[11px] text-studio-ink-muted">
              <GitBranchIcon className="w-3 h-3 text-studio-green-bright" />
              <span>main</span>
            </span>
          </a>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {HEADER_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-studio-ink-muted hover:text-white hover:bg-studio-elevated/70"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-3.5 right-3.5 bottom-1 h-0.5 rounded-full bg-studio-green-bright transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Studio Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search Everywhere"
              title="Search Everywhere (Cmd/Ctrl + K)"
              className="h-9 px-2.5 sm:px-3 rounded-full bg-studio-elevated hover:bg-studio-line/70 border border-studio-line text-studio-ink-muted hover:text-white font-mono text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <SearchIcon className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden sm:inline text-[10px] text-studio-ink-subtle">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/cv"
              className="hidden sm:inline-flex h-9 px-3 rounded-full border border-studio-line bg-studio-editor hover:bg-studio-elevated text-studio-ink-muted hover:text-white font-mono text-xs items-center transition-colors"
            >
              CV
            </Link>

            <button
              type="button"
              onClick={onOpenContact}
              className="h-9 px-3.5 sm:px-4 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <PlayIcon className="w-3 h-3" />
              <span>Hire Me</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-studio-elevated border border-studio-line text-studio-ink inline-flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-4 h-4" />
              ) : (
                <MenuIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Live 2px Android-Green Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-studio-line/40 overflow-hidden"
        >
          <div
            className="h-full bg-studio-green-bright origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-studio-panel border border-studio-line p-3 shadow-2xl animate-modal-in">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {HEADER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium text-studio-ink hover:bg-studio-elevated transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-studio-ink-subtle">
                  #{link.id}
                </span>
              </a>
            ))}
            <Link
              href="/cv"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium text-studio-green-bright hover:bg-studio-elevated transition-colors"
            >
              <span>Printable CV (.pdf)</span>
              <span className="font-mono text-xs">/cv</span>
            </Link>
            <div className="px-4 pt-2 pb-1 text-[11px] font-mono text-studio-ink-subtle">
              {PROFILE.fullName} · {PROFILE.location}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
