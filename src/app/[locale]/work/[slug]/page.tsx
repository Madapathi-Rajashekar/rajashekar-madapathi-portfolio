import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCase, getDictionary } from "@/content";
import { LOCALES, type Block, type Locale, type OutcomeKind } from "@/content/types";
import { en } from "@/content/en";
import Reveal from "@/components/Reveal";
import CaseVisual from "@/components/visuals/CaseVisual";
import { ArrowLink, Container, FactGrid, StatusPill } from "@/components/ui";
import { PROFILE } from "@/lib/profile";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    en.cases.map((c) => ({ locale, slug: c.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = getCase(locale, slug);
  if (!found) return {};
  return {
    title: found.current.title,
    description: found.current.subtitle,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: Object.fromEntries(
        LOCALES.map((l) => [l, `/${l}/work/${slug}`]),
      ),
    },
    openGraph: {
      title: found.current.title,
      description: found.current.subtitle,
      type: "article",
    },
  };
}

const OUTCOME_TONE: Record<OutcomeKind, string> = {
  measured: "text-accent border-accent/45",
  target: "text-ink-2 border-rule-2",
  qualitative: "text-ink-2 border-rule-2",
  open: "text-muted border-rule-2",
};

function Blocks({
  blocks,
  labels,
}: {
  blocks: Block[];
  labels: {
    decision: string;
    why: string;
    tradeoff: string;
    outcomes: Record<OutcomeKind, string>;
  };
}) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        if (block.kind === "p") {
          return (
            <div key={i} className="prose-body">
              <p>{block.text}</p>
            </div>
          );
        }

        if (block.kind === "list") {
          return (
            <ul key={i} className="space-y-3">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[16px] leading-[1.7] text-ink-2"
                >
                  <span
                    aria-hidden
                    className="mt-[11px] h-px w-4 shrink-0 bg-rule-2"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.kind === "note") {
          return (
            <aside
              key={i}
              className="border-l-2 border-accent bg-accent-soft/50 py-4 pl-5 pr-5"
            >
              <p className="text-[15px] leading-[1.68] text-ink-2">
                {block.text}
              </p>
            </aside>
          );
        }

        if (block.kind === "outcomes") {
          return (
            <ul key={i} className="space-y-4">
              {block.rows.map((row, j) => (
                <li key={j} className="border-t border-rule pt-4">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${OUTCOME_TONE[row.kind]}`}
                  >
                    {labels.outcomes[row.kind]}
                  </span>
                  <p className="mt-2.5 text-[16px] leading-[1.7] text-ink-2">
                    {row.text}
                  </p>
                </li>
              ))}
            </ul>
          );
        }

        // decisions
        return (
          <div key={i} className="border-t border-rule">
            {block.rows.map((row, j) => (
              <div
                key={j}
                className="grid gap-x-8 gap-y-3 border-b border-rule py-6 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <p className="label">{labels.decision}</p>
                  <p className="mt-2 text-[16.5px] leading-[1.45] text-ink display">
                    {row.decision}
                  </p>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <p className="label">{labels.why}</p>
                    <p className="mt-2 text-[15px] leading-[1.68] text-ink-2">
                      {row.why}
                    </p>
                  </div>
                  <div>
                    <p className="label">{labels.tradeoff}</p>
                    <p className="mt-2 text-[15px] leading-[1.68] text-muted">
                      {row.tradeoff}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const found = getCase(locale, slug);
  if (!found) notFound();

  const dict = getDictionary(locale);
  const l = locale as Locale;
  const c = found.current;

  const labels = {
    decision: dict.common.decisionTable.decision,
    why: dict.common.decisionTable.why,
    tradeoff: dict.common.decisionTable.tradeoff,
    outcomes: dict.common.outcomeLabels,
  };

  return (
    <article>
      {/* ---------------------------------------------------------- hero */}
      <header className="pt-10 pb-12 sm:pt-16 sm:pb-16">
        <Container>
          <Link
            href={`/${l}/work`}
            className="ulink text-[13px] text-muted transition-colors duration-300 hover:text-ink"
          >
            ← {dict.common.backToWork}
          </Link>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="label">
              {c.index} · {c.eyebrow}
            </span>
            <StatusPill status={c.status} tone={c.statusTone} />
          </div>

          <h1 className="display mt-5 max-w-[19ch] text-[40px] leading-[1.0] sm:text-[64px] lg:text-[78px]">
            {c.title}
          </h1>

          <p className="mt-7 max-w-[60ch] text-[17px] leading-[1.7] text-ink-2 sm:text-[19px]">
            {c.subtitle}
          </p>

          <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-rule pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: dict.common.role, v: c.role },
              { k: dict.common.context, v: c.org },
              { k: dict.common.period, v: c.period },
              { k: dict.common.status, v: c.status },
            ].map((row) => (
              <div key={row.k}>
                <dt className="label">{row.k}</dt>
                <dd className="mt-2 text-[14.5px] leading-[1.55] text-ink-2">
                  {row.v}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      {/* -------------------------------------------------------- visual */}
      <section className="pb-14 sm:pb-20">
        <Container>
          <Reveal>
            <figure>
              <div className="overflow-hidden border border-rule bg-paper">
                <div className="min-w-0 overflow-x-auto">
                  <div className="min-w-[640px] p-2 sm:p-4">
                    <CaseVisual name={c.visual} />
                  </div>
                </div>
              </div>
              <figcaption className="mt-3 flex flex-col gap-1 text-[13px] leading-[1.6] text-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="max-w-[70ch]">{c.visualCaption}</span>
                <span className="label shrink-0">
                  {dict.common.illustrative}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* --------------------------------------------------------- facts */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <Reveal>
            <FactGrid facts={c.facts} />
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------ sections */}
      <section className="pb-8">
        <Container>
          {c.sections.map((section, i) => (
            <Reveal key={section.id}>
              <div className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-10 sm:py-12">
                <div className="md:col-span-3">
                  <h2 className="label sticky top-24">
                    {String(i + 1).padStart(2, "0")} · {section.label}
                  </h2>
                </div>
                <div className="md:col-span-9 max-w-[70ch]">
                  <Blocks blocks={section.blocks} labels={labels} />
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* --------------------------------------------------------- stack */}
      <section className="py-10">
        <Container>
          <Reveal>
            <div className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-10">
              <h2 className="label md:col-span-3">{dict.common.stack}</h2>
              <div className="md:col-span-9 grid gap-8 sm:grid-cols-3">
                {c.stack.map((group) => (
                  <div key={group.group}>
                    <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                      {group.group}
                    </h3>
                    <ul className="mt-3 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="text-[14px] text-muted">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ----------------------------------------------- confidentiality */}
      <section className="pb-14">
        <Container>
          <Reveal>
            <div className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-10">
              <h2 className="label md:col-span-3">
                {dict.common.confidentialityTitle}
              </h2>
              <div className="md:col-span-9 max-w-[70ch]">
                <p className="text-[15px] leading-[1.7] text-muted">
                  {dict.common.confidentialityBody}
                </p>
                <p className="mt-4">
                  <ArrowLink href={`mailto:${PROFILE.email}`} external>
                    {dict.common.onRequest}
                  </ArrowLink>
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ----------------------------------------------------------- nav */}
      <nav className="border-t border-rule">
        <Container>
          <div className="grid gap-px sm:grid-cols-2">
            <Link
              href={`/${l}/work/${found.prev.slug}`}
              className="group py-10 pr-6 transition-colors duration-500 hover:bg-paper-2/70 sm:py-12"
            >
              <span className="label">← {dict.common.prevCase}</span>
              <p className="display mt-3 text-[24px] leading-tight transition-colors duration-300 group-hover:text-accent sm:text-[30px]">
                {found.prev.title}
              </p>
            </Link>
            <Link
              href={`/${l}/work/${found.next.slug}`}
              className="group border-t border-rule py-10 transition-colors duration-500 hover:bg-paper-2/70 sm:border-t-0 sm:border-l sm:py-12 sm:pl-8 sm:text-right"
            >
              <span className="label">{dict.common.nextCase} →</span>
              <p className="display mt-3 text-[24px] leading-tight transition-colors duration-300 group-hover:text-accent sm:text-[30px]">
                {found.next.title}
              </p>
            </Link>
          </div>
        </Container>
      </nav>
    </article>
  );
}
