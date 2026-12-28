"use client";

import React, { useEffect, useRef, useState } from "react";

interface CodeFlipPillProps {
  variable: string;
  before: string;
  after: string;
  triggerImmediately?: boolean;
}

/**
 * Scroll-triggered code-state flip pill inspired by iqbalwork.com.
 * Flips smoothly from `before` to `after` once scrolled into view.
 */
export function CodeFlipPill({
  variable,
  before,
  after,
  triggerImmediately = false,
}: CodeFlipPillProps) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = window.setTimeout(() => setFlipped(true), 0);
      return () => window.clearTimeout(id);
    }

    if (triggerImmediately) {
      const id = window.setTimeout(() => setFlipped(true), 950);
      return () => window.clearTimeout(id);
    }

    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.setTimeout(() => setFlipped(true), 180);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerImmediately]);

  return (
    <div
      ref={ref}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-studio-panel border border-studio-line font-mono text-xs ${
        flipped ? "is-flipped" : ""
      }`}
    >
      <span className="text-studio-kotlin-orange">val</span>
      <span className="text-studio-ink-muted">{variable}</span>
      <span className="text-studio-ink-subtle">=</span>
      <span className="code-flip-track px-2 py-0.5 rounded bg-studio-green-deep/80 text-studio-green-bright font-semibold">
        <span className="code-flip-before">{before}</span>
        <span className="code-flip-after">{after}</span>
      </span>
    </div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  delayMs = 0,
  className = "",
}: RevealProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Brief 1-second Gradle/Kotlin splash screen inspired by iqbalwork.com's code-flip intro.
 * Automatically skips when prefers-reduced-motion is enabled.
 */
export function SplashIntro() {
  const [phase, setPhase] = useState<"typing" | "flipped" | "fading" | "done">(
    "typing"
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setPhase("flipped"), 520);
    const t2 = window.setTimeout(() => setPhase("fading"), 940);
    const t3 = window.setTimeout(() => setPhase("done"), 1320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-studio-bg flex items-center justify-center px-6 transition-opacity duration-300 pointer-events-none ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-center gap-2 font-mono text-sm sm:text-base ${
          phase === "flipped" || phase === "fading" ? "is-flipped" : ""
        }`}
      >
        <span className="animate-splash-type text-studio-ink-muted inline-flex items-center gap-2">
          <span className="text-studio-green-bright">$</span>
          <span>rizky.portfolio.ready</span>
          <span className="text-studio-ink-subtle">=</span>
        </span>
        <span className="code-flip-track px-2.5 py-0.5 rounded bg-studio-green-deep text-studio-green-bright font-semibold">
          <span className="code-flip-before">false</span>
          <span className="code-flip-after">true</span>
        </span>
      </div>
    </div>
  );
}
