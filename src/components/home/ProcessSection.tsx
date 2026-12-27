import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS } from "@/data/process";

/** Homepage Section 7 — six-step working process. */
export default function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 bg-cloud py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="A clear process from first chat to ongoing support."
          description="No mystery, no surprises — six steps that keep your project moving and you informed."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={(index % 3) * 0.08}>
                <div className="group h-full rounded-3xl border border-charcoal/8 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-[0_24px_60px_-45px_rgba(26,177,254,0.7)]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold tracking-widest text-brand-dark">
                      {step.number}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark transition-colors group-hover:bg-brand group-hover:text-charcoal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
