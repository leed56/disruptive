import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { buildAbsoluteUrl } from "@/lib/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: buildAbsoluteUrl(`/services/${service.slug}`),
    },
    openGraph: {
      title: `${service.metaTitle} | Disruptive Solutions`,
      description: service.metaDescription,
      url: buildAbsoluteUrl(`/services/${service.slug}`),
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 surface-grid-dark pb-14 pt-28 text-paper-50 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-400">
              Service {service.code} &middot; {service.title}
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-[1.12] text-paper-50 sm:text-4xl lg:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact?topic=${encodeURIComponent(service.defaultEnquiryTopic)}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-300"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/approach"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-paper-50 transition-colors hover:border-white/40 hover:bg-white/5"
              >
                See How We Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who It Is For & Problems Addressed */}
      <section className="border-b border-paper-200 bg-paper-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-xl border border-paper-200 bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Who This Is For
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink-950">
                Organizations where this service creates clear value.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-800 sm:text-base"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-paper-200 bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Problems Addressed
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink-950">
                Operational bottlenecks we help resolve.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.problemsAddressed.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-800 sm:text-base"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-950"
                      aria-hidden="true"
                    />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Capabilities */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Capabilities &amp; Deliverables
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950">
              What we typically design and deliver.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-lg border border-paper-200 bg-paper-50 p-6"
              >
                <span className="font-mono text-xs text-accent-700">
                  0{idx + 1}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Integration Considerations */}
          <div className="mt-12 rounded-xl border border-paper-200 bg-paper-100 p-7 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Integration &amp; Governance Considerations
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {service.integrationConsiderations.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-800"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-700"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Delivery Approach */}
      <section className="border-y border-paper-200 bg-paper-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Delivery Approach
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950">
              How we deliver {service.shortTitle}.
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliveryApproach.map((item, idx) => (
              <li
                key={item.stage}
                className="rounded-lg border border-paper-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-accent-700">
                  0{idx + 1} &middot; {item.stage}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                Service FAQ
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink-950 sm:text-3xl">
                Questions about {service.shortTitle}.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Scope, commercial terms, ownership and support arrangements are
                always confirmed in the project proposal or contract.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} idPrefix={service.slug} />
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-20 border-t border-paper-200 pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
              Explore Other Services
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="flex items-center justify-between rounded-lg border border-paper-200 bg-paper-50 px-4 py-3.5 text-sm font-medium text-ink-950 transition-colors hover:border-ink-950/30 hover:bg-white"
                >
                  <span className="truncate">{other.shortTitle}</span>
                  <ArrowRight
                    className="ml-2 h-3.5 w-3.5 shrink-0 text-ink-500"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contextual CTA */}
      <CtaBand
        headline={service.ctaHeadline}
        supportingText={service.ctaSubtext}
        buttonLabel="Start a Conversation"
        href={`/contact?topic=${encodeURIComponent(service.defaultEnquiryTopic)}`}
      />
    </>
  );
}
