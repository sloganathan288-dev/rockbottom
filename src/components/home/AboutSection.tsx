import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const VALUES = [
  {
    title: "Friendly & Creative",
    text: "Approachable people who genuinely enjoy the craft.",
  },
  {
    title: "Modern & Innovative",
    text: "Current technology and contemporary design standards.",
  },
  {
    title: "Professional & Trustworthy",
    text: "Clear communication and work we stand behind.",
  },
  {
    title: "Memorable by Design",
    text: "Digital presence that clients remember after one visit.",
  },
];

/** Homepage Section 6 — about us teaser. */
export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About Us"
              title="We're ROCK BOTTOM — a freelance agency that took shape from friendship and craft."
            />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/70">
                <p>
                  We started out freelancing together — a small team combining
                  development, design and content creation under one roof. As the
                  projects grew, so did the idea of building something of our
                  own: an agency brand clients could trust.
                </p>
                <p>
                  Today we help businesses launch modern websites, powerful
                  online stores and scroll-stopping social content — with the
                  kind of attention usually reserved for much bigger teams.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                More about us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full rounded-3xl border border-charcoal/8 bg-cloud p-6">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-2.5 rounded-full bg-brand"
                  />
                  <h3 className="mt-4 text-base font-bold text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
