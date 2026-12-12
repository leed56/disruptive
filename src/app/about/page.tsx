import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { BRANCH_LOCATIONS, buildAbsoluteUrl } from "@/lib/site";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Disruptive Solutions (Pvt) Ltd — a Sri Lankan software development and AI solutions company serving local and international businesses.",
  alternates: {
    canonical: buildAbsoluteUrl("/about"),
  },
  openGraph: {
    title: "About | Disruptive Solutions",
    description:
      "A Sri Lankan technology company focused on practical custom software, AI applications and dependable engineering.",
    url: buildAbsoluteUrl("/about"),
  },
};

const PILLARS = [
  {
    number: "01",
    title: "Understanding how businesses work",
    description:
      "Technology only creates value when it fits operational reality. We take time to understand your processes, constraints, staff workflows and customer expectations before recommending a solution.",
  },
  {
    number: "02",
    title: "Thoughtful product design",
    description:
      "Internal business systems deserve the same clarity as customer-facing products. We design clean, logical interfaces that reduce friction, shorten training time and make daily work easier.",
  },
  {
    number: "03",
    title: "Reliable engineering",
    description:
      "We write structured, maintainable code and choose proven foundations—keeping systems understandable, secure in their data handling and practical to extend over time.",
  },
  {
    number: "04",
    title: "Clear collaboration",
    description:
      "We communicate plainly without unnecessary technical jargon. You receive straightforward recommendations, visible milestones and honest trade-offs throughout delivery.",
  },
  {
    number: "05",
    title: "Continued improvement",
    description:
      "Software should evolve alongside your business. When ongoing support is part of our engagement, we help keep systems stable, current and aligned with new operational demands.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-paper-200 bg-paper-50 pb-14 pt-28 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
                About Disruptive Solutions
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-5xl">
                A Sri Lankan engineering company focused on practical software
                and AI.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-ink-600 sm:text-lg">
                Disruptive Solutions (Pvt) Ltd builds custom software, AI
                applications, web and mobile products, and business automation
                systems for local and international clients.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-center rounded-2xl border border-paper-200 bg-white p-8 shadow-[0_8px_30px_rgba(9,17,32,0.04)] sm:p-10">
                <Image
                  src="/images/logo-full.png"
                  alt="Disruptive Solutions (Pvt) Ltd — Smart Software Development"
                  width={360}
                  height={104}
                  priority
                  className="h-auto w-full max-w-[340px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-700">
                Strategic Positioning
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold text-ink-950 sm:text-3xl">
                A strategic offshore resource and service delivery center.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-ink-600 lg:col-span-7">
              <p>
                Disruptive Solutions is a strategic offshore resource and
                service delivery center established through the{" "}
                <strong className="font-semibold text-ink-950">
                  ISTERLAB GROUP
                </strong>{" "}
                initiative, operating under the strategic and technological
                leadership of{" "}
                <strong className="font-semibold text-ink-950">
                  Synergy AI Solutions
                </strong>
                .
              </p>
              <p>
                Its mission is to provide highly skilled, cost-competitive and
                scalable technical resources, ensuring continuous service
                availability, operational excellence and efficient execution of
                international technology projects.
              </p>
              <p>
                By leveraging Sri Lanka&rsquo;s talent pool, Disruptive
                Solutions supports Synergy AI Solutions and ISTERLAB GROUP in
                accelerating innovation, optimizing operational costs and
                strengthening global delivery capabilities, while progressively
                developing its own regional and international customer
                portfolio.
              </p>
            </div>
          </div>

          {/* Three Group Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                number: "01",
                entity: "ISTERLAB",
                role: "Global Reach.",
                detail:
                  "International group initiative connecting markets across Europe, the Middle East, Africa and Asia.",
              },
              {
                number: "02",
                entity: "Synergy AI Solutions",
                role: "Technology & Innovation.",
                detail:
                  "Strategic and technological leadership driving AI architecture, product direction and engineering standards.",
              },
              {
                number: "03",
                entity: "Disruptive Solutions",
                role: "Talent, Efficiency & Global Delivery.",
                detail:
                  "Sri Lanka–based engineering and service delivery center powering scalable execution for global and regional clients.",
              },
            ].map((item) => (
              <div
                key={item.entity}
                className="rounded-xl border border-paper-200 bg-paper-50 p-6"
              >
                <span className="font-mono text-xs font-medium text-accent-700">
                  {item.number}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink-950">
                  {item.entity}
                </h3>
                <p className="mt-1 text-sm font-semibold text-accent-700">
                  {item.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Heritage & Continuation Block */}
          <div className="mt-10 rounded-2xl border border-paper-200 bg-paper-50 p-7 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-700">
                  Heritage &amp; Continuity
                </p>
                <h3 className="mt-2.5 text-2xl font-semibold text-ink-950">
                  Built on established expertise—not from scratch.
                </h3>
                <p className="mt-4 font-display text-sm font-semibold leading-relaxed text-navy-950">
                  A new entity. An established heritage. Proven expertise. A
                  shared global vision.
                </p>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-ink-600 sm:text-base lg:col-span-7">
                <p>
                  Disruptive Solutions is not an isolated startup or a business
                  built from scratch. It represents the natural continuation of{" "}
                  <strong className="font-semibold text-ink-950">
                    ISTERLAB
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-ink-950">IITS</strong>,
                  now{" "}
                  <strong className="font-semibold text-ink-950">
                    Synergy AI Solutions
                  </strong>
                  , drawing upon their established technical expertise,
                  international experience, customer references and proven
                  operational methodologies.
                </p>
                <p>
                  Established in Sri Lanka, Disruptive Solutions extends this
                  foundation by providing highly skilled, cost-competitive and
                  scalable resources, supported by a high-availability global
                  service delivery model.
                </p>
                <p>
                  Under the technological and strategic leadership of Synergy AI
                  Solutions, Disruptive Solutions contributes to the
                  group&rsquo;s international expansion, software engineering,
                  artificial intelligence, digital transformation and outsourced
                  operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-paper-200 bg-navy-950 py-14 text-paper-50 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent-400">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                International Branches
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold text-paper-50 sm:text-3xl">
                Serving clients across seven countries.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Headquartered in Sri Lanka with branches across Europe, the Middle
              East and Africa.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {BRANCH_LOCATIONS.map((branch) => (
              <div
                key={branch.country}
                className={`rounded-xl border p-4 ${
                  branch.isHq
                    ? "border-accent-400/40 bg-accent-400/10"
                    : "border-white/10 bg-navy-900/80"
                }`}
              >
                <p className="font-display text-sm font-semibold text-paper-50">
                  {branch.country}
                </p>
                <p
                  className={`mt-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                    branch.isHq ? "text-accent-300" : "text-slate-400"
                  }`}
                >
                  {branch.region}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-paper-200 bg-paper-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              What Guides Our Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink-950">
              Five commitments behind every project.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-paper-200 border-y border-paper-200 bg-white px-6 sm:px-8 rounded-xl border">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-5">
                  <span className="font-mono text-xs font-medium text-accent-700">
                    {pillar.number}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-ink-950">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-600 sm:text-base md:col-span-7 md:pt-5">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy-950 px-5 py-2.5 text-sm font-medium text-paper-50 transition-colors hover:bg-navy-800"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/approach"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-paper-300 bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:border-ink-950/30"
            >
              See Our Approach
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
