import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";

/** Homepage Section 4 — four service cards. */
export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything your business needs to stand out online."
            description="Six services, one team — from your first website to daily social content."
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <Reveal delay={0.1}>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-light"
              >
                See pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-brand hover:bg-brand-soft"
              >
                All services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={index * 0.08}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-charcoal/8 bg-cloud p-7 transition-all hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_28px_70px_-45px_rgba(26,177,254,0.75)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors group-hover:bg-brand group-hover:text-charcoal">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                    {service.short}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark">
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
  );
}
