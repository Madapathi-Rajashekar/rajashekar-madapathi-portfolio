"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/content/types";
import { LOCALE_NAMES } from "@/content/types";

export default function LanguageSwitcher({
  locale,
  label,
  className = "",
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() || `/${locale}`;

  const pathFor = (target: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    segments[0] = target;
    return `/${segments.join("/")}`;
  };

  return (
    <div
      className={`flex items-center gap-px ${className}`}
      role="group"
      aria-label={label}
    >
      {LOCALES.map((code, i) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={pathFor(code)}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            aria-label={LOCALE_NAMES[code].long}
            className={[
              "font-mono text-[11px] tracking-[0.12em] uppercase px-2.5 py-1.5 transition-colors duration-300",
              i === 0 ? "rounded-l-full" : "",
              i === LOCALES.length - 1 ? "rounded-r-full" : "",
              active
                ? "bg-ink text-paper"
                : "bg-paper-2 text-muted hover:text-ink hover:bg-rule/70",
            ].join(" ")}
          >
            {LOCALE_NAMES[code].short}
          </Link>
        );
      })}
    </div>
  );
}
