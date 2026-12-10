import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { buildAbsoluteUrl } from "@/lib/site";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Disruptive Solutions services: AI applications and integration, custom software development, web and mobile apps, business automation, software modernization and ongoing support.",
  alternates: {
    canonical: buildAbsoluteUrl("/services"),
  },
  openGraph: {
    title: "Services | Disruptive Solutions",
    description:
      "AI applications, custom software, web and mobile apps, business automation, modernization and cloud support.",
    url: buildAbsoluteUrl("/services"),
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-paper-200 bg-paper-50 pb-14 pt-28 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Services
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-5xl">
              Software and AI services built around real operational needs.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-600 sm:text-lg">
              Whether you are launching a new digital product, connecting
              disconnected systems or modernizing software your team already
              relies on, we structure each engagement around clarity, usability
              and long-term maintainability.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="divide-y divide-paper-200 border-y border-paper-200">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs font-semibold text-accent-700">
                    {service.code}
                  </span>
                  <h2 className="mt-2 text-2xl font-semibold text-ink-950 sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-600">
                    {service.homepageSummary}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy-950 px-5 py-2.5 text-sm font-medium text-paper-50 transition-colors hover:bg-navy-800"
                    >
                      Explore {service.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-xl border border-paper-200 bg-paper-50 p-6 sm:p-8">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                      Concrete Examples
                    </p>
                    <ul className="mt-4 space-y-3">
                      {service.examples.map((example) => (
                        <li
                          key={example}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-800 sm:text-base"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-accent-600"
                            aria-hidden="true"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-paper-200 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">
                        Best suited for
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">
                        {service.whoItIsFor[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        headline="Not sure which service fits your situation?"
        supportingText="Share what you are trying to accomplish or fix. We will help you identify the right starting point and scope."
        buttonLabel="Discuss Your Project"
        href="/contact?topic=Help+defining+the+project"
      />
    </>
  );
}
