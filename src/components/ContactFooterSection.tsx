"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "../data/profile";
import { AswanWordmark } from "./AswanLogo";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
  PlayIcon,
} from "./Icons";
import { CodeFlipPill, Reveal } from "./MotionPrimitives";

interface ContactFooterSectionProps {
  onOpenContact: () => void;
}

export function ContactFooterSection({
  onOpenContact,
}: ContactFooterSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contacts.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="border-t border-studio-line/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
          <Reveal>
            <div className="rounded-3xl border border-studio-line bg-studio-editor p-8 sm:p-12 lg:p-14 space-y-7 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-studio-green/12 blur-3xl"
              />

              <div className="relative space-y-4 max-w-2xl">
                <CodeFlipPill
                  variable="chat.status"
                  before="Closed"
                  after="Open"
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-studio-ink">
                  Ready to build your next Android or Flutter product?
                </h2>
                <p className="text-sm sm:text-base text-studio-ink-muted leading-relaxed">
                  Open to Senior Android Developer roles and scoped freelance
                  mobile consulting. Reach out directly to discuss your team,
                  architecture, or product roadmap.
                </p>
              </div>

              <div className="relative flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="min-h-[48px] px-6 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <PlayIcon className="w-3.5 h-3.5" />
                  <span>Start Discussion</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[48px] px-5 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line text-studio-ink font-mono text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-4 h-4 text-studio-green-bright" />
                      <span className="text-studio-green-bright">
                        Email copied
                      </span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-4 h-4 text-studio-ink-subtle" />
                      <span>{PROFILE.contacts.email}</span>
                    </>
                  )}
                </button>

                <Link
                  href="/cv"
                  className="min-h-[48px] px-5 rounded-full border border-studio-line bg-studio-bg/60 hover:bg-studio-elevated text-studio-ink-muted hover:text-white font-mono text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Printable CV</span>
                </Link>
              </div>

              <div className="relative pt-5 border-t border-studio-line/70 flex flex-wrap items-center gap-6 text-sm font-mono">
                <a
                  href={PROFILE.contacts.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-studio-green-bright hover:underline transition-colors"
                >
                  <span>WhatsApp ({PROFILE.contacts.phoneDisplay})</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.contacts.githubHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-studio-ink-muted hover:text-studio-green-bright transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.contacts.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-studio-ink-muted hover:text-studio-green-bright transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-studio-line/60 bg-studio-bg">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-studio-ink-subtle">
          <div className="flex flex-wrap items-center gap-3">
            <AswanWordmark
              markClassName="w-6 h-4 text-studio-green-bright"
              textClassName="text-sm"
            />
            <span>
              · {PROFILE.fullName} · {PROFILE.location}
            </span>
          </div>
          <a
            href="#top"
            className="text-studio-ink-muted hover:text-studio-green-bright transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

interface StudioContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StudioContactModal({
  isOpen,
  onClose,
}: StudioContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<
    "Full-Time Role" | "Freelance Project" | "Consulting"
  >("Full-Time Role");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    setName("");
    setEmail("");
    setMessage("");
    onClose();
  };

  const mailtoHref = `mailto:${PROFILE.contacts.email}?subject=${encodeURIComponent(
    `[${topic}] Message from ${name || "Collaborator"}`
  )}&body=${encodeURIComponent(
    `Hi Rizky,\n\n${message}\n\nFrom: ${name} (${email})`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-contact-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-studio-line bg-studio-editor text-studio-ink shadow-2xl overflow-hidden animate-modal-in"
      >
        <div className="px-5 py-4 bg-studio-elevated border-b border-studio-line flex items-center justify-between gap-3">
          <h2
            id="studio-contact-title"
            className="font-display text-base font-bold text-white"
          >
            Start Discussion
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-studio-ink-muted hover:text-white hover:bg-studio-panel cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-green-deep text-studio-green-bright font-mono text-xs font-semibold">
                <CheckIcon className="w-3.5 h-3.5" />
                <span>Brief ready to send</span>
              </div>
              <p className="text-sm text-studio-ink-muted leading-relaxed">
                Your inquiry for{" "}
                <span className="font-semibold text-white">{topic}</span> is
                formatted. Launch your email client below or copy the direct
                address.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={mailtoHref}
                  className="min-h-[44px] px-5 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MailIcon className="w-4 h-4" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] px-4 rounded-full bg-studio-panel border border-studio-line text-studio-ink font-mono text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>{copiedEmail ? "Copied" : PROFILE.contacts.email}</span>
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="min-h-[44px] px-3 text-xs font-mono text-studio-ink-subtle hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "Full-Time Role",
                    "Freelance Project",
                    "Consulting",
                  ] as const
                ).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    aria-pressed={topic === item}
                    className={`min-h-[38px] px-3.5 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                      topic === item
                        ? "bg-studio-green-deep border-studio-green text-studio-green-bright font-semibold"
                        : "bg-studio-panel border-studio-line text-studio-ink-muted hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="studio-name"
                    className="block font-mono text-xs text-studio-ink-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="studio-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-studio-bg border border-studio-line text-sm text-white placeholder:text-studio-ink-subtle focus:border-studio-green-bright focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="studio-email"
                    className="block font-mono text-xs text-studio-ink-muted"
                  >
                    Your Email
                  </label>
                  <input
                    id="studio-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@company.com"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-studio-bg border border-studio-line text-sm text-white placeholder:text-studio-ink-subtle focus:border-studio-green-bright focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="studio-message"
                  className="block font-mono text-xs text-studio-ink-muted"
                >
                  Details
                </label>
                <textarea
                  id="studio-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, app scope, or timeline..."
                  className="w-full p-3.5 rounded-xl bg-studio-bg border border-studio-line text-sm text-white placeholder:text-studio-ink-subtle focus:border-studio-green-bright focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-mono text-red-300 bg-red-950/60 border border-red-800/70 rounded-xl px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="font-mono text-xs text-studio-ink-subtle hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>
                    {copiedEmail ? "Email copied" : PROFILE.contacts.email}
                  </span>
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-sm transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
