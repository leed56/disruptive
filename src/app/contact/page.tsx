import type { Metadata } from "next";
import { Check, Globe2, Mail } from "lucide-react";
import { BRANCH_LOCATIONS, SITE_CONFIG, buildAbsoluteUrl } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Disruptive Solutions what you want to build, improve or automate. Send a project enquiry to discuss custom software, AI applications or system modernization.",
  alternates: {
    canonical: buildAbsoluteUrl("/contact"),
  },
  openGraph: {
    title: "Contact | Disruptive Solutions",
    description:
      "Tell us what you’re working on. Start a conversation about custom software, AI integration or business automation.",
    url: buildAbsoluteUrl("/contact"),
  },
};

interface ContactPageProps {
  searchParams: Promise<{ topic?: string }>;
}

const NEXT_STEPS = [
  "We review your enquiry and understand the operational context.",
  "We follow up with clarifying questions or arrange a focused consultation.",
  "If there is a good fit, we prepare a clear scope, plan and commercial proposal.",
] as const;

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { topic } = await searchParams;

  return (
    <section className="bg-paper-50 pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              Contact
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-5xl">
              Tell us what you’re working on.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Whether you have a detailed brief or an early operational problem
              that needs structure, share the essentials and we will help you
              define the next step.
            </p>

            <div className="mt-7 rounded-xl border border-paper-200 bg-white p-5">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                Direct Email
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-ink-950 transition-colors hover:text-accent-700"
              >
                <Mail className="h-4 w-4 text-accent-600" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>

              <div className="mt-4 border-t border-paper-200 pt-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                  <Globe2 className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                  Branches
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {BRANCH_LOCATIONS.map((branch) => (
                    <span
                      key={branch.country}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        branch.isHq
                          ? "bg-navy-950 text-paper-50"
                          : "bg-paper-100 text-ink-800"
                      }`}
                    >
                      {branch.country}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-paper-200 bg-white p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-950">
                What happens after you send an enquiry
              </h2>
              <ol className="mt-4 space-y-3.5">
                {NEXT_STEPS.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-600"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-100 font-mono text-[11px] font-semibold text-accent-700">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-xl border border-paper-200 bg-paper-100 p-6">
              <h2 className="text-sm font-semibold text-ink-950">
                Helpful context to include
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-600">
                <li className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>Who will use the software (staff, customers or both)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>Any existing tools, spreadsheets or systems involved</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>Whether you want to start with a smaller first phase</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialTopic={topic} />
          </div>
        </div>
      </div>
    </section>
  );
}
