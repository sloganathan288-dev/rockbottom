import { Check, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { SERVICES } from "@/data/services";
import { SITE, whatsappLink } from "@/data/site";

/**
 * Full contact block: enquiry form + WhatsApp side panel.
 * Used on the homepage (Section 9) and the /contact page.
 */
export default function ContactBlock() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
      <Reveal>
        <ContactForm />
      </Reveal>

      <Reveal delay={0.1} className="flex flex-col gap-6">
        <div className="rounded-3xl bg-brand p-6 sm:p-8">
          <MessageCircle className="h-8 w-8 text-charcoal" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold text-charcoal">
            Prefer WhatsApp?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
            Send us a message directly — {SITE.whatsapp.display}. Perfect for
            quick questions and project discussions.
          </p>
          <a
            href={whatsappLink("Hi ROCK BOTTOM! I'd like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="rounded-3xl border border-charcoal/10 bg-white p-6 sm:p-8">
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-charcoal">
            What to include
          </h3>
          <ul className="mt-4 space-y-3">
            {[
              "What your business does",
              "What you need — website, store or video",
              "Your timeline and budget range",
              `Services: ${SERVICES.map((s) => s.title).join(", ")}`,
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/70"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
