import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-outline">
      <div className="page-container flex flex-col items-start justify-between gap-4 py-8 font-mono text-xs leading-4 text-muted sm:flex-row sm:items-center">
        <p>
          {profile.name} — {profile.role}
        </p>
      </div>
    </footer>
  );
}
