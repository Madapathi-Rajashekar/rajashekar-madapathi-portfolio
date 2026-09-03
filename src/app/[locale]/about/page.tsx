import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { PROFILE } from "@/lib/profile";
import Reveal from "@/components/Reveal";
import CompanyLogo from "@/components/CompanyLogo";
import { ArrowLink, Container, SectionHead } from "@/components/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.about.title, description: dict.about.lede };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-24 sm:pb-16">
        <Container>
          <Reveal>
            <p className="label">{dict.nav.about}</p>
            <h1 className="display mt-6 max-w-[16ch] text-[44px] leading-[0.98] sm:text-[72px] lg:text-[86px]">
              {dict.about.title}
            </h1>
            <p className="mt-7 max-w-[58ch] text-[18px] leading-[1.65] text-ink-2">
              {dict.about.lede}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-8 border-t border-rule pt-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-3">
              <p className="label">In short</p>
            </div>
            <div className="md:col-span-9 max-w-[70ch] prose-body">
              {dict.about.bio.map((p, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p className={i > 0 ? "mt-5" : ""}>{p}</p>
                </Reveal>
              ))}
              <Reveal delay={260}>
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  <ArrowLink href={PROFILE.cvPath} download={PROFILE.cvFileName}>
                    {dict.common.downloadCv}
                  </ArrowLink>
                  <ArrowLink href={PROFILE.linkedin} external>
                    {dict.common.linkedin}
                  </ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ timeline */}
      <section className="py-14 sm:py-16">
        <Container>
          <Reveal>
            <SectionHead label="Experience" title={dict.about.timelineTitle} />
          </Reveal>
          <ol className="mt-10 border-t border-rule">
            {dict.timeline.map((item, i) => (
              <Reveal as="li" key={`${item.org}-${item.period}`} delay={i * 50}>
                <div className="grid gap-3 border-b border-rule py-8 md:grid-cols-12 md:gap-8">
                  <p className="label md:col-span-3 md:pt-1.5">{item.period}</p>
                  <div className="md:col-span-9 flex gap-5">
                    <CompanyLogo companyKey={item.key} name={item.org} />
                    <div className="min-w-0 flex-1">
                    <h3 className="display text-[24px] leading-tight sm:text-[28px]">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-muted">
                      {item.org} · {item.place}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.lines.map((line) => (
                        <li
                          key={line}
                          className="flex gap-3 text-[14.5px] leading-[1.65] text-ink-2"
                        >
                          <span
                            aria-hidden
                            className="mt-[10px] h-px w-3.5 shrink-0 bg-rule-2"
                          />
                          <span className="max-w-[68ch]">{line}</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------------------------------------------------------- gaps */}
      <section className="py-14 sm:py-16">
        <Container>
          <Reveal>
            <SectionHead
              label="Honest"
              title={dict.about.gapsTitle}
              lede={dict.about.gapsLede}
            />
          </Reveal>
          <ul className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {dict.about.gaps.map((gap, i) => (
              <Reveal
                as="li"
                key={gap}
                delay={(i % 2) * 70}
                className="bg-paper p-6 sm:p-7"
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-[15px] leading-[1.68] text-ink-2">
                  {gap}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* --------------------------------------------- education / langs */}
      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-12 border-t border-rule pt-10 md:grid-cols-3">
            <Reveal>
              <h2 className="label">{dict.about.educationTitle}</h2>
              <ul className="mt-5 space-y-6">
                {dict.about.education.map((e) => (
                  <li key={e.title}>
                    <p className="display text-[20px] leading-tight">
                      {e.title}
                    </p>
                    <p className="mt-1.5 text-[13.5px] text-muted">{e.org}</p>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.1em] text-faint">
                      {e.period}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="label">{dict.about.languagesTitle}</h2>
              <ul className="mt-5 space-y-3">
                {dict.about.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-baseline justify-between gap-4 border-b border-rule pb-2"
                  >
                    <span className="text-[15px] text-ink">{lang.name}</span>
                    <span className="text-[13px] text-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <h2 className="label">{dict.about.authTitle}</h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-ink-2">
                {dict.about.authBody}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
