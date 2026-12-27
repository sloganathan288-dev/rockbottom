import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Eye, HeartHandshake, Lightbulb, Zap } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSection from "@/components/home/ProcessSection";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet ROCK BOTTOM — a small freelance team of developers, designers and video editors building modern digital products for businesses in India and beyond.",
};

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Friendly first",
    text: "Clear, honest communication without the agency jargon.",
  },
  {
    icon: Lightbulb,
    title: "Creative thinking",
    text: "Ideas shaped around your brand — never template-first.",
  },
  {
    icon: Zap,
    title: "Modern craft",
    text: "Current technology, clean code and contemporary design.",
  },
  {
    icon: Eye,
    title: "Transparent process",
    text: "You always know what we're doing, why, and what comes next.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A small team on a mission to make digital ideas rock."
        description="ROCK BOTTOM is a freelance digital creative agency — born from friendship, built on craft, focused on results."
      />

      {/* Story */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="From freelancing together to building an agency brand."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-base leading-relaxed text-charcoal/70">
              <p>
                We&apos;re a small team of friends who started freelancing
                together — picking up projects, sharpening our skills and
                learning how to deliver real value for businesses.
              </p>
              <p>
                Somewhere along the way, the work outgrew the hobby. Clients
                kept coming back, the projects kept getting bigger, and the
                idea of our own agency brand stopped feeling like a dream and
                started feeling like the obvious next step.
              </p>
              <p>
                That&apos;s ROCK BOTTOM — a freelance digital creative agency
                combining{" "}
                <strong className="font-semibold text-charcoal">
                  website development and social media management
                </strong>{" "}
                with{" "}
                <strong className="font-semibold text-charcoal">
                  AI content creation and SEO
                </strong>{" "}
                under one roof. Small enough to care about every project,
                serious enough to treat it like our reputation depends on it —
                because it does.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-cloud py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Six services. One team."
            description="Everything your business needs to show up, sell and grow online."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.slug} delay={index * 0.07}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-charcoal/8 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors group-hover:bg-brand group-hover:text-charcoal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-charcoal">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
                      {service.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-dark">
                      Learn more
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="What it's like to work with us."
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.07}>
                  <div className="h-full rounded-3xl bg-cloud p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-charcoal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-charcoal">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                      {value.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team — honest placeholder until real profiles are supplied */}
      <section className="bg-cloud py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Our Team"
              title="Friends first, colleagues second."
            />
            <Reveal delay={0.1}>
              <div className="space-y-4 text-base leading-relaxed text-charcoal/70">
                <p>
                  We&apos;re a small group of friends who turned a shared love
                  of building things into a working agency — developers,
                  designers and video editors who genuinely enjoy creating
                  together.
                </p>
                <p className="rounded-2xl border border-dashed border-charcoal/20 bg-white px-5 py-4 text-sm">
                  Full team profiles, photos and roles are coming soon —
                  we&apos;re putting them together right now.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ProcessSection />

      <CTABand />
    </>
  );
}
