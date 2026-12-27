import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center bg-cloud px-4 py-24 text-center lg:py-32">
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-brand-dark">
        Error 404
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-bold text-charcoal sm:text-5xl lg:text-6xl">
        You&apos;ve hit rock bottom.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/70">
        The page you&apos;re looking for doesn&apos;t exist — but the good news
        is, there&apos;s only one way from here: up.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-charcoal transition-all hover:bg-brand-light hover:shadow-[0_12px_30px_-12px_rgba(26,177,254,0.8)]"
      >
        Back to homepage
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
