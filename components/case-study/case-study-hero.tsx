import Link from "next/link";
import { ArrowLeft, CodeXml, Monitor } from "lucide-react";
import type { CaseStudyHeroContent } from "@/data/case-studies/types";
import { TechTags } from "@/components/portfolio/tech-tags";
import { CaseStudyFigure } from "./case-study-figure";

type CaseStudyHeroProps = {
  study: CaseStudyHeroContent;
};

export function CaseStudyHero({ study }: CaseStudyHeroProps) {
  return (
    <section
      aria-labelledby="case-study-title"
      className="page-container border-b border-outline pt-8 pb-16"
    >
      <div className="flex flex-col gap-6">
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1 font-heading text-sm leading-5 font-medium text-muted hover:text-primary"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </Link>
        </div>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-mono text-sm leading-5 text-primary">
              {study.eyebrow}
            </p>
            <h1
              id="case-study-title"
              className="text-[32px] leading-10 tracking-[-0.5px] text-balance md:text-[52px] md:leading-[60px] md:tracking-[-1px]"
            >
              {study.title ?? study.project.name}
            </h1>
            <p className="text-lg leading-7 text-pretty text-muted">
              {study.description}
            </p>
          </div>
          {/* <div className="shrink-0">
            <a href={study.project.repositoryHref} target="_blank" rel="noopener noreferrer" className="button border border-outline bg-surface hover:border-outline-hover hover:bg-surface-raised">
              <CodeXml size={16} aria-hidden="true" /> View on GitHub
            </a>
          </div> */}
        </div>
        <div className="text-muted">
          <TechTags items={study.technologies} />
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <CaseStudyFigure
              image={study.overviewImage}
              sizes="(min-width: 1024px) 559px, calc(100vw - 48px)"
            />
          </div>
          <div className="min-w-0 lg:col-span-5">
            {study.applicationScreenshot ? (
              <CaseStudyFigure
                image={study.applicationScreenshot}
                sizes="(min-width: 1024px) 393px, calc(100vw - 48px)"
              />
            ) : (
              <div className="flex h-full min-h-56 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-outline bg-surface p-8 text-center">
                <Monitor size={26} className="text-muted" aria-hidden="true" />
                <p className="font-heading leading-6 font-semibold">
                  {study.screenshotPlaceholder.title}
                </p>
                <p className="max-w-xs font-mono text-xs leading-4 text-muted">
                  {study.screenshotPlaceholder.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
