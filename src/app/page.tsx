import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  Shield,
  Sparkles,
} from "lucide-react";
import { BRANCH_LOCATIONS } from "@/lib/site";
import {
  WHAT_WE_HELP,
  PRACTICAL_AI_CASES,
  BUSINESS_SYSTEM_CAPABILITIES,
  APPROACH_STAGES,
  WORKING_PRINCIPLES,
  ENGAGEMENT_OPTIONS,
  HOMEPAGE_FAQS,
} from "@/data/homepage";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  return (
    <>
      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-paper-50">
        {/* Subtle atmospheric radial glow behind sculpture */}
        <div
          className="pointer-events-none absolute inset-0 hero-atmosphere"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 sm:pt-28 lg:pb-12 lg:pt-28">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Disruptive Solutions &middot; Sri Lanka
              </p>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-paper-50 sm:text-5xl lg:text-[62px]">
                Intelligent software.
                <br />
                <span className="text-accent-400">Real business impact.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We build AI applications, custom software and digital platforms
                that simplify operations, connect your business and help you
                grow.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-accent-400 px-6 py-3 text-sm font-semibold text-navy-950 shadow-[0_8px_30px_rgba(56,189,248,0.25)] transition-colors hover:bg-accent-300"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-paper-50 transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            {/* Right-hand Studio-Lit 3D Architectural Glass & Titanium Sculpture */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              <div className="relative aspect-[4/3] w-full max-w-[560px] [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_98%)]">
                <Image
                  src="/images/hero-sculpture.jpg"
                  alt="Precision-engineered architectural glass and brushed titanium sculpture representing modular software systems"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-300">
              AI Applications &bull; Custom Software &bull; Business Automation
              &bull; Web &amp; Mobile
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Sri Lanka &middot; France &middot; Saudi Arabia &middot; Kuwait
              &middot; Morocco &middot; South Africa &middot; Turkey
            </p>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP SELECTED WORK BENTO */}
      <ProjectShowcase />

      {/* 3. WHAT WE HELP YOU DO — Compact Warm Band */}
      <section className="border-y border-paper-200 bg-paper-100 py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                What We Help You Do
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-ink-950 sm:text-3xl">
                Thoughtful engineering for every stage of your software.
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {WHAT_WE_HELP.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-paper-200 bg-white p-6"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-accent-700">
                    {item.number}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
                >
                  {item.linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES — Interactive Architectural Explorer */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-ink-950 sm:text-4xl">
                End-to-end software and AI capabilities.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 transition-colors hover:text-ink-950"
            >
              View all 6 services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ServicesExplorer />
        </div>
      </section>

      {/* 5. PRACTICAL AI FOR YOUR BUSINESS — Dark Editorial Ledger */}
      <section className="dark-section-glow surface-grid-dark py-14 text-paper-50 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Practical AI
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-paper-50 sm:text-4xl">
                AI that fits the way your business works.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Useful AI starts with a clearly defined operational problem, not
                a novelty feature. We integrate AI into the systems your staff
                already use—where searching documents, processing forms or
                drafting routine responses slows teams down.
              </p>

              <div className="mt-6 rounded-xl border border-white/12 bg-navy-900/90 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent-300">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  Responsible Implementation
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  AI outputs are not infallible and should not replace
                  professional judgment. Depending on the use case, we design
                  appropriate access controls, source citations, human review
                  steps and evaluation checks so your team stays in control.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/services/ai-applications"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
                >
                  Explore AI Applications &amp; Integration
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                Illustrative Use Cases
              </p>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {PRACTICAL_AI_CASES.map((useCase, idx) => (
                  <div
                    key={useCase.title}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-5"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono text-[11px] text-accent-400">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-0.5 text-sm font-semibold text-paper-50 sm:text-base">
                        {useCase.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 sm:col-span-7 sm:pt-3">
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUSINESS SYSTEMS — Unified Hairline Grid (Zero Card Clutter) */}
      <section className="bg-paper-50 py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Business Systems
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-950 sm:text-3xl">
                Software built around your operations.
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-600">
              Operational platforms and internal systems we design and tailor to
              your workflows.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 divide-y divide-paper-200 overflow-hidden rounded-xl border border-paper-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {BUSINESS_SYSTEM_CAPABILITIES.map((system, idx) => (
              <div
                key={system.title}
                className={`p-5 ${
                  idx % 3 !== 0 ? "lg:border-l lg:border-paper-200" : ""
                } ${idx >= 3 ? "lg:border-t lg:border-paper-200" : ""} ${
                  idx % 2 === 1 ? "sm:border-l sm:border-paper-200 lg:border-l-0" : ""
                } ${idx >= 2 ? "sm:border-t sm:border-paper-200 lg:border-t-0" : ""}`}
              >
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent-700">
                  {system.category}
                </span>
                <h3 className="mt-1 text-base font-semibold text-ink-950">
                  {system.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-600 sm:text-sm">
                  {system.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH — Dark Architectural Rail */}
      <section className="bg-navy-950 py-12 text-paper-50 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-400">
                Our Approach
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-paper-50 sm:text-3xl">
                Clear scope. Visible progress. Practical decisions.
              </h2>
            </div>
            <Link
              href="/approach"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
            >
              Read our full approach
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STAGES.map((stage) => (
              <li key={stage.name}>
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-400/40 bg-accent-400/15 font-mono text-[11px] font-semibold text-accent-300">
                    {stage.step}
                  </span>
                  <div
                    className="h-px flex-1 bg-white/15"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3.5 text-lg font-semibold text-paper-50">
                  {stage.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. WHY DISRUPTIVE SOLUTIONS + ENGAGEMENT OPTIONS */}
      <section className="bg-paper-50 py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Why Disruptive Solutions
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-950 sm:text-3xl">
                Grounded in how businesses actually operate.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
            >
              About Disruptive Solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-5 border-y border-paper-200 py-6 md:grid-cols-2 lg:grid-cols-3">
            {WORKING_PRINCIPLES.map((principle) => (
              <div key={principle.title} className="flex items-start gap-2.5">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-accent-600"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-ink-950">
                    {principle.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-600 sm:text-sm">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Group Ecosystem & Global Presence */}
          <div className="mt-10 overflow-hidden rounded-xl border border-paper-200 bg-white">
            <div className="border-b border-paper-200 bg-navy-950 p-6 text-paper-50 sm:p-7">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-400">
                    ISTERLAB GROUP Initiative &middot; Synergy AI Solutions
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-paper-50 sm:text-2xl">
                    Strategic offshore resource &amp; global service delivery
                    center.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Established through the ISTERLAB GROUP initiative as the
                    natural continuation of ISTERLAB and IITS (now Synergy AI
                    Solutions), Disruptive Solutions draws on proven
                    international expertise and leverages Sri Lanka&rsquo;s
                    engineering talent pool for scalable software engineering,
                    AI, digital transformation and global service delivery.
                  </p>
                  <p className="mt-3 font-mono text-[11px] font-medium tracking-[0.06em] text-accent-300">
                    A new entity. An established heritage. Proven expertise. A
                    shared global vision.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                  {[
                    { name: "ISTERLAB", tagline: "Global Reach." },
                    {
                      name: "Synergy AI Solutions",
                      tagline: "Technology & Innovation.",
                    },
                    {
                      name: "Disruptive Solutions",
                      tagline: "Talent, Efficiency & Global Delivery.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.name}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-navy-900/90 px-4 py-2.5"
                    >
                      <span className="font-display text-sm font-semibold text-paper-50">
                        {pillar.name}
                      </span>
                      <span className="text-right font-mono text-[11px] text-accent-300">
                        {pillar.tagline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-700">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  Global Presence
                </div>
                <p className="text-xs text-ink-500">
                  Sri Lanka delivery center with international branch reach
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                {BRANCH_LOCATIONS.map((branch) => (
                  <div
                    key={branch.country}
                    className={`rounded-lg border px-3.5 py-2.5 ${
                      branch.isHq
                        ? "border-navy-950 bg-navy-950 text-paper-50"
                        : "border-paper-200 bg-paper-50 text-ink-950"
                    }`}
                  >
                    <p className="font-display text-sm font-semibold">
                      {branch.country}
                    </p>
                    <p
                      className={`mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                        branch.isHq ? "text-accent-400" : "text-ink-500"
                      }`}
                    >
                      {branch.region}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Engagement Options */}
          <div className="mt-10">
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                  Engagement Options
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold text-ink-950 sm:text-3xl">
                  Three practical ways to work together.
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {ENGAGEMENT_OPTIONS.map((option) => (
                <div
                  key={option.title}
                  className="bento-card flex flex-col justify-between rounded-xl border border-paper-200 bg-white p-5 sm:p-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-ink-950">
                      {option.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-600">
                      {option.audience}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-paper-200 pt-4">
                      {option.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-800 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(option.topic)}`}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-ink-950/15 bg-paper-50 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-navy-950 hover:text-paper-50"
                    >
                      {option.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-paper-200 bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Common Questions
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-ink-950">
                Clear answers before we start.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Scope, costs, intellectual property ownership, support and
                delivery arrangements are always defined and agreed in the
                project proposal or contract.
              </p>
              <div className="mt-6 rounded-xl border border-paper-200 bg-paper-50 p-5">
                <p className="text-sm font-semibold text-ink-950">
                  Have a specific question?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-600">
                  Tell us briefly what you are planning and we will reply with
                  practical next steps.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:text-ink-950"
                >
                  Send an enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={HOMEPAGE_FAQS} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <CtaBand />
    </>
  );
}
