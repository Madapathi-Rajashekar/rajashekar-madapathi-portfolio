import Link from "next/link";
import Reveal from "./Reveal";
import { StatusPill } from "./ui";
import type { CaseStudy, Locale } from "@/content/types";

export default function CaseIndex({
  cases,
  locale,
  readLabel,
}: {
  cases: CaseStudy[];
  locale: Locale;
  readLabel: string;
}) {
  return (
    <ol className="border-t border-rule">
      {cases.map((c, i) => (
        <Reveal as="li" key={c.slug} delay={i * 60}>
          <Link
            href={`/${locale}/work/${c.slug}`}
            className="case-row group block border-b border-rule py-8 transition-colors duration-500 hover:bg-paper-2/70 sm:py-10"
          >
            <div className="grid gap-4 md:grid-cols-12 md:items-baseline">
              <span className="label md:col-span-1">{c.index}</span>

              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="label !text-muted">{c.eyebrow}</p>
                  <StatusPill status={c.status} tone={c.statusTone} />
                </div>
                <h3 className="display mt-3 text-[28px] leading-[1.06] transition-colors duration-300 group-hover:text-accent sm:text-[38px] lg:text-[44px]">
                  {c.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="max-w-[42ch] text-[14.5px] leading-[1.65] text-muted">
                  {c.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] text-ink">
                  <span className="ulink">{readLabel}</span>
                  <span
                    aria-hidden
                    className="case-arrow text-faint group-hover:text-accent"
                  >
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}
