# Rajashekar Madapathi — Product Portfolio

A product portfolio: five case studies covering problem discovery, specification,
build and honest outcomes, plus an experience timeline, a downloadable CV and
contact details. Available in English, German and French.

Live site: https://madapathi-rajashekar.vercel.app

## Technology

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, TypeScript) |
| Styling | Tailwind CSS v4, design tokens in `src/app/globals.css` |
| Content | Typed TypeScript modules, no CMS and no database |
| Localisation | Route based (`/en`, `/de`, `/fr`), one dictionary per locale |
| Rendering | Fully prerendered, 32 static pages |
| Hosting | Vercel |

Content is data, not markup. Every page reads from a `Dictionary` object defined
in `src/content/types.ts`, so all three locales are guaranteed to expose the same
shape and a missing translation is a compile error rather than a runtime gap.

## Structure

```
src/
  app/
    [locale]/            layout, home, work, work/[slug], about, contact
    sitemap.ts           per locale URLs with hreflang alternates
    robots.ts, icon.svg
  components/
    SiteHeader, SiteFooter, LanguageSwitcher
    CaseIndex, ShippedGrid, CompanyLogo, Reveal, ui
    visuals/CaseVisual   hand drawn SVG diagrams, one per case study
  content/
    types.ts             the Dictionary contract
    en.ts, de.ts, fr.ts  all site copy
  lib/
    profile.ts           name, email, LinkedIn, CV path
    logos.ts             company logo registry with monogram fallbacks
public/
  Rajashekar-Madapathi-CV.pdf
  logos/                 employer marks
```

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000, which redirects to `/en`.

```bash
npm run build   # production build and type check
npx eslint .    # lint
```

Requires Node 20 or newer. No environment variables are used, so nothing needs
configuring to run or deploy.

## Deployment

Import the repository into Vercel and accept the detected Next.js defaults. No
build command override, no environment variables, no external services.

Set `PROFILE.siteUrl` in `src/lib/profile.ts` to the production domain so that
canonical URLs, Open Graph tags and the sitemap resolve correctly.

## Editing content

- **Copy** lives in `src/content/{en,de,fr}.ts`. Edit all three, or TypeScript
  will fail the build.
- **A new case study** is an entry in the `cases` array plus a diagram in
  `src/components/visuals/CaseVisual.tsx`. Routes generate themselves.
- **A company logo** goes in `public/logos`, then gets a `src` in
  `src/lib/logos.ts`. Entries without one fall back to a typographic monogram.

## Confidentiality

The work described here was done inside a company. This repository deliberately
contains no employer source code, credentials, internal hostnames, supplier
data, customer data or colleague names.

Every interface illustration is an original SVG drawn for this site using
invented values. None is a screenshot or an export of a live system. Figures
that were targets rather than measured results are labelled as targets in the
case studies themselves.

Employer logos are used solely to identify former employers and remain the
property of their respective owners.
