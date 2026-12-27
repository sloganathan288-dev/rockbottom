/**
 * Real pricing, transcribed exactly from the client's pricing posters.
 *
 * ⚠️ NEVER invent or adjust these numbers — update only when the client
 * provides revised pricing.
 */

/* ---------------------------------------------------------------
   Website development plans (one-time charges)
   --------------------------------------------------------------- */

export type WebsitePlan = {
  name: string;
  /** One-time charge for the e-commerce variant, in ₹. */
  ecommerce: number;
  /** One-time charge for the portfolio variant, in ₹. */
  portfolio: number;
  /** Shown above the feature list when the plan builds on a previous one. */
  inherits?: string;
  features: string[];
  popular?: boolean;
};

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    name: "Basic",
    ecommerce: 15000,
    portfolio: 8000,
    features: [
      "Professional mobile-friendly website",
      "Home, About and Contact pages",
      "Product pages and listings plus basic shopping cart (E-Commerce)",
      "Project showcase / gallery (Portfolio)",
      "WhatsApp contact integration",
      "Social media links",
      "Basic SEO",
      "Mobile, tablet and desktop compatibility",
    ],
  },
  {
    name: "Standard",
    ecommerce: 25000,
    portfolio: 21000,
    inherits: "Everything in Basic, plus:",
    popular: true,
    features: [
      "Modern premium UI/UX",
      "Advanced product search and filters",
      "Customer registration / login",
      "Payment gateway integration",
      "Order and inventory management",
      "Admin dashboard",
      "Interactive animations / effects (Portfolio)",
      "Dynamic project / content management",
      "Enquiry and testimonial management",
      "Improved SEO and performance",
    ],
  },
  {
    name: "Premium",
    ecommerce: 40000,
    portfolio: 32000,
    inherits: "Everything in Standard, plus:",
    features: [
      "Custom full-stack development",
      "Advanced admin dashboard",
      "Complete product / inventory management",
      "Order tracking and customer account management",
      "Payment and database integration",
      "API and third-party integrations",
      "Advanced search / filtering",
      "Custom interactive UI and animations",
      "Advanced content / project management",
      "Security and performance optimization",
      "Custom business-specific features",
    ],
  },
];

/* ---------------------------------------------------------------
   Social media & AI content packages (monthly)
   --------------------------------------------------------------- */

export type ContentPackage = {
  name: string;
  /** Monthly charge in ₹. */
  price: number;
  features: string[];
  popular?: boolean;
};

export const CONTENT_PACKAGES: ContentPackage[] = [
  {
    name: "Basic",
    price: 1999,
    features: [
      "8 AI-based Social Media Post Designs",
      "8 Captions",
      "Hashtag Research",
      "Monthly Content Plan",
    ],
  },
  {
    name: "Standard",
    price: 3999,
    popular: true,
    features: [
      "12 AI-based Post Designs",
      "4 Carousel Designs",
      "12 Captions",
      "Hashtag Research",
      "Monthly Content Calendar",
      "Profile Optimization",
    ],
  },
  {
    name: "Premium",
    price: 6999,
    features: [
      "12 AI-based Post Designs",
      "4 AI Promotional Videos",
      "4 Carousel Designs",
      "Captions & Hashtag Research",
      "Monthly Content Calendar",
      "Profile Optimization",
      "Basic Performance Report",
    ],
  },
];

/* ---------------------------------------------------------------
   Creative Growth — monthly content package
   --------------------------------------------------------------- */

export const CREATIVE_GROWTH = {
  brand: "Creative Growth",
  motto: "Plan • Create • Grow",
  name: "Monthly Content Planning & Content Creation Package",
  /** Monthly charge in ₹. */
  price: 5000,
  tagline: "Let's plan, create and grow your brand!",
  subtitle: "A Complete Content Solution for Your Brand",
  includes: [
    "Monthly Content Planning",
    "Content Creation (Posts + Reels + Stories)",
    "Monthly Content Calendar",
    "Posting Schedule",
    "Engaging Captions & Hashtags",
    "Basic Performance Insights",
  ],
  benefits: [
    "Strategic Content Plan",
    "Better Engagement",
    "Grow Your Brand",
    "On-Time Delivery",
  ],
  cta: "Let's Grow Together! DM Now",
  mottoStrip: "PLAN SMART • CREATE IMPACT • GROW FASTER",
} as const;

/* ---------------------------------------------------------------
   Add-ons & terms
   --------------------------------------------------------------- */

export const CONTENT_ADDONS: { name: string; price: string }[] = [
  { name: "Extra Post Design", price: "₹100+" },
  { name: "Extra Carousel", price: "₹300+" },
  { name: "Extra AI Video", price: "₹800+" },
  { name: "Extra Caption", price: "₹100+" },
];

export const CONTENT_TERMS: string[] = [
  "Clients must provide required content and brand details.",
  "Designs and AI videos are created using AI tools.",
  "One revision per deliverable is included.",
  "Monthly packages require advance payment.",
  "Additional services may have separate charges.",
  "Content is delivered based on the agreed scope.",
];

/** Indian-grouped currency formatting, e.g. 15000 → "15,000". */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN").format(amount);
}
