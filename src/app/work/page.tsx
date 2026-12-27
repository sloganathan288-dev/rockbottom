import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import PortfolioEmptyState from "@/components/ui/PortfolioEmptyState";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Real client projects by ROCK BOTTOM across website development, e-commerce and social content — new case studies added as they launch.",
};

/**
 * Work portfolio page — real client projects only; honest empty state
 * until they are supplied (never demo/concept work).
 */
export default function WorkPage() {
  const hasProjects = PROJECTS.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title={
          hasProjects
            ? "Projects that show what we can build."
            : "Real work, real results — coming soon."
        }
        description={
          hasProjects
            ? "A selection of real client projects — the proof is in what we've shipped."
            : "We're preparing case studies from real client work to show here. No demo projects, just real results."
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {hasProjects ? (
            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.slug} delay={(index % 2) * 0.08}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-charcoal/8 bg-cloud transition-all hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_30px_80px_-50px_rgba(17,24,32,0.55)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-soft">
                      <Image
                        src={project.image}
                        alt={`${project.title} — live homepage preview`}
                        width={1200}
                        height={750}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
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
                      {project.tech && project.tech.length > 0 ? (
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
                      ) : null}
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark"
                        >
                          View Live Demo
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <p className="mt-5 text-xs font-medium uppercase tracking-wider text-stone">
                          Case study coming soon
                        </p>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <PortfolioEmptyState />
          )}
        </div>
      </section>

      <CTABand
        title={
          hasProjects
            ? "WANT A PROJECT LIKE THESE?"
            : "WANT TO BE OUR NEXT CASE STUDY?"
        }
        subtitle="LET'S MAKE IT REAL FOR YOUR BUSINESS."
        description={
          hasProjects
            ? "Your project could be the next real case study on this page. Tell us what you need and let's get started."
            : "Tell us what you need — your project could be the first real case study featured here."
        }
      />
    </>
  );
}
