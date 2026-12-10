import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buildAbsoluteUrl } from "@/lib/site";
import { WORKING_PRINCIPLES, ENGAGEMENT_OPTIONS } from "@/data/homepage";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Disruptive Solutions delivers custom software and AI projects: Discover, Define, Build and Improve with clear scope, visible progress and practical decisions.",
  alternates: {
    canonical: buildAbsoluteUrl("/approach"),
  },
  openGraph: {
    title: "Our Approach | Disruptive Solutions",
    description:
      "Clear scope. Visible progress. Practical decisions. See how we plan, build and support custom software and AI solutions.",
    url: buildAbsoluteUrl("/approach"),
  },
};

const DETAILED_STAGES = [
  {
    step: "01",
    name: "Discover",
    summary:
      "Understand the business, users, existing systems and desired outcomes.",
    details:
      "Before proposing architectures or estimates, we examine how work happens today. We speak with the people who will use and manage the software, review existing systems or spreadsheets, and clarify what success looks like operationally.",
    outputs: [
      "Shared summary of business objectives and constraints",
      "Review of existing software, data sources and integrations",
      "Identification of high-impact workflows and risks",
    ],
  },
  {
    step: "02",
    name: "Define",
    summary:
      "Agree on scope, priorities, user experience and a practical delivery plan.",
    details:
      "Software projects go wrong when expectations stay vague. In this stage we translate operational needs into clear screen flows, functional scope, technical decisions and a phased delivery plan—so you know what is included before development starts.",
    outputs: [
      "Clear functional scope and phased release priorities",
      "User interface structure and key screen flows",
      "Written proposal with agreed deliverables and commercial terms",
    ],
  },
  {
    step: "03",
    name: "Build",
    summary:
      "Develop in reviewable stages with regular feedback and appropriate testing.",
    details:
      "We build incrementally rather than disappearing for months. You review working progress at planned checkpoints, confirm business logic early and see issues caught before launch through structured testing.",
    outputs: [
      "Working software milestones available for review",
      "Clean, maintainable code and structured data models",
      "Verification of permissions, workflows and integrations",
    ],
  },
  {
    step: "04",
    name: "Improve",
    summary:
      "Launch, support and refine the software as the business evolves.",
    details:
      "Real usage surfaces refinements that no specification can predict on day one. We support controlled rollout, monitor stability and—when included in your agreed scope—continue improving the system as your business grows.",
    outputs: [
      "Structured production deployment and handover",
      "Monitoring, backups and operational stability checks",
      "Ongoing enhancements aligned with real user feedback",
    ],
  },
] as const;

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-paper-200 bg-paper-50 pb-14 pt-28 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Our Approach
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-5xl">
              Clear scope. Visible progress. Practical decisions.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-600 sm:text-lg">
              Good software delivery is disciplined, transparent and grounded in
              real business operations. We structure every engagement around four
              clear stages so decisions stay practical and progress stays
              visible.
            </p>
          </div>
        </div>
      </section>

      {/* Four Stages */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="divide-y divide-paper-200 border-y border-paper-200">
            {DETAILED_STAGES.map((stage) => (
              <div
                key={stage.name}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs font-semibold text-accent-700">
                    Stage {stage.step}
                  </span>
                  <h2 className="mt-2 text-2xl font-semibold text-ink-950 sm:text-3xl">
                    {stage.name}
                  </h2>
                  <p className="mt-3 text-base font-medium text-ink-800">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-ink-600">
                    {stage.details}
                  </p>
                  <div className="mt-6 rounded-lg border border-paper-200 bg-paper-50 p-5 sm:p-6">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                      Typical Stage Outputs
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {stage.outputs.map((output) => (
                        <li
                          key={output}
                          className="flex items-start gap-2.5 text-sm text-ink-800"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                            aria-hidden="true"
                          />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-paper-200 bg-paper-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Working Principles
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950">
              How we make technical and product decisions.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WORKING_PRINCIPLES.map((principle, idx) => (
              <div
                key={principle.title}
                className="rounded-lg border border-paper-200 bg-white p-6"
              >
                <span className="font-mono text-xs text-accent-700">
                  0{idx + 1}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink-950">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Working Together
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950">
              Engagement options shaped around your stage.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Scope, costs, ownership, support and delivery arrangements are
              always defined and agreed in the written proposal or contract.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_OPTIONS.map((option) => (
              <div
                key={option.title}
                className="flex flex-col justify-between rounded-xl border border-paper-200 bg-paper-50 p-7"
              >
                <div>
                  <h3 className="text-xl font-semibold text-ink-950">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600">{option.audience}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-paper-200 pt-5">
                    {option.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-ink-800"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <Link
                    href={`/contact?topic=${encodeURIComponent(option.topic)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
                  >
                    {option.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
