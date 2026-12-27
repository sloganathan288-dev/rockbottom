import Link from "next/link";
import { ArrowUpRight, FolderOpen, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/data/site";

/**
 * Honest portfolio empty state — shown while there are no real client
 * projects to display. Never replaced with demo/concept work.
 */
export default function PortfolioEmptyState() {
  return (
    <Reveal>
      <div className="mx-auto flex max-w-3xl flex-col items-center rounded-[2rem] border-2 border-dashed border-brand/40 bg-brand-soft/60 px-6 py-14 text-center">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-[0_16px_40px_-24px_rgba(17,24,32,0.4)]"
        >
          <FolderOpen className="h-7 w-7 text-brand-dark" />
        </span>

        <h3 className="mt-6 text-2xl font-bold text-charcoal">
          Our real projects are landing here soon
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
          We&apos;re putting the finishing touches on case studies from real
          client work. No demos, no placeholders — just real results, shared
          the moment they&apos;re ready.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(
              "Hi ROCK BOTTOM! I'd love to see your portfolio — can you share your recent work?",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-7 py-3.5 text-sm font-semibold text-charcoal transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </Reveal>
  );
}
