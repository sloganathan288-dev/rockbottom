import { Quote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Homepage Section 8 — testimonials.
 *
 * ⚠️ No fake testimonials: this section honestly displays an empty state
 * until real client feedback is supplied.
 * TODO(pending): replace with real client reviews when available.
 */
export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Real feedback is coming soon."
          description="We only publish genuine client words — nothing invented. Reviews from the businesses we work with will appear here as they arrive."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-charcoal/20 bg-cloud px-8 py-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
              <Quote className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-base font-medium text-charcoal">
              Client testimonials are on the way.
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/60">
              Working with clients right now — check back soon, or ask us
              directly and we&apos;ll share references when available.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
