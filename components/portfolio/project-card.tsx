import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CodeXml } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { TechTags } from "./tech-tags";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="overflow-hidden rounded-xl border border-outline bg-surface"
    >
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="relative h-56 border-b border-outline bg-surface-raised lg:col-span-5 lg:h-auto lg:border-r lg:border-b-0">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 406px, calc(100vw - 48px)"
            className="object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-6 p-6 md:p-8 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <header className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3
                  id={`${project.slug}-title`}
                  className="text-[26px] leading-[34px] tracking-[-0.25px]"
                >
                  {project.name}
                </h3>
                <span className="font-mono text-xs leading-4 text-primary">
                  {project.category}
                </span>
              </div>
              <p className="text-pretty text-muted">{project.description}</p>
            </header>
            <ul className="grid grid-cols-1 gap-2 text-muted sm:grid-cols-2">
              {project.features.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon
                    size={16}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="pt-1 text-muted">
              <TechTags items={project.technologies} />
            </div>
          </div>
          <footer className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-outline pt-4 font-heading text-sm leading-5 font-medium tracking-[0.1px]">
            {project.caseStudyHref ? (
              <Link
                href={project.caseStudyHref}
                className="inline-flex items-center gap-1 text-primary hover:underline"
                aria-label={`Read ${project.name} case study`}
              >
                Read Case Study <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <span className="text-muted">Case study coming soon</span>
            )}
            {/* <a href={project.repositoryHref} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} GitHub repository`} className="inline-flex items-center gap-1 text-muted hover:text-primary">
              <CodeXml size={16} aria-hidden="true" /> GitHub Repository
            </a> */}
          </footer>
        </div>
      </div>
    </article>
  );
}
