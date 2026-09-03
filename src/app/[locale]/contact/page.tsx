import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { PROFILE } from "@/lib/profile";
import Reveal from "@/components/Reveal";
import { Container } from "@/components/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.contact.title, description: dict.contact.lede };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  const rows = [
    {
      label: dict.contact.emailLabel,
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      note: undefined as string | undefined,
      external: true,
      download: undefined as string | undefined,
    },
    {
      label: dict.contact.linkedinLabel,
      value: PROFILE.linkedinHandle,
      href: PROFILE.linkedin,
      note: undefined,
      external: true,
      download: undefined,
    },
    {
      label: dict.contact.cvLabel,
      value: PROFILE.cvFileName,
      href: PROFILE.cvPath,
      note: dict.contact.cvNote,
      external: false,
      download: PROFILE.cvFileName,
    },
  ];

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-24 sm:pb-16">
        <Container>
          <Reveal>
            <p className="label">{dict.nav.contact}</p>
            <h1 className="display mt-6 text-[44px] leading-[0.98] sm:text-[72px] lg:text-[86px]">
              {dict.contact.title}
            </h1>
            <p className="mt-7 max-w-[54ch] text-[18px] leading-[1.65] text-ink-2">
              {dict.contact.lede}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-14">
        <Container>
          <ul className="border-t border-rule">
            {rows.map((row, i) => (
              <Reveal as="li" key={row.label} delay={i * 70}>
                <a
                  href={row.href}
                  download={row.download}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="group grid gap-2 border-b border-rule py-7 transition-colors duration-500 hover:bg-paper-2/70 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="label md:col-span-3">{row.label}</span>
                  <span className="md:col-span-7">
                    <span className="display block text-[24px] leading-tight transition-colors duration-300 group-hover:text-accent sm:text-[30px] break-words">
                      {row.value}
                    </span>
                    {row.note ? (
                      <span className="mt-1.5 block text-[13.5px] text-muted">
                        {row.note}
                      </span>
                    ) : null}
                  </span>
                  <span
                    aria-hidden
                    className="case-arrow text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent md:col-span-2 md:text-right"
                  >
                    {row.download ? "↓" : "↗"}
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal as="li" delay={210}>
              <div className="grid gap-2 border-b border-rule py-7 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="label md:col-span-3">
                  {dict.contact.locationLabel}
                </span>
                <span className="md:col-span-9 display text-[24px] leading-tight sm:text-[30px]">
                  {dict.contact.locationValue}
                </span>
              </div>
            </Reveal>
          </ul>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <Reveal>
            <div className="grid gap-8 border-t border-rule pt-10 md:grid-cols-12 md:gap-10">
              <h2 className="label md:col-span-3">
                {dict.contact.lookingTitle}
              </h2>
              <div className="md:col-span-9">
                <p className="max-w-[62ch] text-[16px] leading-[1.72] text-ink-2">
                  {dict.contact.lookingLede}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {dict.contact.looking.map((role) => (
                    <li
                      key={role}
                      className="rounded-full border border-rule-2 bg-paper-2 px-4 py-1.5 text-[13.5px] text-ink-2"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 max-w-[62ch] border-l-2 border-rule-2 pl-5 text-[14.5px] leading-[1.7] text-muted">
                  {dict.contact.responseNote}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
