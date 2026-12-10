import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  headline?: string;
  supportingText?: string;
  buttonLabel?: string;
  href?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  headline = "Have an idea—or a system that needs to work better?",
  supportingText = "Tell us what you want to build, improve or automate. We’ll help you define the next step.",
  buttonLabel = "Let’s Discuss Your Project",
  href = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className="bg-navy-950 surface-grid-dark border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-400">
            Start a Conversation
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-paper-50 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            {headline}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {supportingText}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={href}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-300"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-paper-50 transition-colors hover:border-white/40 hover:bg-white/5"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
