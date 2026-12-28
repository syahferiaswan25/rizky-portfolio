"use client";

import React, { useState } from "react";
import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from "../data/profile";
import { CodeFlipPill, Reveal } from "./MotionPrimitives";

export function SkillsCertsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleGroups =
    selectedCategory === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-t border-studio-line/60 bg-studio-editor/45"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28 space-y-12">
        <Reveal>
          <div className="space-y-4 max-w-2xl">
            <CodeFlipPill
              variable="credentials"
              before="Syncing"
              after="Verified(4)"
            />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-studio-ink">
              Technical stack, certifications &amp; education
            </h2>
          </div>
        </Reveal>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`min-h-[38px] px-4 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-studio-green text-[#0c1a10] border-studio-green font-semibold"
                : "bg-studio-editor text-studio-ink-muted border-studio-line hover:text-white"
            }`}
          >
            All
          </button>
          {SKILL_GROUPS.map((group) => {
            const active = selectedCategory === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(group.id)}
                className={`min-h-[38px] px-4 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                  active
                    ? "bg-studio-green text-[#0c1a10] border-studio-green font-semibold"
                    : "bg-studio-editor text-studio-ink-muted border-studio-line hover:text-white"
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 60}>
              <div className="h-full rounded-2xl border border-studio-line bg-studio-editor p-5 space-y-3.5">
                <h3 className="font-display text-sm font-bold text-studio-ink">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-studio-panel text-studio-ink-muted font-mono text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-studio-line bg-studio-editor p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-studio-ink">
                  Certifications · Dicoding Indonesia
                </h3>
                <span className="font-mono text-xs text-studio-green-bright">
                  {CERTIFICATIONS.length} verified
                </span>
              </div>

              <ul className="divide-y divide-studio-line/70">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <div>
                      <div className="text-sm font-semibold text-studio-ink">
                        {cert.title}
                      </div>
                      <div className="text-xs text-studio-ink-subtle">
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-studio-ink-subtle shrink-0">
                      {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-studio-line bg-studio-editor p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <span className="font-mono text-xs text-studio-blue-soft">
                  Education
                </span>
                <h3 className="font-display text-lg font-bold text-studio-ink">
                  {EDUCATION.institution}
                </h3>
                <p className="text-sm text-studio-ink-muted">
                  {EDUCATION.degree}
                </p>
                <p className="font-mono text-xs text-studio-ink-subtle">
                  {EDUCATION.location} · {EDUCATION.period}
                </p>
              </div>

              <div className="pt-4 border-t border-studio-line/70 flex items-center justify-between font-mono text-xs">
                <span className="text-studio-ink-subtle">GPA</span>
                <span className="px-2.5 py-1 rounded bg-studio-green-deep text-studio-green-bright font-semibold">
                  {EDUCATION.gpa}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
