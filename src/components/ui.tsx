import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1180px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHead({
  label,
  title,
  lede,
}: {
  label: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="grid gap-6 border-t border-rule pt-6 md:grid-cols-12">
      <p className="label md:col-span-3 md:pt-2">{label}</p>
      <div className="md:col-span-9">
        <h2 className="display text-[30px] sm:text-[40px] lg:text-[46px] max-w-[22ch]">
          {title}
        </h2>
        {lede ? (
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.7] text-muted">
            {lede}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function StatusPill({
  status,
  tone,
}: {
  status: string;
  tone: "live" | "prototype" | "research";
}) {
  const styles: Record<typeof tone, string> = {
    live: "text-accent border-accent/40 bg-accent-soft",
    prototype: "text-ink-2 border-rule-2 bg-paper-2",
    research: "text-ink-2 border-rule-2 bg-paper-2",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${styles[tone]}`}
    >
      {tone === "live" ? (
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      ) : null}
      {status}
    </span>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
  download,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: string;
}) {
  const className =
    "group inline-flex items-center gap-2 text-[15px] text-ink transition-colors duration-300 hover:text-accent";
  const inner = (
    <>
      <span className="ulink">{children}</span>
      <span
        aria-hidden
        className="case-arrow inline-block text-[13px] text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
      >
        {download ? "↓" : external ? "↗" : "→"}
      </span>
    </>
  );

  if (external || download) {
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export function FactGrid({
  facts,
  columns = 4,
}: {
  facts: { value: string; label: string }[];
  columns?: 3 | 4;
}) {
  return (
    <dl
      className={`grid gap-px border border-rule bg-rule sm:grid-cols-2 ${
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {facts.map((f) => (
        <div key={f.label} className="bg-paper px-5 py-6 sm:px-6 sm:py-7">
          <dt className="display text-[30px] sm:text-[36px] leading-none text-ink">
            {f.value}
          </dt>
          <dd className="mt-3 text-[13px] leading-[1.55] text-muted">
            {f.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
