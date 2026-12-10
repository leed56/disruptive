"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";

export function ServicesExplorer() {
  const [activeSlug, setActiveSlug] = useState<string>(SERVICES[0].slug);
  const activeService =
    SERVICES.find((service) => service.slug === activeSlug) ?? SERVICES[0];

  return (
    <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Interactive Rail */}
      <div
        role="tablist"
        aria-label="Disruptive Solutions services"
        className="flex flex-col divide-y divide-paper-200 border-y border-paper-200 lg:col-span-5"
      >
        {SERVICES.map((service) => {
          const isSelected = service.slug === activeService.slug;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSlug(service.slug)}
              className={`group flex w-full items-center justify-between gap-4 py-5 pl-4 pr-3 text-left transition-colors ${
                isSelected
                  ? "border-l-2 border-l-accent-600 bg-paper-50"
                  : "border-l-2 border-l-transparent hover:bg-paper-50/60"
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={`font-mono text-xs font-medium ${
                    isSelected ? "text-accent-700" : "text-ink-500"
                  }`}
                >
                  {service.code}
                </span>
                <span
                  className={`font-display text-lg font-semibold transition-colors ${
                    isSelected
                      ? "text-ink-950"
                      : "text-ink-600 group-hover:text-ink-950"
                  }`}
                >
                  {service.title}
                </span>
              </div>
              <ArrowRight
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected
                    ? "translate-x-0.5 text-accent-700"
                    : "text-ink-500/50 group-hover:text-ink-800"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right High-Craft Detail Panel */}
      <div
        role="tabpanel"
        aria-label={activeService.title}
        className="flex flex-col justify-between rounded-2xl border border-paper-200 bg-paper-50 p-7 sm:p-10 lg:col-span-7"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Capability {activeService.code}
            </span>
            <Link
              href={`/services/${activeService.slug}`}
              className="text-xs font-semibold text-ink-600 underline decoration-paper-300 underline-offset-4 transition-colors hover:text-ink-950"
            >
              Full service page
            </Link>
          </div>

          <h3 className="mt-4 text-2xl font-semibold leading-snug text-ink-950 sm:text-3xl">
            {activeService.headline}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            {activeService.homepageSummary}
          </p>

          <div className="mt-8 border-t border-paper-200 pt-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
              What We Build
            </p>
            <ul className="mt-4 space-y-3">
              {activeService.examples.map((example) => (
                <li
                  key={example}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-800 sm:text-base"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>{example}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3.5 border-t border-paper-200 pt-6">
          <Link
            href={`/services/${activeService.slug}`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-navy-950 px-5 py-2.5 text-sm font-semibold text-paper-50 transition-colors hover:bg-navy-800"
          >
            Explore {activeService.shortTitle}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?topic=${encodeURIComponent(activeService.defaultEnquiryTopic)}`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-paper-300 bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:border-ink-950/30"
          >
            Discuss this service
          </Link>
        </div>
      </div>
    </div>
  );
}
