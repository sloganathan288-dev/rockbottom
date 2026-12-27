import { Handshake, Sparkles, Target, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const POINTS = [
  {
    icon: Users,
    title: "Creative + Development Under One Team",
    text: "Design and engineering work together from day one — no handoff gaps, no diluted ideas.",
  },
  {
    icon: Target,
    title: "Business-Focused Solutions",
    text: "Every decision serves your business goals: more trust, more enquiries, more sales.",
  },
  {
    icon: Sparkles,
    title: "Modern Website Experiences",
    text: "Fast, responsive, contemporary websites built with current technology and clean code.",
  },
  {
    icon: Handshake,
    title: "Collaborative Project Development",
    text: "We work closely with you at every stage, so the final result always feels like yours.",
  },
];

/** Homepage Section 3 — capabilities / why choose us. */
export default function WhyUs() {
  return (
    <section className="bg-cloud py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why ROCK BOTTOM"
          title="A small team with a big standard for quality."
          description="We combine creative design, solid engineering and honest collaboration to deliver digital work that businesses are proud to show off."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point, index) => {
            const Icon = point.icon;
            return (
              <Reveal key={point.title} delay={index * 0.08}>
                <div className="h-full rounded-3xl border border-charcoal/8 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_24px_60px_-45px_rgba(26,177,254,0.7)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold leading-snug text-charcoal">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                    {point.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
