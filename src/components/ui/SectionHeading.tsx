import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal blur className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-dark">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
