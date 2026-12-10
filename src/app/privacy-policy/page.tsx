import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, buildAbsoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.legalName} (${SITE_CONFIG.domain}), explaining how enquiry information is collected, used and protected.`,
  alternates: {
    canonical: buildAbsoluteUrl("/privacy-policy"),
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `How ${SITE_CONFIG.legalName} handles information submitted through ${SITE_CONFIG.domain}.`,
    url: buildAbsoluteUrl("/privacy-policy"),
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-paper-50 pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
          Legal
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-ink-950">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-ink-500">
          Applies to {SITE_CONFIG.legalName} ({SITE_CONFIG.domain})
        </p>

        <div className="mt-10 space-y-8 rounded-xl border border-paper-200 bg-white p-7 text-sm leading-relaxed text-ink-600 sm:p-10 sm:text-base">
          <div>
            <h2 className="text-lg font-semibold text-ink-950">
              1. Information we collect
            </h2>
            <p className="mt-2.5">
              When you submit a project enquiry through our website, we collect
              the information you choose to provide: your name, email address,
              project category and project description, as well as optional
              company name and phone or WhatsApp details.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-950">
              2. How we use your information
            </h2>
            <p className="mt-2.5">
              We use the details you submit solely to review your enquiry,
              communicate with you about your request, arrange consultations and
              prepare project proposals. We do not sell, rent or trade your
              personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-950">
              3. Data handling and third-party processors
            </h2>
            <p className="mt-2.5">
              Enquiry submissions are processed server-side and may be routed
              through configured email or business communication infrastructure
              used to receive and manage client enquiries. We take reasonable
              technical and organizational measures to protect submitted
              information against unauthorized access or disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-950">
              4. Retention
            </h2>
            <p className="mt-2.5">
              We retain enquiry correspondence for as long as necessary to
              respond to your request, manage potential or active client
              engagements, and meet applicable legal or accounting obligations.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-950">
              5. Your requests and updates
            </h2>
            <p className="mt-2.5">
              You may request access to, correction of, or deletion of personal
              information you have submitted through this website by emailing{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-accent-700 underline underline-offset-2 hover:text-ink-950"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or reaching out via our{" "}
              <Link
                href="/contact"
                className="font-medium text-accent-700 underline underline-offset-2 hover:text-ink-950"
              >
                Contact page
              </Link>
              . We may update this policy from time to time to reflect changes
              in our practices or legal requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
