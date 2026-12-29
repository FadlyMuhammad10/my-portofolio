import { ArrowUpRight } from "lucide-react";
import { contacts } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="page-container py-16 md:py-24">
      <header className="mb-8 flex flex-col gap-2">
        <h2 id="contact-title" className="section-title">Contact</h2>
        <p className="max-w-prose text-muted">Available for full-stack projects, software engineering opportunities, and collaboration. Let’s talk about what you want to build.</p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {contacts.map((contact) => (
          <a key={contact.label} href={contact.href} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noopener noreferrer" : undefined} className="flex h-full min-w-0 flex-col justify-between gap-2 rounded-lg border border-outline bg-surface p-6 hover:border-outline-hover hover:bg-surface-raised">
            <div className="flex items-center justify-between gap-2">
              <span className="font-heading leading-6 font-semibold">{contact.label}</span>
              <ArrowUpRight size={16} className="text-muted" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs leading-4 wrap-anywhere text-primary">{contact.value}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
