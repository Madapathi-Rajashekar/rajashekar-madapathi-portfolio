import type { Metadata } from "next";
import { getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import Reveal from "@/components/Reveal";
import CaseIndex from "@/components/CaseIndex";
import ShippedGrid from "@/components/ShippedGrid";
import { Container, SectionHead } from "@/components/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.work.title, description: dict.work.lede };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const l = locale as Locale;

  return (
    <>
      <section className="pt-14 pb-10 sm:pt-24 sm:pb-14">
        <Container>
          <Reveal>
            <p className="label">{dict.nav.work}</p>
            <h1 className="display mt-6 text-[44px] leading-[0.98] sm:text-[72px] lg:text-[86px]">
              {dict.work.title}
            </h1>
            <p className="mt-7 max-w-[62ch] text-[17px] leading-[1.72] text-ink-2">
              {dict.work.lede}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <CaseIndex
            cases={dict.cases}
            locale={l}
            readLabel={dict.common.readCase}
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHead
              label="Supporting"
              title={dict.work.shippedTitle}
              lede={dict.work.shippedLede}
            />
          </Reveal>
          <div className="mt-12">
            <ShippedGrid items={dict.shipped} />
          </div>
        </Container>
      </section>
    </>
  );
}
