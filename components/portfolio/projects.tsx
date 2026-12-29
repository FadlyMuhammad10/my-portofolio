import { projects } from "@/data/portfolio";
import { ProjectCard } from "./project-card";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="page-container border-b border-outline py-16 md:py-24"
    >
      <header className="mb-12 flex flex-col gap-2">
        <h2 id="projects-title" className="section-title">
          Featured Projects
        </h2>
        <p className="max-w-prose text-muted">
          From live conversations to online checkout, I build the interfaces
          people use and the backend services that keep them in sync.
        </p>
      </header>
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
