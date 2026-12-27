/**
 * Portfolio showcase.
 *
 * ⚠️ IMPORTANT: every entry below is a CONCEPT project created to
 * demonstrate capability. They are clearly badged as concept work in the
 * UI and must never be presented as real client projects.
 *
 * TODO(pending): replace with real client work (name, screenshots,
 * technologies, live URL) once available.
 */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  /** Always true until real client projects are supplied. */
  isConcept: true;
};

export const PROJECTS: Project[] = [
  {
    slug: "velora-fashion",
    title: "Velora Fashion",
    category: "E-commerce",
    description:
      "A modern fashion online store concept with product catalogue, category browsing, cart and a streamlined checkout flow.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/velora-fashion.png",
    isConcept: true,
  },
  {
    slug: "spice-route-kitchen",
    title: "Spice Route Kitchen",
    category: "Restaurant Website",
    description:
      "A warm, mobile-first restaurant website concept with menu showcase, story section and reservation enquiries.",
    tech: ["Next.js", "Tailwind CSS"],
    image: "/images/projects/spice-route-kitchen.png",
    isConcept: true,
  },
  {
    slug: "northline-corporate",
    title: "Northline Corporate",
    category: "Corporate Website",
    description:
      "A clean corporate website concept presenting services, company profile and lead-generation contact flows.",
    tech: ["Next.js", "TypeScript", "Motion"],
    image: "/images/projects/northline-corporate.png",
    isConcept: true,
  },
  {
    slug: "product-launch-reel",
    title: "Product Launch Reel",
    category: "Promotional Video",
    description:
      "A short promotional video concept cut for social media and paid ads, designed to spotlight a product launch.",
    tech: ["Video Editing", "Motion Graphics", "Sound Design"],
    image: "/images/projects/product-launch-reel.png",
    isConcept: true,
  },
];
