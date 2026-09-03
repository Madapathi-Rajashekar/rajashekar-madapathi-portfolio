/**
 * Company marks for the experience timeline.
 *
 * Each file in /public/logos is the company's own published logo, used purely
 * to identify a former employer. Entries without a `src` fall back to a
 * typographic monogram, so the timeline stays consistent until a mark is added.
 * To add one: drop the file in /public/logos and set `src` below.
 */
export type CompanyLogo = {
  src?: string;
  /** Intrinsic aspect ratio, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
  monogram: string;
  /** Some marks are near-white or very light and need a tinted plate. */
  plate?: boolean;
};

export const LOGOS: Record<string, CompanyLogo> = {
  upway: { src: "/logos/upway.png", width: 2464, height: 1109, monogram: "U" },
  cosvyn: { width: 0, height: 0, monogram: "C" },
  eisenwolf: { width: 0, height: 0, monogram: "E" },
  jpmorganchase: {
    src: "/logos/jpmorganchase.svg",
    width: 300,
    height: 60,
    monogram: "JP",
  },
  techmahindra: {
    src: "/logos/techmahindra.png",
    width: 1280,
    height: 350,
    monogram: "TM",
  },
  anoos: { src: "/logos/anoos.png", width: 192, height: 192, monogram: "A" },
};
