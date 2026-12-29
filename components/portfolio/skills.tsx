import { skillGroups } from "@/data/portfolio";
import { TechTags } from "./tech-tags";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-container border-b border-outline py-16 md:py-24">
      <header className="mb-12 flex flex-col gap-2">
        <h2 id="skills-title" className="section-title">Skills &amp; Expertise</h2>
        <p className="text-muted">Technical expertise and collaboration skills for building useful, reliable software.</p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map(({ title, icon: Icon, items, fullWidth }) => (
          <article
            key={title}
            className={`flex h-full flex-col gap-4 rounded-lg border border-outline bg-surface p-6 ${fullWidth ? "md:col-span-2" : ""}`}
          >
            <header className="flex items-center gap-2">
              <Icon size={20} className="shrink-0 text-primary" aria-hidden="true" />
              <h3 className="text-xl leading-7">{title}</h3>
            </header>
            <TechTags items={items} />
          </article>
        ))}
      </div>
    </section>
  );
}
