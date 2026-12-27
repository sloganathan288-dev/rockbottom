import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, social media management, AI designs, AI video creation, SEO and content planning — explore everything ROCK BOTTOM offers your business.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Services built to move your business forward."
        description="Six services delivered by one collaborative team — from your first website to daily social content."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const flipped = index % 2 === 1;

            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className="scroll-mt-28 rounded-3xl border border-charcoal/8 bg-cloud p-7 sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <div className={flipped ? "lg:order-2" : ""}>
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-charcoal">
                        <Icon className="h-8 w-8" aria-hidden="true" />
                      </span>
                      <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-dark">
                        Service {String(index + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-2 text-2xl font-bold text-charcoal sm:text-3xl">
                        {service.title}
                      </h2>
                      {service.tagline ? (
                        <p className="mt-2 text-sm font-semibold text-brand-dark">
                          {service.tagline}
                        </p>
                      ) : null}
                      <p className="mt-4 text-base leading-relaxed text-charcoal/70">
                        {service.description}
                      </p>
                      <a
                        href="#contact-cta"
                        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-light"
                      >
                        Discuss this service
                      </a>
                    </div>

                    <div className={flipped ? "lg:order-1" : ""}>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-charcoal">
                        What&apos;s included
                      </h3>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 text-sm leading-snug text-charcoal/80"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                              aria-hidden="true"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Pricing teaser */}
          <Reveal>
            <div className="flex flex-col items-center gap-5 rounded-3xl bg-brand px-7 py-10 text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">
                Plans &amp; Pricing
              </p>
              <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                See every plan and price upfront.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
                Website development one-time plans from ₹8,000 and monthly
                content packages from ₹1,999 — pick what fits your business.
              </p>
              <Link
                href="/pricing"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                View plans &amp; pricing
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div id="contact-cta" className="scroll-mt-24">
        <CTABand
          title="NOT SURE WHICH SERVICE YOU NEED?"
          subtitle="TELL US YOUR GOAL — WE'LL RECOMMEND THE PATH."
          description="Share your business goal and we'll suggest the right plan — website, content, or both."
        />
      </div>
    </>
  );
}
