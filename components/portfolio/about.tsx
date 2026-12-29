import { about } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="page-container border-b border-outline py-16 md:py-24"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
        <header className="flex flex-col gap-2">
          <h2 id="about-title" className="section-title">
            About
          </h2>
          <p className="font-mono text-xs leading-4 text-muted">
            {about.tagline}
          </p>
        </header>
        <div className="flex flex-col gap-8 md:col-span-2">
          <p>{about.description}</p>
          <div className="grid grid-cols-1 gap-8 border-t border-outline pt-4 sm:grid-cols-2">
            {about.highlights.map((highlight) => (
              <div key={highlight.title} className="flex flex-col gap-2">
                <h3 className="text-base leading-6">{highlight.title}</h3>
                <p className="text-muted">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
