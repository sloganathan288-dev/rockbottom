# ROCK BOTTOM — Agency Website

Official website for **ROCK BOTTOM**, a freelance digital creative agency
(India) offering web development, e-commerce, video editing and hosting /
maintenance services.

> Tagline: **We Make Your Digital Ideas Rock.**

## Tech stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`)
- **Motion** (animations) + **Lucide React** (icons)
- `next/font` for Space Grotesk / Inter / JetBrains Mono

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve production build
npm run lint    # eslint
```

Copy `.env.example` to `.env.local` to configure environment variables.

## Project structure

```text
public/images/         logo, mascot and project images (placeholders — replace!)
src/app/               pages, layout, API route, sitemap, robots, OG image
src/components/
  layout/              Navbar, Footer
  home/                Hero + homepage sections
  ui/                  Reveal, SectionHeading, buttons, forms, CTABand
src/data/              site config, services, projects, process
```

## ⚠️ Pending business details

These are intentionally **not** invented. Fill them in when available:

| Item | Where to update |
| --- | --- |
| Official brand spelling (ROCK BOTTOM vs ROCKBUTTOM) | `src/data/site.ts` + logo files |
| Real logo + mascot images | `public/images/logo/logo.png`, `public/images/mascot/mascot.png` |
| Business email | `SITE.email` in `src/data/site.ts` |
| Social media links | `SITE.socials` in `src/data/site.ts` |
| Domain / deployment URL | `NEXT_PUBLIC_SITE_URL` in `.env.local` |
| Real client projects | `src/data/projects.ts` (currently clearly-marked **concept** projects) |
| Testimonials | `src/components/home/TestimonialsSection.tsx` (honest empty state) |
| Team member names / roles | `src/app/about/page.tsx` (honest placeholder) |
| Final tagline | `SITE.tagline` in `src/data/site.ts` |

**Never present concept projects or placeholder content as real client work.**

## Contact form

`POST /api/contact` validates the enquiry, writes it to the server logs and
(forwarding) to `CONTACT_WEBHOOK_URL` if set. Email delivery / Supabase
storage can be added in `src/app/api/contact/route.ts`.

## WhatsApp

Site-wide WhatsApp number: **+91 88386 76284** (`src/data/site.ts`).
