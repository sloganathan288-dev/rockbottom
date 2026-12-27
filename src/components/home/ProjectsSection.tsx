import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";

/** Homepage Section 5 — featured projects (clearly marked as concepts). */
export default function ProjectsSection() {
  return (
    <section id="work" className="scroll-mt-24 bg-cloud py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects that show what we can build."
            description="A selection of concept projects demonstrating our approach to web design, e-commerce and video."
          />
          <Reveal delay={0.1}>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-brand hover:bg-brand-soft"
            >
              View all work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.1}>
              <article className="group h-full overflow-hidden rounded-3xl border border-charcoal/8 bg-white transition-all hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_30px_80px_-50px_rgba(17,24,32,0.55)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-soft">
                  <Image
                    src={project.image}
                    alt={`${project.title} — concept project preview`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {project.isConcept ? (
                    <span className="absolute left-4 top-4 rounded-full bg-charcoal px-3 py-1.5 text-xs font-semibold text-white">
                      Concept Project
                    </span>
                  ) : null}
                </div>

                <div className="p-6">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-dark">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-charcoal">
                    {project.title}
                  </h3>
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

                  <Link
                    href="/work"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark"
                  >
                    View Project
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
