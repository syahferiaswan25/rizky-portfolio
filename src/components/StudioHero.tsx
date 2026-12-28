"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROFILE } from "../data/profile";
import { AswanMark } from "./AswanLogo";
import {
  AndroidIcon,
  CheckIcon,
  DevicePhoneIcon,
  DownloadIcon,
  FolderIcon,
  GitBranchIcon,
  PlayIcon,
  TerminalIcon,
} from "./Icons";
import { CodeFlipPill } from "./MotionPrimitives";

const STUDIO_MODULES = [
  {
    id: "app",
    name: "app",
    file: "MainActivity.kt",
    detail: "Entry module · Navigation, DI bootstrap (Koin / Hilt) & Firebase setup",
  },
  {
    id: "features",
    name: "features",
    file: "EnterpriseFeatureViewModel.kt",
    detail: "Modular MVVM & BLoC UI layers built for AXA (LP, SL, HOS) & Moladin",
  },
  {
    id: "domain",
    name: "domain",
    file: "SyncWorkforceUseCase.kt",
    detail: "Clean Architecture use cases & SOLID business rules decoupled from Android SDK",
  },
  {
    id: "data",
    name: "data",
    file: "OfflineFirstRepository.kt",
    detail: "Retrofit / Dio REST clients paired with Room & Hive local persistence",
  },
  {
    id: "gradle",
    name: "Gradle Scripts",
    file: "build.gradle.kts",
    detail: "Signed release bundles & Google Play Store deployment pipelines",
  },
] as const;

const MARQUEE_ITEMS = [
  "Kotlin",
  "Android Studio",
  "Clean Architecture",
  "MVVM",
  "Coroutines",
  "Flutter",
  "Dart",
  "BLoC",
  "Koin",
  "Dagger Hilt",
  "Retrofit",
  "Dio",
  "Room",
  "Hive",
  "Firebase",
  "Google Play Store",
];

interface StudioHeroProps {
  onOpenContact: () => void;
  onOpenSearch: () => void;
}

export function StudioHero({ onOpenContact, onOpenSearch }: StudioHeroProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>("app");
  const [buildState, setBuildState] = useState<"idle" | "building" | "running">(
    "running"
  );
  const [runCount, setRunCount] = useState(1);
  const timerRef = useRef<number | null>(null);

  const selectedModule =
    STUDIO_MODULES.find((m) => m.id === selectedModuleId) ?? STUDIO_MODULES[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerGradleRun = () => {
    if (buildState === "building") return;
    setBuildState("building");
    setRunCount((c) => c + 1);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setBuildState("running");
    }, 1450);
  };

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle single ambient Android-emerald glow behind hero stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] w-[460px] h-[460px] rounded-full bg-studio-green/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <CodeFlipPill
              variable="build.status"
              before="Compiling"
              after="Production"
              triggerImmediately
            />

            <div className="space-y-3">
              <p className="font-mono text-xs text-studio-ink-subtle">
                {PROFILE.fullName} · {PROFILE.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-studio-ink">
                Senior Android Developer shipping{" "}
                <span className="text-studio-green-bright">Kotlin</span> &amp;{" "}
                <span className="text-studio-blue-soft">Flutter</span> apps.
              </h1>
              <p className="text-sm sm:text-base text-studio-ink-muted leading-relaxed">
                8 years engineering scalable native Android and cross-platform
                mobile products with Clean Architecture, MVVM, Coroutines, Room,
                and end-to-end Google Play Store releases.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenContact}
                className="min-h-[46px] px-5 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <PlayIcon className="w-3.5 h-3.5" />
                <span>Start Discussion</span>
              </button>

              <Link
                href="/cv"
                className="min-h-[46px] px-5 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line text-studio-ink text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <DownloadIcon className="w-4 h-4 text-studio-ink-muted" />
                <span>Printable CV</span>
              </Link>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-studio-ink-subtle">
              <span>{PROFILE.availability}</span>
              <button
                type="button"
                onClick={onOpenSearch}
                className="text-studio-blue-soft hover:underline cursor-pointer"
              >
                Search Everywhere (⌘K)
              </button>
            </div>
          </div>

          {/* Right Interactive Android Studio New UI Window (modeled on user's screenshot) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-studio-line bg-studio-editor shadow-2xl shadow-black/50 overflow-hidden">
              {/* Top Android Studio New UI Toolbar */}
              <div className="px-3.5 py-2.5 bg-studio-elevated border-b border-studio-line flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-studio-green-deep/80 text-studio-green-bright inline-flex items-center justify-center">
                    <AswanMark className="w-4 h-3" />
                  </span>
                  <span className="font-mono text-xs text-studio-ink truncate">
                    aswanstudio
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-studio-ink-muted">
                    <GitBranchIcon className="w-3 h-3 text-studio-ink-subtle" />
                    <span>dev/feat/career</span>
                  </span>
                </div>

                {/* Device + Run Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-studio-editor border border-studio-line font-mono text-[11px] text-studio-ink-muted">
                    <DevicePhoneIcon className="w-3 h-3 text-studio-green-bright" />
                    <span>Android 16</span>
                  </span>

                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-studio-editor border border-studio-line font-mono text-[11px] text-studio-ink-muted">
                    <AndroidIcon className="w-3 h-3 text-studio-green-bright" />
                    <span>app</span>
                  </span>

                  <button
                    type="button"
                    onClick={triggerGradleRun}
                    disabled={buildState === "building"}
                    title="Run Gradle build animation"
                    className="h-7 px-2.5 rounded bg-studio-green/20 hover:bg-studio-green/35 border border-studio-green/50 text-studio-green-bright font-mono text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <PlayIcon className="w-3 h-3" />
                    <span>{buildState === "building" ? "Building..." : "Run"}</span>
                  </button>
                </div>
              </div>

              {/* Studio Body: Compact Project Tree + Main Interactive Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[290px]">
                {/* Left Project Pane */}
                <div className="sm:col-span-4 bg-studio-panel/60 border-b sm:border-b-0 sm:border-r border-studio-line p-3 font-mono text-xs">
                  <div className="text-[11px] text-studio-ink-subtle pb-2 px-2 flex items-center justify-between">
                    <span>Android</span>
                    <span>modules</span>
                  </div>
                  <div className="space-y-0.5">
                    {STUDIO_MODULES.map((mod) => {
                      const active = mod.id === selectedModule.id;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setSelectedModuleId(mod.id)}
                          className={`w-full px-2.5 py-2 rounded-md flex items-center gap-2 text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-studio-blue/25 text-white"
                              : "text-studio-ink-muted hover:bg-studio-elevated hover:text-white"
                          }`}
                        >
                          <FolderIcon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active
                                ? "text-studio-blue-soft"
                                : "text-studio-ink-subtle"
                            }`}
                          />
                          <span className="truncate">{mod.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Center Editor / Live Build Stage */}
                <div className="sm:col-span-8 p-5 flex flex-col justify-between bg-studio-editor">
                  {buildState === "building" ? (
                    <div
                      key={`build-${runCount}`}
                      className="my-auto space-y-4 animate-screen-swap"
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-studio-green-bright">
                          Gradle Build Running...
                        </span>
                        <span className="text-studio-ink-subtle">
                          :app:assembleRelease
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-studio-elevated overflow-hidden">
                        <div className="h-full w-full bg-studio-green-bright animate-gradle-progress" />
                      </div>
                      <div className="font-mono text-[11px] text-studio-ink-muted space-y-1">
                        <div>&gt; Task :domain:compileKotlin</div>
                        <div>&gt; Task :data:kspReleaseKotlin (Room)</div>
                        <div>&gt; Task :app:installDebug on Android 16</div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={`${selectedModule.id}-${runCount}`}
                      className="space-y-4 animate-screen-swap"
                    >
                      {/* Active Module Kotlin Preview */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-studio-line">
                        <span className="font-mono text-xs text-studio-ink">
                          {selectedModule.file}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-studio-green-deep/80 text-studio-green-bright font-mono text-[10px]">
                          <CheckIcon className="w-3 h-3" />
                          <span>Running on Android 16</span>
                        </span>
                      </div>

                      <div className="font-mono text-xs leading-relaxed space-y-1.5">
                        <div>
                          <span className="text-studio-kotlin-orange">
                            class{" "}
                          </span>
                          <span className="text-studio-kotlin-gold">
                            SeniorAndroidEngineer
                          </span>
                          <span className="text-studio-ink-muted">() &#123;</span>
                        </div>
                        <div className="pl-4">
                          <span className="text-studio-kotlin-orange">val </span>
                          <span className="text-studio-kotlin-purple">
                            experience
                          </span>
                          <span className="text-studio-ink-muted"> = </span>
                          <span className="text-studio-green-bright">
                            &quot;8 years · Jakarta&quot;
                          </span>
                        </div>
                        <div className="pl-4">
                          <span className="text-studio-kotlin-orange">val </span>
                          <span className="text-studio-kotlin-purple">
                            current
                          </span>
                          <span className="text-studio-ink-muted"> = </span>
                          <span className="text-studio-green-bright">
                            &quot;PT NTT Indonesia Tech (AXA)&quot;
                          </span>
                        </div>
                        <div className="pl-4">
                          <span className="text-studio-kotlin-orange">val </span>
                          <span className="text-studio-kotlin-purple">
                            module
                          </span>
                          <span className="text-studio-ink-muted"> = </span>
                          <span className="text-studio-blue-soft">
                            &quot;:{selectedModule.name}&quot;
                          </span>
                        </div>
                        <div className="text-studio-ink-muted">&#125;</div>
                      </div>

                      <p className="text-xs text-studio-ink-muted leading-relaxed pt-1">
                        {selectedModule.detail}
                      </p>

                      {/* Iconic Android Studio Shortcuts Strip (from user screenshot) */}
                      <div className="pt-3 border-t border-studio-line/70 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-studio-green/90">
                        <button
                          type="button"
                          onClick={onOpenSearch}
                          className="hover:text-studio-green-bright transition-colors cursor-pointer"
                        >
                          Search Everywhere{" "}
                          <span className="text-studio-ink-subtle">⌘K</span>
                        </button>
                        <button
                          type="button"
                          onClick={triggerGradleRun}
                          className="hover:text-studio-green-bright transition-colors cursor-pointer"
                        >
                          Re-run Build{" "}
                          <span className="text-studio-ink-subtle">▶</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Android Studio Terminal Strip (modeled directly on user screenshot) */}
              <div className="bg-[#18191c] border-t border-studio-line px-4 py-3 font-mono text-[11px] space-y-1">
                <div className="flex items-center justify-between text-studio-ink-subtle pb-1">
                  <span className="inline-flex items-center gap-1.5 text-studio-ink-muted">
                    <TerminalIcon className="w-3.5 h-3.5" />
                    <span>Terminal · Local</span>
                  </span>
                  <span className="text-studio-green-bright">
                    {buildState === "building"
                      ? "EXECUTING"
                      : "BUILD SUCCESSFUL"}
                  </span>
                </div>
                <div className="text-studio-ink-muted truncate">
                  * [new branch] dev/feat/career -&gt; main
                </div>
                <div className="flex items-center gap-1.5 text-studio-ink">
                  <span className="text-studio-ink-subtle">
                    rizky@android-studio career %
                  </span>
                  <span className="text-studio-green-bright">
                    ./gradlew shipProduction
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-3.5 bg-studio-ink-muted animate-cursor"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Tech Marquee Strip */}
      <div
        aria-label="Mobile technology stack"
        className="border-y border-studio-line/70 bg-studio-editor/70 py-3.5 overflow-hidden"
      >
        <div className="flex w-max animate-stack-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-6 pr-6 font-mono text-xs text-studio-ink-muted"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-6 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-studio-green/60" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
