import type { Project } from "@/data/portfolio";

export type CaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type CaseStudyHeroContent = {
  project: Pick<Project, "name" | "repositoryHref">;
  title?: string;
  eyebrow: string;
  description: string;
  technologies: readonly string[];
  overviewImage: CaseStudyImage;
  applicationScreenshot: CaseStudyImage | null;
  screenshotPlaceholder: {
    title: string;
    description: string;
  };
};
