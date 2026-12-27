import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Plus } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import {
  CONTENT_ADDONS,
  CONTENT_PACKAGES,
  CONTENT_TERMS,
  CREATIVE_GROWTH,
  WEBSITE_PLANS,
  formatINR,
} from "@/data/pricing";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for ROCK BOTTOM — website development plans from ₹8,000 one-time, social media & AI content packages from ₹1,999/month and the Creative Growth content package at ₹5,000/month.",
};

const labelClass = "font-mono text-xs font-medium uppercase tracking-[0.18em]";

function PopularBadge() {
  return (
    <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal">
      Most Popular
    </span>
  );
}

/**
 * Plans & pricing — transcribed from the client's official posters.
 */
export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Plans & Pricing"
        title="Simple, honest pricing — no surprises."
        description="Website development and content packages with clear, upfront prices. One-time charges for websites, monthly plans for content."
      />

      {/* ---------- Website development plans ---------- */}
      <section id="websites" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Website Development"
            title="Professional websites, one-time pricing."
            description="Build your digital presence with professional websites designed for your business."
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 w-fit rounded-full border border-brand/30 bg-brand-soft px-5 py-2 text-center text-sm font-semibold text-charcoal">
              All prices are one-time development charges.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {WEBSITE_PLANS.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 0.1}>
                <article
                  className={`flex h-full flex-col rounded-3xl border p-7 ${
                    plan.popular
                      ? "border-brand bg-cloud shadow-[0_30px_80px_-50px_rgba(26,178,254,0.8)]"
                      : "border-charcoal/8 bg-cloud"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-charcoal">
                      {plan.name} Plan
                    </h3>
                    {plan.popular ? <PopularBadge /> : null}
                  </div>

                  <dl className="mt-6 space-y-3">
                    <div className="flex items-baseline justify-between rounded-2xl bg-white px-4 py-3.5">
                      <dt className="text-sm font-medium text-charcoal/70">
                        E-Commerce Website
                      </dt>
                      <dd className="font-display text-2xl font-bold text-charcoal">
                        ₹{formatINR(plan.ecommerce)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between rounded-2xl bg-white px-4 py-3.5">
                      <dt className="text-sm font-medium text-charcoal/70">
                        Portfolio Website
                      </dt>
                      <dd className="font-display text-2xl font-bold text-charcoal">
                        ₹{formatINR(plan.portfolio)}
                      </dd>
                    </div>
                  </dl>

                  <p className={`${labelClass} mt-7 text-charcoal`}>
                    Features
                  </p>
                  {plan.inherits ? (
                    <p className="mt-2 text-sm font-semibold text-brand-dark">
                      {plan.inherits}
                    </p>
                  ) : null}
                  <ul className="mt-3 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-charcoal/75"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`btn-shine mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                      plan.popular
                        ? "bg-brand text-charcoal hover:bg-brand-light"
                        : "border border-charcoal/15 bg-white text-charcoal hover:border-brand"
                    }`}
                  >
                    Choose {plan.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Social media & AI content packages ---------- */}
      <section id="content" className="scroll-mt-24 bg-cloud py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Social Media & AI Content"
            title="Creative Content. Smart Strategy. Digital Growth."
            description="Monthly packages of AI-based designs, captions and content calendars — pick the plan that matches your posting goals."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CONTENT_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.1}>
                <article
                  className={`flex h-full flex-col rounded-3xl border p-7 ${
                    pkg.popular
                      ? "border-brand bg-white shadow-[0_30px_80px_-50px_rgba(26,178,254,0.8)]"
                      : "border-charcoal/8 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-charcoal">
                      {pkg.name} Package
                    </h3>
                    {pkg.popular ? <PopularBadge /> : null}
                  </div>

                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-charcoal">
                      ₹{formatINR(pkg.price)}
                    </span>
                    <span className="text-sm font-medium text-charcoal/60">
                      / Month
                    </span>
                  </p>

                  <p className={`${labelClass} mt-7 text-charcoal`}>
                    What&apos;s included
                  </p>
                  <ul className="mt-3 flex-1 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-charcoal/75"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`btn-shine mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                      pkg.popular
                        ? "bg-brand text-charcoal hover:bg-brand-light"
                        : "border border-charcoal/15 bg-cloud text-charcoal hover:border-brand"
                    }`}
                  >
                    Get Started
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Creative Growth highlight ---------- */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] bg-brand">
              <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                {/* Left: offer */}
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">
                    {CREATIVE_GROWTH.brand} · {CREATIVE_GROWTH.motto}
                  </p>
                  <h2 className="mt-4 text-2xl font-bold leading-tight text-charcoal sm:text-3xl">
                    {CREATIVE_GROWTH.name}
                  </h2>
                  <p className="mt-3 text-base font-medium text-charcoal/80">
                    {CREATIVE_GROWTH.tagline}
                  </p>
                  <p className="mt-1 text-sm text-charcoal/70">
                    {CREATIVE_GROWTH.subtitle}
                  </p>

                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-charcoal">
                      ₹{formatINR(CREATIVE_GROWTH.price)}
                    </span>
                    <span className="text-sm font-semibold text-charcoal/70">
                      / Month
                    </span>
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(
                        "Hi ROCK BOTTOM! I'm interested in the Creative Growth monthly content package.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {CREATIVE_GROWTH.cta}
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/25 bg-white/80 px-6 py-3.5 text-sm font-semibold text-charcoal backdrop-blur transition-transform hover:-translate-y-0.5"
                    >
                      Get in touch
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Right: inclusions */}
                <div className="glass-on-blue rounded-3xl p-6 sm:p-7">
                  <p className={`${labelClass} text-charcoal`}>
                    What&apos;s Included
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {CREATIVE_GROWTH.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-charcoal/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-charcoal"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className={`${labelClass} mt-7 text-charcoal`}>
                    Why Choose Us
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {CREATIVE_GROWTH.benefits.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2.5 text-sm font-medium text-charcoal"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-brand-dark"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Motto strip */}
              <p className="border-t border-charcoal/15 px-7 py-5 text-center font-mono text-xs font-bold uppercase tracking-[0.3em] text-charcoal sm:px-10 sm:text-sm">
                {CREATIVE_GROWTH.mottoStrip}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Add-ons + Terms ---------- */}
      <section className="bg-cloud py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="h-full rounded-3xl border border-charcoal/8 bg-white p-7 sm:p-8">
              <h2 className="text-xl font-bold text-charcoal">
                Add-On Services
              </h2>
              <p className="mt-2 text-sm text-charcoal/60">
                Extend any monthly package with extra deliverables.
              </p>
              <ul className="mt-6 space-y-3">
                {CONTENT_ADDONS.map((addon) => (
                  <li
                    key={addon.name}
                    className="flex items-center justify-between rounded-2xl bg-cloud px-5 py-4"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-charcoal">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {addon.name}
                    </span>
                    <span className="font-display text-lg font-bold text-charcoal">
                      {addon.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-charcoal/8 bg-white p-7 sm:p-8">
              <h2 className="text-xl font-bold text-charcoal">
                Terms &amp; Conditions
              </h2>
              <p className="mt-2 text-sm text-charcoal/60">
                Simple, transparent rules for every package.
              </p>
              <ul className="mt-6 space-y-3">
                {CONTENT_TERMS.map((term) => (
                  <li
                    key={term}
                    className="flex items-start gap-3 rounded-2xl bg-cloud px-5 py-4 text-sm leading-snug text-charcoal/75"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                      aria-hidden="true"
                    />
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="READY TO GET STARTED?"
        subtitle="PICK A PLAN — OR TELL US WHAT YOU NEED."
        description="Message us on WhatsApp or fill in the enquiry form — we'll confirm scope, timeline and the right plan for your business."
      />
    </>
  );
}
