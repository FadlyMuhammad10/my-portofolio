import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { navigation, profile } from "@/data/portfolio";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader
        name={profile.name}
        navigation={navigation.map((item) => ({ ...item, href: `/${item.href}` }))}
        homeHref="/"
        activeHref="/#projects"
      />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </>
  );
}
