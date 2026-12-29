import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CaseStudyFigure } from "@/components/case-study/case-study-figure";
import { CaseStudyHero } from "@/components/case-study/case-study-hero";
import { CaseStudySection } from "@/components/case-study/case-study-section";
import { DetailGrid } from "@/components/case-study/detail-grid";
import { storewellCaseStudy as study } from "@/data/case-studies/storewell-api";
import { goChatProject, profile } from "@/data/portfolio";

const title = `${study.title} — Case Study | ${profile.name}`;

export const metadata: Metadata = {
  title,
  description: study.description,
  openGraph: { title, description: study.description, type: "article", locale: "en_US" },
  twitter: { card: "summary", title, description: study.description },
};

export default function StorewellPage() {
  return (
    <>
      <CaseStudyHero study={study} />
      <CaseStudySection id="overview" title="Project Overview" subtitle="E-Commerce & POS Context">
        <p className="max-w-prose text-pretty">{study.overview.description}</p>
        <div className="border-t border-outline pt-2">
          <DetailGrid items={study.overview.details} />
        </div>
      </CaseStudySection>

      <CaseStudySection id="architecture" title="Full-Stack Architecture" subtitle="Frontend, NestJS, MySQL & Redis">
        <p className="max-w-prose text-pretty">{study.architecture.description}</p>
        <CaseStudyFigure image={study.architecture.image} sizes="(min-width: 1024px) 640px, calc(100vw - 48px)" />
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
          {study.architecture.layers.map(({ title, description, icon: Icon }) => (
            <article key={title} className="flex min-w-0 flex-col gap-2 rounded-lg border border-outline bg-surface p-6">
              <header className="flex items-center gap-1">
                <Icon size={16} className="shrink-0 text-primary" aria-hidden="true" />
                <h3 className="text-base leading-6">{title}</h3>
              </header>
              <p className="text-pretty text-muted">{description}</p>
            </article>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="frontend" title="Frontend Development" subtitle="Storefront & POS Interface">
        <DetailGrid items={study.frontend} />
      </CaseStudySection>

      <CaseStudySection id="backend" title="Backend Development" subtitle="NestJS & TypeScript Modules">
        <DetailGrid items={study.backend} />
      </CaseStudySection>

      <CaseStudySection id="database" title="Database & Caching" subtitle="MySQL + Redis Strategy">
        {study.database.map((item) => (
          <div key={item.title} className="flex flex-col gap-2">
            <h3 className="text-base leading-6">{item.title}</h3>
            <p className="max-w-prose text-pretty text-muted">{item.description}</p>
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection id="challenges" title="Challenges & Solutions" subtitle="Consistency & Integration">
        <ul className="flex max-w-prose flex-col gap-4 text-muted">
          {study.challenges.map((challenge) => (
            <li key={challenge.title} className="flex items-start gap-2">
              <span className="font-mono text-primary" aria-hidden="true">&gt;</span>
              <p className="text-pretty">
                <strong className="font-medium text-foreground">{challenge.title}:</strong>{" "}
                {challenge.description}
              </p>
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection id="roadmap" title="Decisions & Roadmap" subtitle="Implemented vs. Planned" last>
        <DetailGrid items={study.roadmap} />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-6">
          <span className="font-mono text-xs leading-4 text-muted">Previous Case Study</span>
          <Link href={goChatProject.caseStudyHref ?? `/#${goChatProject.slug}`} className="inline-flex items-center gap-1 font-heading text-sm leading-5 font-medium text-primary hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> {goChatProject.name}
          </Link>
        </div>
      </CaseStudySection>
    </>
  );
}
