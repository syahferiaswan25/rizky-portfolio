"use client";

import React, { useMemo, useState } from "react";
import { APP_PROJECTS, AppProject, ProjectCategory } from "../data/profile";
import {
  AndroidIcon,
  ArrowUpRightIcon,
  CheckIcon,
  PlayIcon,
} from "./Icons";
import { CodeFlipPill, Reveal } from "./MotionPrimitives";

type FilterTab = "all" | ProjectCategory;

export function AppsShowcaseSection() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [selectedId, setSelectedId] = useState<string>(APP_PROJECTS[0].id);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return APP_PROJECTS;
    return APP_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const mobileCount = APP_PROJECTS.filter((p) => p.category === "mobile").length;
  const webGameCount = APP_PROJECTS.filter(
    (p) => p.category === "web-game"
  ).length;

  const activeApp: AppProject | undefined =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0];

  const handleFilterChange = (next: FilterTab) => {
    setFilter(next);
    const nextList =
      next === "all"
        ? APP_PROJECTS
        : APP_PROJECTS.filter((p) => p.category === next);
    if (nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="apps" className="border-t border-studio-line/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28 space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <CodeFlipPill
                variable="portfolio.builds"
                before="Internal"
                after="Apps & Games"
              />
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-studio-ink">
                Mobile apps &amp; interactive web games
              </h2>
              <p className="text-sm sm:text-base text-studio-ink-muted leading-relaxed">
                Select or hover any project to inspect its architecture and
                details inside the live device preview.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by type"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: "all", label: `All (${APP_PROJECTS.length})` },
                  { id: "mobile", label: `Mobile Apps (${mobileCount})` },
                  { id: "web-game", label: `Web Games (${webGameCount})` },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`min-h-[38px] px-4 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-studio-green text-[#0c1a10] border-studio-green font-semibold"
                        : "bg-studio-editor text-studio-ink-muted border-studio-line hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-studio-line bg-studio-editor p-8 sm:p-10 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-panel border border-studio-line font-mono text-xs text-studio-blue-soft">
              <PlayIcon className="w-3 h-3" />
              <span>Web Games Showcase · Coming Soon</span>
            </div>
            <h3 className="font-display text-xl font-bold text-studio-ink">
              Playable web games will appear here
            </h3>
            <p className="text-sm text-studio-ink-muted max-w-lg mx-auto leading-relaxed">
              This showcase is ready for HTML5, Canvas, or Next.js web games.
              Add your first entry with{" "}
              <code className="font-mono text-xs text-studio-green-bright">
                category: &quot;web-game&quot;
              </code>{" "}
              and a{" "}
              <code className="font-mono text-xs text-studio-green-bright">
                liveUrl
              </code>{" "}
              in{" "}
              <code className="font-mono text-xs text-studio-ink">
                src/data/profile.ts
              </code>
              .
            </p>
            <div>
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="min-h-[40px] px-5 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line font-mono text-xs text-studio-ink transition-colors cursor-pointer"
              >
                Show Mobile Apps
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive Project List */}
            <div className="lg:col-span-7 space-y-3">
              {filteredProjects.map((app, idx) => {
                const isSelected = app.id === activeApp?.id;
                return (
                  <Reveal key={app.id} delayMs={idx * 70}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedId(app.id)}
                      onFocus={() => setSelectedId(app.id)}
                      onClick={() => setSelectedId(app.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-studio-panel border-studio-green/70 translate-x-1"
                          : "bg-studio-editor border-studio-line hover:border-studio-ink-subtle/60"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs text-studio-green-bright">
                          {app.platform}
                        </span>
                        <span className="font-mono text-xs text-studio-ink-subtle">
                          {app.period}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-studio-ink">
                        {app.name}
                      </h3>
                      <p className="text-xs text-studio-ink-subtle mt-0.5">
                        {app.company}
                      </p>
                      <p className="text-sm text-studio-ink-muted leading-relaxed mt-2.5">
                        {app.overview}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {app.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded bg-studio-bg border border-studio-line font-mono text-[11px] text-studio-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Right: Sticky Adaptive Preview (Android 16 Emulator or Web Game Viewport) */}
            {activeApp && (
              <div className="lg:col-span-5 lg:sticky lg:top-24 flex justify-center">
                <div
                  className={`w-full ${
                    activeApp.category === "web-game"
                      ? "max-w-[420px] rounded-2xl border border-studio-line bg-studio-bg p-2"
                      : "max-w-[340px] rounded-[34px] border-4 border-studio-line bg-studio-bg p-3"
                  } shadow-2xl shadow-black/60`}
                >
                  <div
                    className={`${
                      activeApp.category === "web-game"
                        ? "rounded-xl"
                        : "rounded-[24px]"
                    } bg-studio-editor border border-studio-line/70 overflow-hidden flex flex-col min-h-[470px]`}
                  >
                    {/* Top Frame Bar */}
                    {activeApp.category === "web-game" ? (
                      <div className="px-4 py-2.5 bg-studio-elevated border-b border-studio-line flex items-center justify-between font-mono text-[10px] text-studio-ink-subtle">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                        </div>
                        <span>Web Game Preview</span>
                      </div>
                    ) : (
                      <div className="px-5 pt-3 pb-2 flex items-center justify-between font-mono text-[10px] text-studio-ink-subtle">
                        <span>16:45</span>
                        <span
                          aria-hidden="true"
                          className="w-14 h-3.5 rounded-full bg-studio-bg"
                        />
                        <span>API 36</span>
                      </div>
                    )}

                    {/* Animated Screen Content */}
                    <div
                      key={activeApp.id}
                      className="p-5 flex-1 flex flex-col justify-between gap-5 animate-screen-swap"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="w-9 h-9 rounded-xl bg-studio-green-deep text-studio-green-bright inline-flex items-center justify-center">
                            {activeApp.category === "web-game" ? (
                              <PlayIcon className="w-4 h-4" />
                            ) : (
                              <AndroidIcon className="w-5 h-5" />
                            )}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-studio-panel border border-studio-line font-mono text-[10px] text-studio-green-bright">
                            {activeApp.status}
                          </span>
                        </div>

                        <div>
                          <div className="font-mono text-[11px] text-studio-blue-soft">
                            {activeApp.company}
                          </div>
                          <h3 className="font-display text-lg font-bold text-white mt-1 leading-snug">
                            {activeApp.name}
                          </h3>
                          <p className="text-xs text-studio-ink-muted leading-relaxed mt-2">
                            {activeApp.overview}
                          </p>
                        </div>

                        <div className="rounded-xl bg-studio-panel border border-studio-line p-3.5 space-y-2.5">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-studio-ink-subtle">
                            Architecture Highlights
                          </div>
                          <ul className="space-y-2 text-xs text-studio-ink-muted leading-relaxed">
                            {activeApp.architectureNotes.map((note, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckIcon className="w-3.5 h-3.5 text-studio-green-bright mt-0.5 shrink-0" />
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {(activeApp.liveUrl || activeApp.repoUrl) && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {activeApp.liveUrl && (
                              <a
                                href={activeApp.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[38px] px-4 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                              >
                                <PlayIcon className="w-3 h-3" />
                                <span>
                                  {activeApp.category === "web-game"
                                    ? "Play Game"
                                    : "Open App"}
                                </span>
                              </a>
                            )}
                            {activeApp.repoUrl && (
                              <a
                                href={activeApp.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[38px] px-3.5 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line text-studio-ink font-mono text-xs inline-flex items-center gap-1 transition-colors"
                              >
                                <span>Source</span>
                                <ArrowUpRightIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {activeApp.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-studio-bg text-studio-ink-muted font-mono text-[10px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {activeApp.category === "mobile" && (
                          <div className="flex justify-center pt-1">
                            <span
                              aria-hidden="true"
                              className="w-24 h-1 rounded-full bg-studio-ink-subtle/40"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
