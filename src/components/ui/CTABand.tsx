import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/data/site";

/**
 * Full-width sky-blue call-to-action band, reused across pages.
 */
export default function CTABand({
  title = "HAVE A PROJECT IN MIND?",
  subtitle = "LET'S BUILD SOMETHING GREAT.",
  description = "Tell us about your idea and we'll help you turn it into a modern website, online store or video that gets noticed.",
}: {
  title?: string;
  subtitle?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand">
      {/* Subtle decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-white/10"
      />

      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <h2 className="text-3xl font-bold text-charcoal sm:text-4xl lg:text-5xl">
            {title}
            <span className="block">{subtitle}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-full border border-charcoal/25 bg-white/80 px-7 py-3.5 text-sm font-semibold text-charcoal backdrop-blur transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
