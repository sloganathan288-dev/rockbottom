/**
 * Real client projects supplied by the client, with live URLs and
 * homepage screenshots captured from each live site.
 *
 * ⚠️ Only real, client-approved projects belong here — never demo or
 * concept work.
 */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  /** Tech stack chips — optional, only when known. */
  tech?: string[];
  /** Homepage screenshot in public/images/projects/. */
  image: string;
  /** Live site URL. */
  url?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "triosworld",
    title: "TRIOSWORLD",
    category: "E-commerce",
    description:
      "The official TRIOSWORLD online store — every tee, in one place. Browse the full apparel collection.",
    image: "/images/projects/triosworld.png",
    url: "https://www.triosworld.in",
  },
  {
    slug: "homecraft",
    title: "HomeCraft",
    category: "E-commerce",
    description:
      "Premium furniture and home furnishings for modern Indian homes — sofas, beds, dining, office and decor.",
    image: "/images/projects/homecraft.png",
    url: "https://homecraft-shop.vercel.app/",
  },
  {
    slug: "mediaura",
    title: "MediAura",
    category: "Healthcare",
    description:
      "Modern healthcare website with same-day appointments, 24/7 emergency care, specialist departments and health packages.",
    image: "/images/projects/mediaura.png",
    url: "https://medi-aura.vercel.app/",
  },
  {
    slug: "mistrisworld",
    title: "MistrisWorld",
    category: "Industrial",
    description:
      "Industrial and engineering company website with a bold, power-focused identity and services showcase.",
    image: "/images/projects/mistrisworld.png",
    url: "https://mistrisworld.vercel.app/",
  },
  {
    slug: "dentiaa",
    title: "Dentiaa",
    category: "Dental",
    description:
      "Dental clinic website built around expert care and a gentle touch — services, team and patient booking.",
    image: "/images/projects/dentiaa.png",
    url: "https://dentiaa.vercel.app/",
  },
  {
    slug: "whitetooth",
    title: "WhiteTooth",
    category: "Dental",
    description:
      "Dental clinic website covering implants, painless root canals, braces, smile makeovers and kids dentistry.",
    image: "/images/projects/whitetooth.png",
    url: "https://whitetooth.vercel.app/",
  },
  {
    slug: "dentalto",
    title: "Dentalto",
    category: "Dental",
    description:
      "A modern, professional dentist and dental clinic website with clean navigation and essential service sections.",
    image: "/images/projects/dentalto.png",
    url: "https://dentalto.vercel.app/",
  },
  {
    slug: "framweb",
    title: "FramWeb",
    category: "Organic Farm",
    description:
      "Website for Kaveri Organic Farms — a Tamil Nadu organic farm delivering fresh, chemical-free produce to wholesale buyers and restaurants.",
    image: "/images/projects/framweb.png",
    url: "https://framweb-beta.vercel.app/",
  },
  {
    slug: "arealestate",
    title: "ARealEstate",
    category: "Real Estate",
    description:
      "Website for Arun Real Estate Group — property development, construction and architecture across Tamil Nadu, India.",
    image: "/images/projects/arealestate.png",
    url: "https://arealestate.vercel.app/",
  },
  {
    slug: "pixelbees",
    title: "PixelBees Photography",
    category: "Photography",
    description:
      "Portfolio for a luxury fine art, fashion and documentary photography studio in Salem, India.",
    image: "/images/projects/pixelbees.png",
    url: "https://pixelbees.vercel.app/",
  },
  {
    slug: "animezoon",
    title: "AnimeZoon",
    category: "Web App",
    description:
      "A curated anime directory — browse anime, read descriptions and jump straight to watching on Telegram.",
    image: "/images/projects/animezoon.png",
    url: "https://www.animezoon.online",
  },
  {
    slug: "babycon",
    title: "BabyCon",
    category: "E-commerce",
    description:
      "Online store for soft muslin and cotton baby essentials — newborn hospital kits, rompers, swaddles and more, packed in India.",
    image: "/images/projects/babycon.png",
    url: "https://www.babycon.in",
  },
];
