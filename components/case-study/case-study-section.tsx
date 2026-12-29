import type { ReactNode } from "react";

type CaseStudySectionProps = {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  last?: boolean;
};

export function CaseStudySection({ id, title, subtitle, children, last = false }: CaseStudySectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`page-container py-16 ${last ? "" : "border-b border-outline"}`}
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <header className="flex flex-col gap-1 lg:col-span-4">
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          <p className="font-mono text-xs leading-4 text-muted">{subtitle}</p>
        </header>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
