import { getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import { PROFILE } from "@/lib/profile";
import Reveal from "@/components/Reveal";
import CaseIndex from "@/components/CaseIndex";
import ShippedGrid from "@/components/ShippedGrid";
import { ArrowLink, Container, FactGrid, SectionHead } from "@/components/ui";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const l = locale as Locale;

  return (
    <>
      {/* ---------------------------------------------------------- hero */}
      <section className="pt-14 pb-20 sm:pt-24 sm:pb-28">
        <Container>
          <Reveal>
            <p className="label flex items-center gap-2.5">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              {dict.home.eyebrow}
            </p>
          </Reveal>

          <h1 className="display mt-7 text-[46px] leading-[0.98] sm:text-[76px] lg:text-[96px]">
            {dict.home.headline.map((line, i) => (
              <Reveal key={line} delay={80 + i * 90}>
                <span className="block">
                  {i === dict.home.headline.length - 1 ? (
                    <span className="text-accent">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </Reveal>
            ))}
          </h1>

          <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7 lg:col-span-6">
              <Reveal delay={420}>
                <p className="text-[17px] leading-[1.72] text-ink-2 sm:text-[18px]">
                  {dict.home.lede}
                </p>
              </Reveal>
              <Reveal delay={500}>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <ArrowLink href={`/${l}/work`}>
                    {dict.home.ctaPrimary}
                  </ArrowLink>
                  <ArrowLink
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFileName}
                  >
                    {dict.home.ctaSecondary}
                  </ArrowLink>
                </div>
              </Reveal>
            </div>

            <Reveal delay={560} className="md:col-span-4 md:col-start-9">
              <dl className="divide-y divide-rule border-y border-rule">
                <div className="py-4">
                  <dt className="label">{dict.contact.lookingTitle}</dt>
                  <dd className="mt-2.5 space-y-1">
                    {dict.contact.looking.slice(0, 3).map((role) => (
                      <p key={role} className="text-[13.5px] leading-[1.5] text-ink-2">
                        {role}
                      </p>
                    ))}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="label">{dict.contact.locationLabel}</dt>
                  <dd className="mt-2.5 text-[13.5px] leading-[1.5] text-ink-2">
                    {dict.contact.locationValue}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="label">{dict.about.languagesTitle}</dt>
                  <dd className="mt-2.5 text-[13.5px] leading-[1.5] text-ink-2">
                    {dict.about.languages
                      .slice(0, 2)
                      .map((lang) => `${lang.name} ${lang.level.split(",")[0]}`)
                      .join(" · ")}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={560}>
            <div className="mt-16 sm:mt-20">
              <FactGrid facts={dict.home.quickFacts} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* -------------------------------------------------------- pattern */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHead
              label="01 · Method"
              title={dict.home.patternTitle}
              lede={dict.home.patternLede}
            />
          </Reveal>

          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.pattern.map((p, i) => (
              <Reveal
                as="li"
                key={p.step}
                delay={i * 70}
                className="bg-paper p-6 sm:p-7"
              >
                <span className="label">{p.step}</span>
                <h3 className="display mt-4 text-[22px] leading-[1.15]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-muted">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ----------------------------------------------------------- work */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHead
              label="02 · Selected work"
              title={dict.home.workTitle}
              lede={dict.home.workLede}
            />
          </Reveal>
          <div className="mt-12">
            <CaseIndex
              cases={dict.cases}
              locale={l}
              readLabel={dict.common.readCase}
            />
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------- capabilities */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHead
              label="03 · Capabilities"
              title={dict.home.capabilitiesTitle}
              lede={dict.home.capabilitiesLede}
            />
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {dict.home.capabilities.map((group, i) => (
              <Reveal key={group.group} delay={i * 80}>
                <h3 className="border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                  {group.group}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] leading-[1.6] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- shipped */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHead
              label="04 · Also shipped"
              title={dict.home.shippedTitle}
              lede={dict.home.shippedLede}
            />
          </Reveal>
          <div className="mt-12">
            <ShippedGrid items={dict.shipped} />
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- closing */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="border-t border-rule pt-10 md:grid md:grid-cols-12 md:gap-8">
              <div className="md:col-span-8">
                <h2 className="display text-[32px] leading-[1.05] sm:text-[46px] lg:text-[54px] max-w-[20ch]">
                  {dict.home.closingTitle}
                </h2>
                <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.72] text-muted">
                  {dict.home.closingText}
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 md:col-span-4 md:mt-0 md:items-end md:self-end">
                <ArrowLink href={`mailto:${PROFILE.email}`} external>
                  {PROFILE.email}
                </ArrowLink>
                <ArrowLink href={PROFILE.linkedin} external>
                  {dict.common.linkedin}
                </ArrowLink>
                <ArrowLink href={PROFILE.cvPath} download={PROFILE.cvFileName}>
                  {dict.common.downloadCv}
                </ArrowLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
