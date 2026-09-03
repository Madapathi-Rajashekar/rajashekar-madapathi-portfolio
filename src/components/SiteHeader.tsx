"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { PROFILE } from "@/lib/profile";
import type { Dictionary, Locale } from "@/content/types";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getScrolled = () => window.scrollY > 12;
const getScrolledOnServer = () => false;

export default function SiteHeader({
  locale,
  nav,
  cvLabel,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  cvLabel: string;
}) {
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    getScrolledOnServer,
  );

  // Close the mobile menu on navigation, adjusting state during render rather
  // than in an effect (the pattern React recommends for derived resets).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: `/${locale}/work`, label: nav.work },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:text-sm"
      >
        {nav.skipToContent}
      </a>

      <header
        className={[
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-paper/85 backdrop-blur-md border-b border-rule"
            : "bg-transparent border-b border-transparent",
        ].join(" ")}
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
            <Link
              href={`/${locale}`}
              className="group flex items-baseline gap-2.5 shrink-0"
            >
              <span className="display text-[19px] sm:text-[21px]">
                {PROFILE.name}
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8" aria-label="Main">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={[
                    "ulink text-[14px] tracking-tight transition-colors duration-300",
                    isActive(l.href)
                      ? "text-ink [background-size:100%_1px]"
                      : "text-muted hover:text-ink",
                  ].join(" ")}
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="text-[14px] tracking-tight text-muted hover:text-ink transition-colors duration-300 ulink"
              >
                {cvLabel}
              </a>
              <LanguageSwitcher locale={locale} label={nav.language} />
            </nav>

            <div className="flex items-center gap-3 md:hidden">
              <LanguageSwitcher locale={locale} label={nav.language} />
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="relative h-9 w-9 -mr-1.5 grid place-items-center"
              >
                <span className="sr-only">{open ? nav.close : nav.menu}</span>
                <span
                  aria-hidden
                  className={[
                    "absolute h-px w-5 bg-ink transition-all duration-300",
                    open ? "rotate-45" : "-translate-y-[3.5px]",
                  ].join(" ")}
                />
                <span
                  aria-hidden
                  className={[
                    "absolute h-px w-5 bg-ink transition-all duration-300",
                    open ? "-rotate-45" : "translate-y-[3.5px]",
                  ].join(" ")}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 top-16 z-40 bg-paper md:hidden"
      >
        <nav className="mx-auto max-w-[1180px] px-5 pt-6" aria-label="Mobile">
          <ul className="divide-y divide-rule border-y border-rule">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between py-5 display text-[30px]"
                >
                  {l.label}
                  <span aria-hidden className="text-faint text-lg">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="flex items-center justify-between py-5 display text-[30px]"
              >
                {cvLabel}
                <span aria-hidden className="text-faint text-lg">
                  ↓
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
