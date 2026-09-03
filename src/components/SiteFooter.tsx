import Link from "next/link";
import { PROFILE } from "@/lib/profile";
import type { Dictionary, Locale } from "@/content/types";

export default function SiteFooter({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-28 border-t border-rule bg-paper-2/60">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="display text-[28px] sm:text-[34px] leading-[1.05] max-w-[15ch]">
              {dict.contact.title}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="ulink mt-4 inline-block text-[15px] text-ink break-all"
            >
              {PROFILE.email}
            </a>
            <p className="mt-2 text-[14px] text-muted">
              {dict.contact.locationValue}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label">{dict.nav.menu}</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: `/${locale}`, label: dict.nav.home },
                { href: `/${locale}/work`, label: dict.nav.work },
                { href: `/${locale}/about`, label: dict.nav.about },
                { href: `/${locale}/contact`, label: dict.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="ulink text-[14px] text-muted hover:text-ink transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label">{dict.nav.elsewhere}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ulink text-[14px] text-muted hover:text-ink transition-colors duration-300"
                >
                  {dict.common.linkedin} ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  className="ulink text-[14px] text-muted hover:text-ink transition-colors duration-300"
                >
                  {dict.common.downloadCv} ↓
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="ulink text-[14px] text-muted hover:text-ink transition-colors duration-300"
                >
                  {dict.common.email} ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            © {year} {PROFILE.name}
          </p>
          <p className="label">{dict.common.availability}</p>
        </div>
      </div>
    </footer>
  );
}
