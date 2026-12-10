import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Shield,
  Sparkles,
} from "lucide-react";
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
        {/* Bespoke Architectural Background Image */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero-architecture.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-20 sm:px-8 sm:pt-28 lg:pb-20 lg:pt-36">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy-950/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Disruptive Solutions &middot; Sri Lanka
            </p>

            <h1 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-paper-50 sm:text-6xl lg:text-[72px]">
              Intelligent software.
              <br />
              <span className="text-accent-400">Real business impact.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
              We build AI applications, custom software and digital platforms
              that simplify operations, connect your business and help you grow.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-md bg-accent-400 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-[0_8px_30px_rgba(56,189,248,0.22)] transition-colors hover:bg-accent-300"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-md border border-white/20 bg-navy-950/50 px-6 py-3.5 text-sm font-medium text-paper-50 backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-white/10"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Restrained Bottom Capability & Reach Strip */}
          <div className="mt-20 flex flex-col gap-3 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-28">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-300">
              AI Applications &bull; Custom Software &bull; Business Automation
              &bull; Web &amp; Mobile
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Sri Lanka &middot; Saudi Arabia &middot; Tanzania &middot; Global
            </p>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP SELECTED WORK BENTO */}
      <ProjectShowcase />

      {/* 3. WHAT WE HELP YOU DO — Open Editorial Band */}
      <section className="border-y border-paper-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
              What We Help You Do
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
              Thoughtful engineering for every stage of your software.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {WHAT_WE_HELP.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between border-t border-ink-950/15 pt-7"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-accent-700">
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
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
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-5xl">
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
      <section className="dark-section-glow surface-grid-dark py-24 text-paper-50 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Practical AI
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-paper-50 sm:text-5xl">
                AI that fits the way your business works.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                Useful AI starts with a clearly defined operational problem, not
                a novelty feature. We integrate AI into the systems your staff
                already use—where searching documents, processing forms or
                drafting routine responses slows teams down.
              </p>

              <div className="mt-8 rounded-xl border border-white/12 bg-navy-900/90 p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent-300">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  Responsible Implementation
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  AI outputs are not infallible and should not replace
                  professional judgment. Depending on the use case, we design
                  appropriate access controls, source citations, human review
                  steps and evaluation checks so your team stays in control.
                </p>
              </div>

              <div className="mt-8">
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
              <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {PRACTICAL_AI_CASES.map((useCase, idx) => (
                  <div
                    key={useCase.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono text-[11px] text-accent-400">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-paper-50">
                        {useCase.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 sm:col-span-7 sm:pt-4">
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUSINESS SYSTEMS — Editorial Index */}
      <section className="bg-paper-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Business Systems
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                Software built around your operations.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Examples of the operational platforms and internal systems we
                design, engineer and tailor to your organization’s workflows.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                {BUSINESS_SYSTEM_CAPABILITIES.map((system) => (
                  <div
                    key={system.title}
                    className="border-t border-paper-300 pt-5"
                  >
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent-700">
                      {system.category}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-ink-950">
                      {system.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {system.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH — Connected Horizontal Architectural Rail */}
      <section className="border-y border-paper-200 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Our Approach
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                Clear scope. Visible progress. Practical decisions.
              </h2>
            </div>
            <Link
              href="/approach"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 transition-colors hover:text-ink-950"
            >
              Read our full approach
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STAGES.map((stage) => (
              <li key={stage.name} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950 font-mono text-xs font-semibold text-paper-50">
                    {stage.step}
                  </span>
                  <div
                    className="h-px flex-1 bg-paper-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-ink-950">
                  {stage.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. WHY DISRUPTIVE SOLUTIONS + ENGAGEMENT OPTIONS */}
      <section className="bg-paper-50 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Why Disruptive Solutions
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950">
                Grounded in how businesses actually operate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                We focus on clarity, usability and dependable delivery—working
                as a thoughtful engineering partner.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
              >
                About Disruptive Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-paper-200 border-y border-paper-200">
                {WORKING_PRINCIPLES.map((principle, idx) => (
                  <div
                    key={principle.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono text-xs text-ink-500">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-ink-950">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-600 sm:col-span-7 sm:pt-4">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Engagement Options */}
          <div className="mt-24 border-t border-paper-200 pt-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Engagement Options
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                Three practical ways to work together.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {ENGAGEMENT_OPTIONS.map((option) => (
                <div
                  key={option.title}
                  className="bento-card flex flex-col justify-between rounded-2xl border border-paper-200 bg-white p-7 shadow-[0_6px_24px_rgba(9,17,32,0.03)]"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-ink-950">
                      {option.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                      {option.audience}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-paper-200 pt-5">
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

                  <div className="mt-8 pt-2">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(option.topic)}`}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-ink-950/15 bg-paper-50 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-navy-950 hover:text-paper-50"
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
      <section className="border-t border-paper-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
                Common Questions
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950">
                Clear answers before we start.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
                Scope, costs, intellectual property ownership, support and
                delivery arrangements are always defined and agreed in the
                project proposal or contract.
              </p>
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
