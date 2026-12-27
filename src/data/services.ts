import { Clapperboard, Code2, Server, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Modern business, company, portfolio and landing page websites.",
    description:
      "We design and build fast, responsive websites that give your business a professional presence online. Every site is crafted around your goals, your brand and the customers you want to reach.",
    features: [
      "Business & company websites",
      "Portfolio websites",
      "Landing pages",
      "Custom websites",
      "Fully responsive designs",
      "Clean, maintainable code",
    ],
    icon: Code2,
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    short: "Online stores with catalogue, cart and checkout built in.",
    description:
      "We build business-oriented online stores with product catalogues, category management, shopping cart and checkout — everything you need to sell online with confidence.",
    features: [
      "Online shopping websites",
      "Product catalogue websites",
      "Product & category management",
      "Shopping cart & checkout",
      "E-commerce functionality",
      "Business-oriented online stores",
    ],
    icon: ShoppingBag,
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    short: "Promos, reels and product videos that hold attention.",
    description:
      "From promotional videos to scroll-stopping social media reels, we edit content that tells your story, showcases your products and keeps your audience watching.",
    features: [
      "Promotional videos",
      "Social media reels",
      "Business advertisements",
      "Product videos",
      "Marketing videos",
      "Platform-ready formatting",
    ],
    icon: Clapperboard,
  },
  {
    slug: "hosting-maintenance",
    title: "Hosting & Maintenance",
    short: "Deployment, domains and ongoing technical support.",
    description:
      "We handle the technical side — deployment, domain configuration and hosting setup — and stay available for maintenance and support so your site keeps running smoothly.",
    features: [
      "Website deployment",
      "Domain configuration",
      "Hosting setup",
      "Website maintenance",
      "Technical support",
      "Performance & security checks",
    ],
    icon: Server,
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
