const MARQUEE_ITEMS = [
  "Website Development",
  "E-commerce",
  "Social Media",
  "AI Designs",
  "AI Video Creation",
  "SEO & Content",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden ? "true" : undefined}
    >
      {MARQUEE_ITEMS.map((item, index) => (
        <span key={item} className="flex items-center">
          <span
            className={`px-6 font-display text-3xl font-bold uppercase tracking-tight sm:px-8 sm:text-5xl ${
              index % 2 === 1 ? "text-outline" : "text-charcoal"
            }`}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="text-xl text-brand sm:text-3xl"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Scrolling keyword strip — a staple of modern agency sites.
 * Pauses on hover, respects reduced-motion (see globals.css).
 */
export default function Marquee() {
  return (
    <section
      aria-label="Our capabilities at a glance"
      className="marquee-wrap overflow-hidden border-b border-charcoal/10 bg-cloud py-7"
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
