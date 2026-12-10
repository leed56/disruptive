import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Shield,
  Sparkles,
  Layers,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  SELECTED_PROJECTS,
  WHAT_WE_HELP,
  PRACTICAL_AI_CASES,
  BUSINESS_SYSTEM_CAPABILITIES,
  APPROACH_STAGES,
  WORKING_PRINCIPLES,
  ENGAGEMENT_OPTIONS,
  HOMEPAGE_FAQS,
} from "@/data/homepage";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 2);
  const additionalServices = SERVICES.slice(2);

  return (
    <>
      {/* 1. HERO */}
      <section className="bg-navy-950 surface-grid-dark text-paper-50">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Software Engineering &amp; AI Solutions &middot; Sri Lanka
              </p>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-paper-50 sm:text-5xl lg:text-[58px]">
                Intelligent software.
                <br />
                <span className="text-accent-400">Real business impact.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We build AI applications, custom software and digital platforms
                that simplify operations, connect your business and help you
                grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-300"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-paper-50 transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/12 bg-navy-900/90 p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-400">
                    Our Projects
                  </p>
                  <span className="text-xs text-slate-400">
                    Local &amp; International
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-white/10">
                  {SELECTED_PROJECTS.map((project) => (
                    <li
                      key={project.name}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <span className="font-display text-sm font-semibold text-paper-50 sm:text-base">
                        {project.name}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {project.category}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-400 transition-colors hover:text-accent-300"
                  >
                    Explore our projects
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Restrained capability line */}
          <div className="mt-14 border-t border-white/10 pt-6 lg:mt-20">
            <p className="text-center font-mono text-xs tracking-[0.12em] uppercase text-slate-400 sm:text-left">
              AI Applications &bull; Custom Software &bull; Business Automation
              &bull; Web &amp; Mobile
            </p>
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section
        id="projects"
        className="border-b border-paper-200 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Our Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                Products and platforms we have built.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Selected software products, enterprise systems and international
                applications developed by Disruptive Solutions.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 transition-colors hover:text-ink-950"
            >
              Discuss a similar project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SELECTED_PROJECTS.map((project, idx) => (
              <article
                key={project.name}
                className="flex flex-col justify-between rounded-xl border border-paper-200 bg-paper-50 p-7 transition-colors hover:border-ink-950/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-accent-700">
                      0{idx + 1}
                    </span>
                    <span className="rounded border border-paper-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-600">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-ink-950">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}

            <div className="flex flex-col justify-between rounded-xl border border-dashed border-paper-300 bg-white p-7">
              <div>
                <span className="font-mono text-xs font-medium text-ink-500">
                  Your Project
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink-950">
                  Building something new?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  From ERP and education platforms to custom web, mobile and AI
                  applications, tell us what you need to build or modernize.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE HELP YOU DO */}
      <section className="bg-paper-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              What We Help You Do
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
              Practical engineering for every stage of your software.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {WHAT_WE_HELP.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between border-t border-ink-950/15 pt-6"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-accent-700">
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink-950 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
                >
                  {item.linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES — Varied, balanced architectural layout */}
      <section className="border-y border-paper-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                End-to-end software and AI capabilities.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                From new digital products to modernizing legacy systems and
                integrating AI into daily workflows, each engagement is shaped
                around clear operational outcomes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 transition-colors hover:text-ink-950"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Primary Featured Pair */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredServices.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-xl border border-paper-200 bg-paper-50 p-7 transition-colors hover:border-ink-950/25 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-accent-700">
                      {service.code}
                    </span>
                    <span className="rounded bg-white px-2.5 py-1 text-[11px] font-medium text-ink-600 border border-paper-200">
                      Core Capability
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">
                    {service.homepageSummary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-paper-200 pt-5">
                    {service.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2.5 text-sm text-ink-800"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                          aria-hidden="true"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors group-hover:text-accent-700"
                  >
                    Explore {service.shortTitle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Structured 2x2 Architectural Ledger for Remaining 4 Services */}
          <div className="mt-6 grid grid-cols-1 divide-y divide-paper-200 overflow-hidden rounded-xl border border-paper-200 bg-white md:grid-cols-2 md:divide-y-0">
            {additionalServices.map((service, index) => (
              <article
                key={service.slug}
                className={`group flex flex-col justify-between p-7 transition-colors hover:bg-paper-50/70 sm:p-8 ${
                  index % 2 === 1 ? "md:border-l md:border-paper-200" : ""
                } ${index >= 2 ? "md:border-t md:border-paper-200" : ""}`}
              >
                <div>
                  <span className="font-mono text-xs font-medium text-accent-700">
                    {service.code}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {service.homepageSummary}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.examples.slice(0, 2).map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink-600 sm:text-sm"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-600"
                          aria-hidden="true"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors group-hover:text-accent-700"
                  >
                    Service details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRACTICAL AI FOR YOUR BUSINESS */}
      <section className="bg-navy-950 surface-grid-dark py-20 text-paper-50 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Practical AI
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-paper-50 sm:text-4xl">
                AI that fits the way your business works.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                Useful AI starts with a clearly defined operational problem, not
                a novelty feature. We integrate AI into the systems your staff
                already use—where searching documents, processing forms or
                drafting routine responses slows teams down.
              </p>

              <div className="mt-8 rounded-lg border border-white/12 bg-navy-900/90 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-300">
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
                  Learn more about AI Applications &amp; Integration
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-400">
                Illustrative Use Cases
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PRACTICAL_AI_CASES.map((useCase) => (
                  <div
                    key={useCase.title}
                    className="rounded-lg border border-white/10 bg-navy-900/75 p-5 transition-colors hover:border-white/20"
                  >
                    <h3 className="text-base font-semibold text-paper-50">
                      {useCase.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BUSINESS SYSTEMS */}
      <section className="bg-paper-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Business Systems
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
              Software built around your operations.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Below are examples of the operational platforms and internal
              systems we have the capability to design, build and tailor to your
              organization’s workflows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_SYSTEM_CAPABILITIES.map((system) => (
              <div
                key={system.title}
                className="rounded-lg border border-paper-200 bg-white p-6 transition-colors hover:border-ink-950/20"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent-700">
                  {system.category}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink-950">
                  {system.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {system.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR APPROACH */}
      <section className="border-y border-paper-200 bg-paper-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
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

          <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STAGES.map((stage) => (
              <li
                key={stage.name}
                className="rounded-lg border border-paper-200 bg-white p-6"
              >
                <div className="flex items-center justify-between border-b border-paper-200 pb-4">
                  <span className="font-mono text-xs font-semibold text-accent-700">
                    Stage {stage.step}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-navy-950"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink-950">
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

      {/* 7. WHY DISRUPTIVE SOLUTIONS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Why Disruptive Solutions
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
                Engineering grounded in how businesses actually operate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                We focus on clarity, usability and dependable delivery—working
                as a thoughtful engineering partner rather than a detached
                vendor.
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
        </div>
      </section>

      {/* 8. ENGAGEMENT OPTIONS */}
      <section className="border-t border-paper-200 bg-paper-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Engagement Options
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">
              Three practical ways to work together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Every engagement starts with a clear understanding of your
              objectives and scope, with deliverables and commercial terms
              agreed before work begins.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_OPTIONS.map((option) => (
              <div
                key={option.title}
                className="flex flex-col justify-between rounded-xl border border-paper-200 bg-white p-7"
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
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-ink-950/15 bg-paper-50 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-navy-950 hover:text-paper-50"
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

      {/* 9. FAQ */}
      <section className="border-t border-paper-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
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
