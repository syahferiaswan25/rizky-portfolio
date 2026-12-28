"use client";

import React from "react";
import { EXPERIENCE_ITEMS } from "../data/profile";
import { CodeFlipPill, Reveal } from "./MotionPrimitives";

export function ExperienceTimelineSection() {
  return (
    <section
      id="experience"
      className="border-t border-studio-line/60 bg-studio-editor/45"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28 space-y-12">
        <Reveal>
          <div className="space-y-4 max-w-2xl">
            <CodeFlipPill
              variable="role.level"
              before="AndroidDev"
              after="SeniorAndroid"
            />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-studio-ink">
              8 years shipping production mobile apps
            </h2>
            <p className="text-sm sm:text-base text-studio-ink-muted leading-relaxed">
              Experience across enterprise consulting and high-growth product
              teams in Jakarta, owning architecture, performance optimization,
              and Play Store deployments.
            </p>
          </div>
        </Reveal>

        <div className="relative space-y-6">
          {/* Calm vertical timeline rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[17px] top-6 bottom-6 w-px bg-studio-line"
          />

          {EXPERIENCE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 100}>
              <article className="relative md:pl-12">
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`hidden md:block absolute left-[11px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                    item.isCurrent
                      ? "bg-studio-green-bright border-studio-green-bright"
                      : "bg-studio-editor border-studio-ink-subtle"
                  }`}
                />

                <div className="rounded-2xl border border-studio-line bg-studio-editor hover:border-studio-ink-subtle/60 p-6 sm:p-8 transition-colors space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-studio-ink">
                          {item.company}
                        </h3>
                        {item.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full bg-studio-green-deep text-studio-green-bright font-mono text-[11px] font-semibold">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-studio-ink-muted mt-1">
                        {item.role}
                        {item.client ? ` · ${item.client}` : ""} ·{" "}
                        {item.location}
                      </p>
                    </div>

                    <span className="font-mono text-xs text-studio-ink-subtle shrink-0 sm:pt-1">
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-studio-ink-muted leading-relaxed">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-studio-green-bright mt-0.5 shrink-0">
                          +
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-studio-line/70">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-studio-panel text-studio-ink-muted font-mono text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
