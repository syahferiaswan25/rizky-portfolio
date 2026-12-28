"use client";

import React, { useEffect, useRef, useState } from "react";
import { PlayIcon } from "./Icons";
import { CodeFlipPill, Reveal } from "./MotionPrimitives";

const LAYER_NODES = [
  {
    id: "presentation",
    step: "01",
    layer: "Presentation",
    title: "MVVM & BLoC UI",
    tags: ["Kotlin", "Flutter", "Coroutines"],
    accent: "text-studio-blue-soft border-studio-blue/40",
    delay: "0ms",
  },
  {
    id: "domain",
    step: "02",
    layer: "Domain",
    title: "Clean UseCases & SOLID",
    tags: ["Clean Architecture", "Koin", "Dagger Hilt"],
    accent: "text-studio-kotlin-purple border-studio-kotlin-purple/40",
    delay: "140ms",
  },
  {
    id: "data",
    step: "03",
    layer: "Data & Persistence",
    title: "Offline-First Sync",
    tags: ["Retrofit", "Dio", "Room", "Hive"],
    accent: "text-studio-kotlin-orange border-studio-kotlin-orange/40",
    delay: "280ms",
  },
  {
    id: "release",
    step: "04",
    layer: "Production",
    title: "Release & Monitoring",
    tags: ["Google Play Store", "Firebase"],
    accent: "text-studio-green-bright border-studio-green/50",
    delay: "420ms",
  },
] as const;

export function ArchitectureDiagramSection() {
  const [drawn, setDrawn] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleReplay = () => {
    setDrawn(false);
    setReplayKey((k) => k + 1);
    window.setTimeout(() => setDrawn(true), 60);
  };

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28"
    >
      <div className="space-y-12">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <CodeFlipPill
                variable="architecture"
                before="Monolith"
                after="CleanArch"
              />
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-studio-ink">
                How every mobile codebase is structured
              </h2>
              <p className="text-sm sm:text-base text-studio-ink-muted leading-relaxed">
                Clean boundaries between UI, business logic, and data sources
                keep Kotlin and Flutter apps dependable long after launch.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="self-start md:self-end min-h-[40px] px-4 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line font-mono text-xs text-studio-ink-muted hover:text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <PlayIcon className="w-3 h-3 text-studio-green-bright" />
              <span>Replay flow</span>
            </button>
          </div>
        </Reveal>

        {/* Animated SVG Connector Flow + Popping Layer Nodes */}
        <div
          key={replayKey}
          className={`rounded-2xl border border-studio-line bg-studio-editor p-6 sm:p-8 ${
            drawn ? "arch-drawn" : ""
          }`}
        >
          {/* Desktop Animated SVG Flow Connectors */}
          <div className="hidden lg:block mb-6" aria-hidden="true">
            <svg
              viewBox="0 0 1000 56"
              fill="none"
              className="w-full h-12 overflow-visible"
            >
              <path
                d="M 120 28 L 365 28"
                stroke="#56A8F5"
                strokeWidth="2"
                strokeLinecap="round"
                className="arch-path"
              />
              <path
                d="M 380 28 L 620 28"
                stroke="#C77DBB"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ transitionDelay: "220ms" }}
                className="arch-path"
              />
              <path
                d="M 635 28 L 880 28"
                stroke="#3DDC84"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ transitionDelay: "440ms" }}
                className="arch-path"
              />
              <circle cx="120" cy="28" r="5" fill="#56A8F5" />
              <circle cx="372" cy="28" r="5" fill="#C77DBB" />
              <circle cx="628" cy="28" r="5" fill="#CF8E6D" />
              <circle cx="880" cy="28" r="5" fill="#3DDC84" />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LAYER_NODES.map((node) => (
              <div
                key={node.id}
                style={{ transitionDelay: node.delay }}
                className={`arch-node rounded-xl bg-studio-panel border p-5 flex flex-col justify-between gap-4 ${node.accent}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="uppercase tracking-wider">{node.layer}</span>
                    <span className="text-studio-ink-subtle">{node.step}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-studio-ink">
                    {node.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-studio-line/70">
                  {node.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-studio-editor text-studio-ink-muted font-mono text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
