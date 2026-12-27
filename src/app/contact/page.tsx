import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactBlock from "@/components/ui/ContactBlock";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a project in mind? Contact ROCK BOTTOM — send an enquiry form or chat with us on WhatsApp to start your website, e-commerce or content project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="HAVE A PROJECT IN MIND? LET'S BUILD SOMETHING GREAT."
        description="Fill in the form with a few details about your project, or message us directly on WhatsApp — whichever you prefer."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-10 text-2xl font-bold text-charcoal sm:text-3xl">
              Tell us about your project
            </h2>
          </Reveal>
          <ContactBlock />
        </div>
      </section>
    </>
  );
}
