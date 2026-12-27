import {
  CalendarRange,
  Clapperboard,
  Code2,
  Megaphone,
  Palette,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * The official service catalogue, transcribed from the client's service
 * posters. Update ONLY when the client provides a revised list.
 */
export type Service = {
  slug: string;
  title: string;
  /** Brand motto supplied on the poster, when available. */
  tagline?: string;
  short: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    short:
      "Professional e-commerce and portfolio websites designed for your business.",
    description:
      "Build your digital presence with professional websites designed for your business — from portfolio sites to full e-commerce stores. Mobile-friendly, fast and backed by transparent one-time pricing.",
    features: [
      "E-commerce websites",
      "Portfolio websites",
      "Home, About and Contact pages",
      "WhatsApp contact integration",
      "Social media links",
      "Basic SEO",
      "Mobile, tablet and desktop compatibility",
    ],
    icon: Code2,
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    tagline: "Plan • Organize • Grow",
    short:
      "Strategic content plans and posting schedules that keep your brand consistent.",
    description:
      "We plan, organize and grow your brand's social presence — monthly content plans, posting schedules and engaging captions that keep your audience coming back for more.",
    features: [
      "Monthly content planning",
      "Posting schedule management",
      "Engaging captions & hashtags",
      "Monthly content calendar",
      "Better audience engagement",
      "On-time delivery",
    ],
    icon: Megaphone,
  },
  {
    slug: "ai-social-designs",
    title: "AI-Based Social Media Designs",
    tagline: "Create • Design • Impress",
    short:
      "Eye-catching AI-powered post and carousel designs that stop the scroll.",
    description:
      "Creative, AI-based social media designs — posts, carousels and profile graphics crafted to make your brand look premium and consistent across every platform.",
    features: [
      "AI-based post designs",
      "Carousel designs",
      "Profile optimization",
      "Consistent brand styling",
      "Hashtag research",
      "Fast turnaround",
    ],
    icon: Palette,
  },
  {
    slug: "ai-video-creation",
    title: "AI Video Creation",
    tagline: "Imagine • Create • Inspire",
    short:
      "AI promotional videos and reels that bring your ideas to life.",
    description:
      "From concept to final cut, we create AI-powered promotional videos and reels that inspire — perfect for product launches, ads and scroll-stopping social media content.",
    features: [
      "AI promotional videos",
      "Social media reels",
      "Product launch videos",
      "Platform-ready formats",
      "One revision per deliverable",
      "AI-powered production",
    ],
    icon: Clapperboard,
  },
  {
    slug: "seo-content",
    title: "SEO & Content Optimization",
    tagline: "Optimize • Rank • Grow",
    short:
      "Content and SEO tuning that helps your business get found on Google.",
    description:
      "We optimize your content and website for search engines — better rankings, faster pages and content that works as hard as you do.",
    features: [
      "Basic SEO setup",
      "On-page optimization",
      "Content optimization",
      "Improved search visibility",
      "Performance tuning",
      "Search-friendly structure",
    ],
    icon: TrendingUp,
  },
  {
    slug: "content-creation",
    title: "Content Planning & Creation",
    tagline: "Plan • Create • Grow",
    short:
      "The complete monthly content solution — plan, create and grow your brand.",
    description:
      "Our Creative Growth monthly package covers it all: content planning, creation (posts, reels & stories), a monthly calendar, posting schedule, captions and basic performance insights — a complete content solution for your brand.",
    features: [
      "Monthly content planning",
      "Posts, reels & stories",
      "Monthly content calendar",
      "Posting schedule",
      "Engaging captions & hashtags",
      "Basic performance insights",
    ],
    icon: CalendarRange,
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
