import type { MetadataRoute } from "next";
import { en } from "@/content/en";
import { LOCALES } from "@/content/types";
import { PROFILE } from "@/lib/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PROFILE.siteUrl;
  const paths = ["", "/work", "/about", "/contact", ...en.cases.map((c) => `/work/${c.slug}`)];

  return LOCALES.flatMap((locale) =>
    paths.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/work/") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${base}/${l}${path}`]),
        ),
      },
    })),
  );
}
