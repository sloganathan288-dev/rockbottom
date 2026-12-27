import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore concept projects by ROCK BOTTOM across e-commerce, restaurant, corporate websites and promotional video.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Projects that show what we can build."
        description="A curated selection of concept projects demonstrating our approach — real client work will be featured here as it launches."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Honest disclaimer about concept projects */}
          <Reveal>
            <p className="rounded-2xl border border-brand/30 bg-brand-soft px-5 py-4 text-sm leading-relaxed text-charcoal/80">
              <strong className="font-semibold">Note:</strong> the projects
              below are <strong className="font-semibold">concept
              projects</strong> created to demonstrate our capabilities. They
              are not client work, and no results or outcomes are claimed for
              them.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 0.08}>
                <article className="group h-full overflow-hidden rounded-3xl border border-charcoal/8 bg-cloud transition-all hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_30px_80px_-50px_rgba(17,24,32,0.55)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-soft">
                    <Image
                      src={project.image}
                      alt={`${project.title} — concept project preview`}
                      width={1200}
                      height={750}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-charcoal px-3 py-1.5 text-xs font-semibold text-white">
                      Concept Project
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-dark">
                      {project.category}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-charcoal">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                      {project.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-charcoal/80"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs font-medium uppercase tracking-wider text-stone">
                      No live URL — concept only
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="WANT A PROJECT LIKE THESE?"
        subtitle="LET'S MAKE IT REAL FOR YOUR BUSINESS."
        description="Your project could be the first real case study on this page. Tell us what you need and let's get started."
      />
    </>
  );
}
