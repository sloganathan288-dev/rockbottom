/**
 * Central brand / site configuration.
 *
 * TODO(pending): several fields below are intentionally empty until the
 * client provides the final business details (email, socials, domain).
 * Fill them in here and the whole site updates automatically.
 */

export type NavLink = {
  label: string;
  href: string;
};

export const NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SITE = {
  name: "ROCK BOTTOM",
  tagline: "We Make Your Digital Ideas Rock.",
  description:
    "ROCK BOTTOM is a freelance digital creative agency building professional websites and e-commerce stores, plus social media management, AI content creation and SEO for businesses.",
  location: "India",

  /** Provided by the client. */
  whatsapp: {
    display: "+91 88386 76284",
    href: "https://wa.me/918838676284",
  },

  /**
   * TODO(pending): business email not provided yet.
   * Set to a string (e.g. "hello@example.com") to enable email links
   * in the footer and contact page.
   */
  email: null as string | null,

  /**
   * TODO(pending): social media accounts not provided yet.
   * Example: [{ label: "Instagram", href: "https://instagram.com/..." }]
   */
  socials: [] as NavLink[],

  /**
   * Absolute site URL — used for sitemap, robots and Open Graph tags.
   * TODO(pending): set NEXT_PUBLIC_SITE_URL after choosing a domain /
   * deploying to Vercel.
   */
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `${SITE.whatsapp.href}${text}`;
}
