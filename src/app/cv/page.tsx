import type { Metadata } from "next";
import Link from "next/link";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  PROFILE,
  SKILL_GROUPS,
} from "../../data/profile";
import { PrintCvButton } from "../../components/PrintCvButton";

export const metadata: Metadata = {
  title: `CV | ${PROFILE.fullName}`,
  description: `Printable ATS-friendly CV for ${PROFILE.fullName}, ${PROFILE.role}.`,
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-studio-bg text-studio-ink py-8 px-4 sm:px-8 print:bg-white print:p-0">
      <div className="no-print max-w-3xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="min-h-[42px] px-4 rounded-full bg-studio-panel hover:bg-studio-elevated border border-studio-line text-studio-ink text-xs font-mono inline-flex items-center gap-2 transition-colors"
        >
          <span>&larr; Back to Portfolio</span>
        </Link>
        <PrintCvButton />
      </div>

      <article className="max-w-3xl mx-auto bg-white text-[#141c17] rounded-2xl p-6 sm:p-10 space-y-7 shadow-xl print:shadow-none print:rounded-none print:p-0">
        <header className="border-b-2 border-[#1b6b46] pb-4">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1b6b46]">
            {PROFILE.fullName.toUpperCase()}
          </h1>
          <p className="text-base font-semibold text-[#141c17] mt-1">
            {PROFILE.role}
          </p>
          <p className="text-xs text-[#58695e] mt-1">
            {PROFILE.location} · {PROFILE.contacts.phoneDisplay} ·{" "}
            {PROFILE.contacts.email}
          </p>
          <p className="text-xs text-[#58695e] mt-0.5">
            {PROFILE.contacts.githubHandle} · {PROFILE.contacts.linkedinHandle}
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#1b6b46]">
            Summary
          </h2>
          <p className="text-sm text-[#404f45] leading-relaxed">
            {PROFILE.summary}
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#1b6b46]">
            Experience
          </h2>
          {EXPERIENCE_ITEMS.map((exp) => (
            <div key={exp.id} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-display font-bold text-base text-[#141c17]">
                  {exp.company}
                </h3>
                <span className="font-mono text-xs text-[#58695e]">
                  {exp.period}
                </span>
              </div>
              <p className="text-xs italic text-[#404f45]">
                {exp.role}
                {exp.client ? ` · ${exp.client}` : ""} · {exp.location}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#404f45]">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
              <p className="text-xs text-[#404f45] pt-0.5">
                <span className="font-semibold text-[#141c17]">
                  Tech Stack:
                </span>{" "}
                {exp.techStack.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#1b6b46]">
            Skills
          </h2>
          <div className="space-y-1 text-sm text-[#404f45]">
            {SKILL_GROUPS.map((group) => (
              <p key={group.id}>
                <span className="font-semibold text-[#141c17]">
                  {group.category}:
                </span>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#1b6b46]">
            Certifications
          </h2>
          <ul className="space-y-1.5 text-sm">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
              >
                <span>
                  <span className="font-semibold text-[#141c17]">
                    {cert.title}
                  </span>{" "}
                  <span className="text-[#58695e]">· {cert.issuer}</span>
                </span>
                <span className="font-mono text-xs text-[#58695e]">
                  {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#1b6b46]">
            Education
          </h2>
          <div className="font-display font-bold text-base text-[#141c17]">
            {EDUCATION.institution}
          </div>
          <p className="text-xs italic text-[#404f45]">
            {EDUCATION.degree} · {EDUCATION.location} · {EDUCATION.period}
          </p>
          <p className="text-sm text-[#404f45]">
            Graduated with a GPA of {EDUCATION.gpa}.
          </p>
        </section>
      </article>
    </div>
  );
}
