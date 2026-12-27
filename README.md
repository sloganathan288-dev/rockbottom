# ROCK BOTTOM — Agency Website

Official website for **ROCK BOTTOM**, a freelance digital creative agency
(India) offering website development (e-commerce & portfolio), social media
management, AI content creation and SEO services.

> Tagline: **We Make Your Digital Ideas Rock.**

## Tech stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`)
- **Motion** (animations) + **Lucide React** (icons)
- `next/font` for Space Grotesk / Inter / JetBrains Mono

## Highlights

- **Brand intro / preloader** — first-visit loading screen: mascot drop-in,
  letter-by-letter wordmark reveal, progress counter, upward wipe reveal
  (once per session, skipped for reduced-motion users)
- **Glassmorphism** — glass surfaces on the navbar, floating hero chips and
  CTAs (`glass` / `glass-on-blue` utilities in `globals.css`)
- **Scroll animations** — blur-in section reveals, word-by-word hero
  headline, parallax mascot, scroll progress bar, page fade transitions
- **Marquee strip** — alternating solid/outlined keyword band below the hero
- **Button shine sweep** on primary CTAs
- **Pricing page** (`/pricing`) — real website plans, monthly content
  packages, Creative Growth package, add-ons and T&Cs from the client's
  posters (`src/data/pricing.ts` — never invent prices)
- **Image optimization** — `next/image` + sharp with responsive `sizes`
- Colors sampled from the official logo (`#1AB2FE` sky blue)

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
public/images/         official logo + mascot crop (project images added per real case study)
src/app/               pages (incl. /pricing), layout, preloader wiring, template
                       (page transitions), loading UI, API route, sitemap, robots,
                       OG image, icon.png
src/components/
  layout/              Navbar, Footer, Preloader (brand intro)
  home/                Hero + homepage sections
  ui/                  Reveal, SectionHeading, Marquee, PortfolioEmptyState,
                       buttons, forms, CTABand
src/data/              site config, services (real), pricing (real), projects, process
```

## ⚠️ Pending business details

These are intentionally **not** invented. Fill them in when available:

| Item | Where to update |
| --- | --- |
| Official brand spelling (ROCK BOTTOM vs ROCKBUTTOM) | `src/data/site.ts` + logo files |
| Business email | `SITE.email` in `src/data/site.ts` |
| Social media links | `SITE.socials` in `src/data/site.ts` |
| Domain / deployment URL | `NEXT_PUBLIC_SITE_URL` in `.env.local` |
| Real client projects | `src/data/projects.ts` (currently **empty** — site shows an honest "coming soon" state) |
| Testimonials | `src/components/home/TestimonialsSection.tsx` (honest empty state) |
| Team member names / roles | `src/app/about/page.tsx` (honest placeholder) |
| Final tagline | `SITE.tagline` in `src/data/site.ts` |

**Never present concept projects or placeholder content as real client work.**

> ✅ The official logo has been installed at `public/images/logo/logo.png`
> (favicon `src/app/icon.png` is generated from it; the hero mascot is a
> text-free crop of the same file).

## Contact form

`POST /api/contact` validates the enquiry, writes it to the server logs and
(forwarding) to `CONTACT_WEBHOOK_URL` if set. Email delivery / Supabase
storage can be added in `src/app/api/contact/route.ts`.

## WhatsApp

Site-wide WhatsApp number: **+91 88386 76284** (`src/data/site.ts`).
