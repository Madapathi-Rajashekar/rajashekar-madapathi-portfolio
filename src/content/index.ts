import { en } from "./en";
import { de } from "./de";
import { fr } from "./fr";
import { DEFAULT_LOCALE, LOCALES, type Dictionary, type Locale } from "./types";

const DICTIONARIES: Record<Locale, Dictionary> = { en, de, fr };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: string): Dictionary {
  return DICTIONARIES[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

export function getCase(locale: string, slug: string) {
  const dict = getDictionary(locale);
  const i = dict.cases.findIndex((c) => c.slug === slug);
  if (i === -1) return null;
  return {
    current: dict.cases[i],
    prev: i > 0 ? dict.cases[i - 1] : dict.cases[dict.cases.length - 1],
    next: i < dict.cases.length - 1 ? dict.cases[i + 1] : dict.cases[0],
  };
}

export { LOCALES, DEFAULT_LOCALE };
export type { Dictionary, Locale };
