# Nebiyu Elias Gemedu · Portfolio

Personal portfolio for a full-stack and AI engineer. The site leads with real,
measured evaluation numbers (retrieval recall, false-positive rate, citation
faithfulness, latency) pulled straight from the project work, instead of generic
claims.

Built with Next.js (App Router) and TypeScript, styled with Tailwind, animated
with Framer Motion, and deployed on Vercel at https://nebiyuelias.tech. No
database and no backend: the whole thing is static-deployable.

## Stack

- Next.js 14 (App Router), TypeScript strict mode
- Tailwind CSS
- Framer Motion (one orchestrated hero load sequence plus a shared scroll-reveal)
- Deployed on Vercel, Node 20

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # eslint
```

## Project layout

```
app/
  layout.tsx            root layout, fonts, metadata, theme script
  page.tsx              single-page site (hero, about, experience, projects, skills, certs, contact)
  projects/[slug]/      case study pages for the projects with `hasCaseStudy`
  opengraph-image.tsx   generated social share image
  sitemap.ts, robots.ts SEO metadata routes
  icon.svg              favicon
components/              UI and motion components (MetricsPanel is the signature piece)
data/                   all copy and numbers live here as typed modules
```

All content (projects, experience, skills, certifications, and the measured
metrics) lives in `data/`. Editing copy or numbers does not require touching a
component.

## Editing common things

- **Metrics**: `data/metrics.ts`. The hero stat strip and the evaluation panels
  on the two measured projects read from here.
- **Projects**: `data/projects.ts`. Set `featured` for a large home card and
  `hasCaseStudy` to give a project its own `/projects/[slug]` page.
- **Phone number**: off by default in `data/site.ts` (`phone: null`) to avoid
  scraper spam. Set it only if it should be public.
- **Resume**: drop a PDF in `/public` and point `resumePath` in `data/site.ts`
  at it to show a "Download resume" button. Keep the PDF's framing consistent
  with this site (no grades, no dates).
- **Certifications**: `data/certifications.ts`. Each entry links to its public
  verification page (`url`) and shows a topic photo from Unsplash (`image.id`),
  not the certificate itself.
- **Scroll line**: `components/ScrollJourneyLine.tsx` measures the sections on
  the page and zigzags between the left and right margins, so it lines up with
  the content on its own when sections change.

## Deploy to Vercel

Import the repo in Vercel; it detects Next.js and builds on every push to
`main` with no extra config. The domain `nebiyuelias.tech` is attached in the
project's Domains settings. `NEXT_PUBLIC_SITE_URL` is optional: canonical URLs,
the sitemap and Open Graph tags default to `https://nebiyuelias.tech`.

## Accessibility and performance

- Responsive down to mobile
- Visible keyboard focus states throughout
- `prefers-reduced-motion` respected: animations and smooth-scroll are cut
- `next/image` formats configured; light and dark themes with a no-flash toggle
