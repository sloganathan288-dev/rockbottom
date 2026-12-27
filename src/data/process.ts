import { Code2, Compass, LifeBuoy, Pencil, Rocket, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, your goals and the audience you want to reach.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We plan the structure, features and approach that will make your project succeed.",
    icon: Target,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We craft a clean, modern interface that matches your brand and feels effortless to use.",
    icon: Pencil,
  },
  {
    number: "04",
    title: "Development",
    description:
      "We build fast, responsive and reliable digital products with modern technology.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We deploy your project and make sure every detail works smoothly before going live.",
    icon: Rocket,
  },
  {
    number: "06",
    title: "Support",
    description:
      "We stay available for maintenance, updates and technical help after launch.",
    icon: LifeBuoy,
  },
];
