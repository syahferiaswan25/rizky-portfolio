"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { APP_PROJECTS, EXPERIENCE_ITEMS } from "../data/profile";
import {
  AndroidIcon,
  DownloadIcon,
  FolderIcon,
  PlayIcon,
  SearchIcon,
} from "./Icons";

interface SearchResultItem {
  id: string;
  category: "Sections" | "Apps" | "Experience" | "Actions";
  title: string;
  subtitle: string;
  action: () => void;
}

interface SearchEverywhereModalProps {
  onClose: () => void;
  onOpenContact: () => void;
}

export function SearchEverywhereModal({
  onClose,
  onOpenContact,
}: SearchEverywhereModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const jumpTo = (sectionId: string) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const items: SearchResultItem[] = useMemo(
    () => [
      {
        id: "sec-arch",
        category: "Sections",
        title: "Clean Architecture Flow",
        subtitle: "#architecture · Presentation -> Domain -> Data -> Release",
        action: () => jumpTo("architecture"),
      },
      {
        id: "sec-exp",
        category: "Sections",
        title: "Experience Timeline",
        subtitle: "#experience · 8 years across NTT (AXA), Moladin, Jojonomic",
        action: () => jumpTo("experience"),
      },
      {
        id: "sec-apps",
        category: "Sections",
        title: "Shipped Apps Showcase",
        subtitle: "#apps · Android 16 emulator preview",
        action: () => jumpTo("apps"),
      },
      {
        id: "sec-skills",
        category: "Sections",
        title: "Skills, Certifications & Education",
        subtitle: "#skills · Kotlin, Flutter, 4 Dicoding certs, Al-Azhar",
        action: () => jumpTo("skills"),
      },
      ...APP_PROJECTS.map((app) => ({
        id: `app-${app.id}`,
        category: "Apps" as const,
        title: app.name,
        subtitle: `${app.platform} · ${app.company}`,
        action: () => jumpTo("apps"),
      })),
      ...EXPERIENCE_ITEMS.map((exp) => ({
        id: `exp-${exp.id}`,
        category: "Experience" as const,
        title: exp.company,
        subtitle: `${exp.role} · ${exp.period}`,
        action: () => jumpTo("experience"),
      })),
      {
        id: "act-contact",
        category: "Actions",
        title: "Start Discussion / Hire Me",
        subtitle: "Open collaboration dialog",
        action: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: "act-cv",
        category: "Actions",
        title: "Open Printable CV (.pdf)",
        subtitle: "View ATS-friendly printable resume",
        action: () => {
          onClose();
          router.push("/cv");
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onClose, onOpenContact, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, onClose, selectedIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Everywhere"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-studio-line bg-studio-editor text-studio-ink shadow-2xl overflow-hidden animate-modal-in"
      >
        {/* Android Studio Search Everywhere Tabs Header */}
        <div className="px-4 py-2 bg-studio-elevated border-b border-studio-line flex items-center justify-between font-mono text-[11px] text-studio-ink-muted">
          <span className="text-white font-semibold">Search Everywhere</span>
          <span className="text-studio-ink-subtle">⇧⇧ · ⌘K</span>
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-b border-studio-line flex items-center gap-3">
          <SearchIcon className="w-4 h-4 text-studio-blue-soft shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search apps, experience, Kotlin, Flutter, CV..."
            aria-label="Search portfolio"
            className="w-full bg-transparent font-mono text-sm text-white placeholder:text-studio-ink-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-0.5 rounded bg-studio-panel border border-studio-line font-mono text-[11px] text-studio-ink-muted hover:text-white cursor-pointer"
          >
            esc
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center space-y-2">
              <p className="font-mono text-xs text-studio-ink-muted">
                Nothing found for &quot;{query}&quot;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="px-3 py-1.5 rounded-lg bg-studio-panel border border-studio-line font-mono text-xs text-studio-green-bright hover:text-white cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.action}
                  className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-studio-blue/25 text-white"
                      : "text-studio-ink-muted hover:bg-studio-panel"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.category === "Apps" ? (
                      <AndroidIcon className="w-4 h-4 text-studio-green-bright shrink-0" />
                    ) : item.id === "act-cv" ? (
                      <DownloadIcon className="w-4 h-4 text-studio-blue-soft shrink-0" />
                    ) : item.category === "Actions" ? (
                      <PlayIcon className="w-3.5 h-3.5 text-studio-green-bright shrink-0" />
                    ) : (
                      <FolderIcon className="w-4 h-4 text-studio-ink-subtle shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">
                        {item.title}
                      </div>
                      <div className="font-mono text-[11px] text-studio-ink-subtle truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-studio-ink-subtle shrink-0">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-studio-bg border-t border-studio-line font-mono text-[11px] text-studio-ink-subtle flex items-center justify-between">
          <span>↑↓ navigate · ↵ open · esc close</span>
          <span>Android Studio · rizky_aswan</span>
        </div>
      </div>
    </div>
  );
}
