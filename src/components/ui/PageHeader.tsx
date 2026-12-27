import Reveal from "./Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Shared header band for inner pages. */
export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-charcoal/5 bg-brand-soft">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-dark">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-charcoal sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              {description}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
