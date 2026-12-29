"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SiteHeaderProps = {
  name: string;
  navigation: readonly { href: string; label: string }[];
  homeHref?: string;
  activeHref?: string;
};

export function SiteHeader({ name, navigation, homeHref = "#top", activeHref }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function dismissOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 768px)");
    function dismissOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }

    document.addEventListener("pointerdown", dismissOnOutsideClick);
    document.addEventListener("keydown", dismissOnEscape);
    desktop.addEventListener("change", dismissOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsideClick);
      document.removeEventListener("keydown", dismissOnEscape);
      desktop.removeEventListener("change", dismissOnDesktop);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-outline bg-background">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link href={homeHref} onClick={() => setIsOpen(false)} className="inline-flex min-w-0 items-center gap-2 font-heading text-sm leading-6 font-semibold hover:text-primary sm:text-base">
          <span className="shrink-0 font-mono text-sm font-normal text-primary" aria-hidden="true">&gt;_</span>
          <span>{name}</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "true" : undefined}
              className={`font-heading text-sm leading-5 font-medium tracking-[0.1px] hover:text-primary ${activeHref === item.href ? "text-primary" : "text-muted"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-outline bg-surface text-muted hover:border-outline-hover hover:text-foreground md:hidden"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!isOpen} className="border-t border-outline bg-surface md:hidden">
        <div className="page-container flex flex-col py-3">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={activeHref === item.href ? "true" : undefined}
              className={`py-3 font-heading text-sm font-medium hover:text-primary ${activeHref === item.href ? "text-primary" : "text-muted"}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
