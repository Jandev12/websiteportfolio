import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" sectionId="projects">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Selected Work
              </p>
              <h2
                id="projects-heading"
                className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
              >
                Projects &amp; Technical Builds
              </h2>
            </div>

            <a
              href={PROFILE.socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-gold/60 bg-nude/40 px-4 py-2 text-sm font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-nude/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:self-auto"
            >
              <GitHubIcon className="h-4 w-4 text-espresso" />
              <span>Visit {PROFILE.socials.githubHandle} on GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-terracotta" aria-hidden="true" />
            </a>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll
              key={project.id}
              direction="up"
              delayMs={index * 80}
              sectionId="projects"
              className="h-full"
            >
              <article className="gold-sheen group flex h-full flex-col overflow-hidden rounded-2xl border border-nude bg-cream shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md">
                <div className="relative h-44 w-full overflow-hidden border-b border-nude bg-gradient-to-br from-nude/75 via-cream to-nude/40">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-cream/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                          <Layers className="h-3 w-3" aria-hidden="true" />
                          {project.category}
                        </span>
                        <FolderGit2
                          className="h-5 w-5 text-gold transition-transform duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        />
                      </div>

                      <div aria-hidden="true" className="space-y-2 opacity-75">
                        <div className="h-2 w-3/4 rounded-full bg-gold/35" />
                        <div className="h-2 w-1/2 rounded-full bg-terracotta/25" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-editorial text-xl font-semibold text-espresso">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-warm-taupe">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-nude bg-nude/40 px-2.5 py-1 text-xs font-medium text-espresso"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-3 border-t border-nude pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-deep-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-espresso/20 bg-cream px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:border-gold hover:bg-nude/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
