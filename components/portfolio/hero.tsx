import { CodeXml, Download, Mail, UserRound } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="page-container border-b border-outline py-16 md:py-24"
    >
      <div className="flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-sm leading-5 text-primary">
            {profile.role}
          </p>
          <h1
            id="hero-title"
            className="text-[32px] leading-10 tracking-[-0.5px] text-balance md:text-[52px] md:leading-[60px] md:tracking-[-1px]"
          >
            {profile.name}
          </h1>
        </div>
        <p className="max-w-prose text-lg leading-7 text-pretty text-muted">
          {profile.description}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href="#projects"
            className="button bg-primary text-on-primary hover:opacity-90"
          >
            View Projects
          </a>

          <a
            href={profile.cvHref || ""}
            download
            className="button border border-outline bg-surface hover:border-outline-hover hover:bg-surface-raised"
          >
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 font-mono text-xs leading-4 text-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-primary"
          >
            <CodeXml size={16} className="shrink-0" aria-hidden="true" />{" "}
            github.com/FadlyMuhammad10
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-primary"
          >
            <UserRound size={16} className="shrink-0" aria-hidden="true" />{" "}
            linkedin.com/in/fadly-muhammad10
          </a>
        </div>
      </div>
    </section>
  );
}
