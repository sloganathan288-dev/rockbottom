import ContactBlock from "@/components/ui/ContactBlock";
import Reveal from "@/components/ui/Reveal";

/** Homepage Section 9 — contact. */
export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-cloud py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-bold text-charcoal sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            HAVE A PROJECT IN MIND?{" "}
            <span className="text-brand-dark">LET&apos;S BUILD SOMETHING GREAT.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
            Tell us about your idea — fill in the form, ping us on WhatsApp, and
            we&apos;ll take it from there.
          </p>
        </Reveal>

        <div className="mt-12">
          <ContactBlock />
        </div>
      </div>
    </section>
  );
}
