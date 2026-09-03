import type { Metadata } from "next";
import { Inter, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getDictionary, isLocale } from "@/content";
import { LOCALES } from "@/content/types";
import { PROFILE } from "@/lib/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(PROFILE.siteUrl),
    title: {
      default: `${dict.meta.siteName} · ${dict.meta.tagline}`,
      template: `%s · ${dict.meta.siteName}`,
    },
    description: dict.meta.description,
    applicationName: dict.meta.siteName,
    authors: [{ name: PROFILE.name, url: PROFILE.linkedin }],
    creator: PROFILE.name,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      title: `${dict.meta.siteName} · ${dict.meta.tagline}`,
      description: dict.meta.description,
      url: `/${locale}`,
      locale,
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.meta.siteName} · ${dict.meta.tagline}`,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: dict.meta.tagline,
    description: dict.meta.description,
    email: `mailto:${PROFILE.email}`,
    url: PROFILE.siteUrl,
    sameAs: [PROFILE.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: PROFILE.city,
      addressCountry: "DE",
    },
    knowsLanguage: ["en", "de", "te", "hi"],
  };

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        <SiteHeader locale={locale} nav={dict.nav} cvLabel={dict.nav.cv} />
        <main id="main">{children}</main>
        <SiteFooter locale={locale} dict={dict} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
