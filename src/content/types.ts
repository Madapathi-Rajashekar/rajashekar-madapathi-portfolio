export const LOCALES = ["en", "de", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_NAMES: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  de: { short: "DE", long: "Deutsch" },
  fr: { short: "FR", long: "Français" },
};

export type Fact = { value: string; label: string };

export type Decision = { decision: string; why: string; tradeoff: string };

export type OutcomeKind = "measured" | "target" | "qualitative" | "open";

export type Outcome = { kind: OutcomeKind; text: string };

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "decisions"; rows: Decision[] }
  | { kind: "outcomes"; rows: Outcome[] }
  | { kind: "note"; text: string };

export type Section = { id: string; label: string; blocks: Block[] };

export type VisualKey =
  | "atlas"
  | "identity"
  | "procurement"
  | "marketplace"
  | "pipeline";

export type CaseStudy = {
  slug: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: "live" | "prototype" | "research";
  org: string;
  period: string;
  role: string;
  visual: VisualKey;
  visualCaption: string;
  facts: Fact[];
  sections: Section[];
  stack: { group: string; items: string[] }[];
};

export type ShippedItem = {
  name: string;
  problem: string;
  decision: string;
  metrics: string[];
};

export type TimelineItem = {
  /** Stable key used to look up the company logo in src/lib/logos.ts */
  key: string;
  period: string;
  role: string;
  org: string;
  place: string;
  lines: string[];
};

export type Dictionary = {
  meta: {
    siteName: string;
    tagline: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    home: string;
    work: string;
    about: string;
    contact: string;
    cv: string;
    menu: string;
    close: string;
    language: string;
    skipToContent: string;
    elsewhere: string;
  };
  common: {
    availability: string;
    location: string;
    email: string;
    linkedin: string;
    downloadCv: string;
    readCase: string;
    allWork: string;
    nextCase: string;
    prevCase: string;
    backToWork: string;
    onRequest: string;
    role: string;
    context: string;
    status: string;
    period: string;
    stack: string;
    outcomeLabels: Record<OutcomeKind, string>;
    decisionTable: { decision: string; why: string; tradeoff: string };
    confidentialityTitle: string;
    confidentialityBody: string;
    illustrative: string;
  };
  home: {
    eyebrow: string;
    headline: string[];
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    quickFacts: Fact[];
    patternTitle: string;
    patternLede: string;
    pattern: { step: string; title: string; text: string }[];
    workTitle: string;
    workLede: string;
    capabilitiesTitle: string;
    capabilitiesLede: string;
    capabilities: { group: string; items: string[] }[];
    shippedTitle: string;
    shippedLede: string;
    closingTitle: string;
    closingText: string;
  };
  work: {
    title: string;
    lede: string;
    shippedTitle: string;
    shippedLede: string;
  };
  about: {
    title: string;
    lede: string;
    bio: string[];
    timelineTitle: string;
    gapsTitle: string;
    gapsLede: string;
    gaps: string[];
    educationTitle: string;
    education: { period: string; title: string; org: string }[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
    authTitle: string;
    authBody: string;
  };
  contact: {
    title: string;
    lede: string;
    emailLabel: string;
    linkedinLabel: string;
    cvLabel: string;
    cvNote: string;
    locationLabel: string;
    locationValue: string;
    lookingTitle: string;
    lookingLede: string;
    looking: string[];
    responseNote: string;
  };
  notFound: { title: string; body: string; cta: string };
  cases: CaseStudy[];
  shipped: ShippedItem[];
  timeline: TimelineItem[];
};
