import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  BookOpen,
  GraduationCap,
  Globe2,
  Search,
  Layers,
  CheckCircle2,
} from "lucide-react";

export function ProjectShowcase() {
  return (
    <section id="projects" className="bg-paper-50 py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-700">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink-950 sm:text-4xl">
              Built for real operations, schools and markets.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 transition-colors hover:text-accent-700"
          >
            Discuss a project with us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* 1. FLAGSHIP FULL-WIDTH: NEXUS ERP */}
          <article className="bento-card relative overflow-hidden rounded-2xl border border-white/10 bg-navy-950 p-6 text-paper-50 shadow-[0_20px_50px_rgba(6,12,24,0.16)] sm:p-8 lg:col-span-12 lg:p-9">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-400/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-400/30 bg-accent-400/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-300">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    Flagship Enterprise Platform
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    ERP &middot; Multi-Branch
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-semibold text-paper-50 sm:text-4xl">
                  Nexus ERP
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  A comprehensive enterprise resource planning solution designed
                  to unify inventory, finance, sales, procurement and
                  multi-branch business operations in one dependable system.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "Inventory & Stock",
                    "Finance & Ledger",
                    "Sales & POS",
                    "Procurement",
                    "Multi-Branch Control",
                  ].map((moduleName) => (
                    <span
                      key={moduleName}
                      className="rounded-md border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {moduleName}
                    </span>
                  ))}
                </div>
              </div>

              {/* Crisp Architectural Product Frame */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-white/12 bg-navy-900/95 p-5 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent-400" />
                      <span className="font-mono text-xs font-medium text-paper-50">
                        Nexus ERP Suite
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      Unified Core Architecture
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      { label: "Operations", detail: "Multi-branch sync" },
                      { label: "Inventory", detail: "Warehouse & stock" },
                      { label: "Accounting", detail: "Ledgers & billing" },
                      { label: "Purchasing", detail: "Suppliers & POs" },
                      { label: "Permissions", detail: "Role-based access" },
                      { label: "Reporting", detail: "Executive views" },
                    ].map((cell) => (
                      <div
                        key={cell.label}
                        className="rounded-lg border border-white/8 bg-navy-950/75 p-3.5"
                      >
                        <p className="text-xs font-semibold text-paper-50">
                          {cell.label}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {cell.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 2. BRAINCOINS — Wide Editorial Card */}
          <article className="bento-card flex flex-col justify-between rounded-2xl border border-paper-200 bg-white p-6 shadow-[0_6px_24px_rgba(9,17,32,0.04)] sm:p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-200 bg-paper-50 px-3 py-1 font-mono text-[11px] font-medium text-accent-700">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  Sri Lanka &middot; EdTech
                </span>
                <span className="font-mono text-xs text-ink-500">
                  Grades 6–11 &amp; G.C.E. O/L
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-ink-950 sm:text-3xl">
                BrainCoins
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                A Grade 6–11 Sri Lankan school quiz application featuring G.C.E.
                O/L past papers and interactive subject practice across all
                three national languages.
              </p>
            </div>

            {/* Trilingual Product Detail Strip */}
            <div className="mt-6 rounded-xl border border-paper-200 bg-paper-50 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">
                Trilingual Curriculum Support
              </p>
              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {[
                  { lang: "English", sub: "O/L & Grades 6–11" },
                  { lang: "සිංහල", sub: "Sinhala Medium" },
                  { lang: "தமிழ்", sub: "Tamil Medium" },
                ].map((item) => (
                  <div
                    key={item.lang}
                    className="rounded-lg border border-paper-200 bg-white px-3.5 py-3 text-center"
                  >
                    <p className="font-display text-sm font-semibold text-ink-950 sm:text-base">
                      {item.lang}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-500">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 3. MUEEN — Focused Dark-Tinted Accent Card */}
          <article className="bento-card flex flex-col justify-between rounded-2xl border border-navy-800 bg-navy-900 p-6 text-paper-50 shadow-[0_12px_32px_rgba(6,12,24,0.12)] sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium text-accent-300">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Saudi Arabia &middot; Education
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-paper-50 sm:text-3xl">
                Mueen
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                A quiz and learning application built for Saudi government
                school students to practice subjects, test knowledge and support
                classroom learning.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-white/10 bg-navy-950/70 p-4">
              {[
                "Structured subject quiz practice",
                "Designed for Saudi government school students",
                "Clear mobile-first learning experience",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-center gap-2.5 text-xs text-slate-200 sm:text-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </article>

          {/* 4. SOMA TANZANIAN SCHOOL APP */}
          <article className="bento-card flex flex-col justify-between rounded-2xl border border-paper-200 bg-white p-6 shadow-[0_6px_24px_rgba(9,17,32,0.04)] sm:p-7 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-200 bg-paper-50 px-3 py-1 font-mono text-[11px] font-medium text-accent-700">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Tanzania &middot; School Management
              </span>

              <h3 className="mt-5 text-2xl font-semibold text-ink-950">
                Soma Tanzanian School App
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                A school management application developed for the Tanzanian
                education sector to simplify daily school administration,
                academic coordination and parent communication.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-paper-200 pt-5">
              {[
                "School Administration",
                "Web & Mobile",
                "International Deployment",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-paper-100 px-3 py-1 text-xs font-medium text-ink-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* 5. LAKBIZ */}
          <article className="bento-card flex flex-col justify-between rounded-2xl border border-paper-200 bg-white p-6 shadow-[0_6px_24px_rgba(9,17,32,0.04)] sm:p-7 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-200 bg-paper-50 px-3 py-1 font-mono text-[11px] font-medium text-accent-700">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Sri Lanka &middot; Business Directory
              </span>

              <h3 className="mt-5 text-2xl font-semibold text-ink-950">
                Lakbiz
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                A Sri Lankan business directory and commercial platform
                connecting local businesses, services and customers in one
                fast, accessible digital platform.
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-paper-200 pt-5">
              <div className="flex items-center gap-2 text-xs font-medium text-ink-600">
                <Search
                  className="h-3.5 w-3.5 text-accent-600"
                  aria-hidden="true"
                />
                <span>Local Business Discovery &amp; Listings</span>
              </div>
              <span className="font-mono text-[11px] text-ink-500">
                Web Platform
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
