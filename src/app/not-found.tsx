import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-paper-50 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
          404 &middot; Page Not Found
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-ink-950 sm:text-4xl">
          The page you are looking for could not be found.
        </h1>
        <p className="mt-4 text-base text-ink-600">
          It may have moved, or the address may be incorrect.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy-950 px-5 py-2.5 text-sm font-medium text-paper-50 transition-colors hover:bg-navy-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center rounded-md border border-paper-300 bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:border-ink-950/30"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
