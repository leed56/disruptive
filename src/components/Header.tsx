"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MAIN_NAV } from "@/lib/site";
import { Wordmark } from "@/components/Wordmark";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute =
    pathname === "/" ||
    (pathname.startsWith("/services/") && pathname !== "/services");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const useDarkSurface = isDarkHeroRoute && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full transition-colors duration-200 ${
        useDarkSurface
          ? "bg-navy-950/80 border-b border-white/10"
          : "bg-paper-50/95 border-b border-paper-200 shadow-[0_1px_2px_rgba(9,17,32,0.04)]"
      } backdrop-blur-md`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Wordmark variant={useDarkSurface ? "dark" : "light"} />

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {MAIN_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  useDarkSurface
                    ? active
                      ? "text-white bg-white/10"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                    : active
                      ? "text-ink-950 bg-paper-200/70"
                      : "text-ink-600 hover:text-ink-950 hover:bg-paper-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              useDarkSurface
                ? "bg-accent-400 text-navy-950 hover:bg-accent-300"
                : "bg-navy-950 text-paper-50 hover:bg-navy-800"
            }`}
          >
            Discuss Your Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-md md:hidden transition-colors ${
            useDarkSurface
              ? "text-paper-50 hover:bg-white/10"
              : "text-ink-950 hover:bg-paper-100"
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-paper-200 bg-paper-50 px-5 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {MAIN_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[48px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-paper-200/80 text-ink-950"
                      : "text-ink-800 hover:bg-paper-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-paper-200">
              <Link
                href="/contact"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-navy-950 px-4 text-sm font-medium text-paper-50 hover:bg-navy-800 transition-colors"
              >
                Discuss Your Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
