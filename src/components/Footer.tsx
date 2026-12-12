import Link from "next/link";
import { MAIN_NAV, SITE_CONFIG } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { Wordmark } from "@/components/Wordmark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-5">
            <Wordmark variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A strategic offshore resource and service delivery center
              established through the ISTERLAB GROUP initiative, operating under
              the leadership of Synergy AI Solutions.
            </p>
            <p className="mt-4 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-accent-400 transition-colors hover:text-accent-300"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="mt-4 text-xs font-medium tracking-wide uppercase text-slate-500">
              AI Applications &bull; Custom Software &bull; Business Automation
            </p>
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p className="text-slate-500">
            Sri Lanka &middot; France &middot; Saudi Arabia &middot; Kuwait
            &middot; Morocco &middot; South Africa &middot; Turkey
          </p>
        </div>
      </div>
    </footer>
  );
}
