import { featuredProjects, otherProjects, type Project } from "@/data/projects";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { ArrowUpRight, GitHubIcon } from "./Icons";

// The first two featured projects get wide cards; the rest sit three across.
const featuredSpan = (i: number) =>
  i < 2 ? "lg:col-span-3" : i === featuredProjects.length - 1 && featuredProjects.length % 2 === 1 ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-edge">
        <Reveal>
          <SectionHeader
            kicker="Selected work"
            title={
              <>
                Projects I&apos;ve <span className="mark-yellow">built</span>.
              </>
            }
            description="Live products first, then the systems I can put numbers on. The compliance and fraud projects are scored against test sets I wrote by hand."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-6">
          {featuredProjects.map((project, i) => (
            <RevealItem key={project.slug} className={`h-full ${featuredSpan(i)}`}>
              <ProjectCard project={project} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>

        {otherProjects.length > 0 ? (
          <div className="mt-16">
            <Reveal>
              <h3 className="font-display text-3xl leading-none">
                More <span className="mark-red">work</span>
              </h3>
            </Reveal>
            <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2">
              {otherProjects.map((project, i) => (
                <RevealItem key={project.slug} className="h-full">
                  <MiniCard project={project} index={i} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const miniRots = ["rot-f", "rot-a", "rot-d", "rot-c"];
const miniRads = ["rad-4", "rad-3", "rad-5", "rad-2"];

function MiniCard({ project, index }: { project: Project; index: number }) {
  const href = project.links[0]?.href;
  const github = project.links.find((l) => l.kind === "github");
  return (
    <article className={`sk-card sk-press ${miniRots[index % miniRots.length]} ${miniRads[index % miniRads.length]} flex h-full flex-col p-6`}>
      <div className="flex flex-1 flex-col">
        <p className="font-hand text-sm font-bold text-red">{project.status.label}</p>
        <h4 className="mt-1 font-display text-2xl leading-none">
          <a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-red">
            {project.name}
          </a>
        </h4>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-display text-lg text-ink transition-colors hover:text-red">
            {project.links[0]?.kind === "github" ? "View code" : "Visit site"}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {github && github.href !== href ? (
            <a href={github.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="text-ink transition-colors hover:text-red">
              <GitHubIcon className="h-5 w-5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
