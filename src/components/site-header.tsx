"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { sectionIds, site } from "@/data/site";
import { guideLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon } from "@/components/brand-icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

type SiteHeaderProps = {
  lang: Locale;
  nav: Dictionary["nav"];
  /** Which page the header sits on; section links point back to the home page from the others. */
  page?: "home" | "guide" | "case-study";
  /** Path after the language segment, kept when switching language. The English-only guide switches to the home page. */
  path?: string;
};

export function SiteHeader({ lang, nav, page = "home", path }: SiteHeaderProps) {
  const sectionHref = (id: string) => (page === "home" ? `#${id}` : `/${lang}#${id}`);
  // The study guide is English only, so every language links to the English guide.
  const guideHref = `/${guideLocale}/guide`;
  // Section links, with the study guide page right after Research.
  const links = sectionIds.flatMap((id) => {
    const section = { key: id, href: sectionHref(id), label: nav[id], current: false };
    if (id !== "research") return [section];
    return [section, { key: "guide", href: guideHref, label: nav.guide, current: page === "guide" }];
  });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // On the home page, mark the section that covers the middle of the screen.
  useEffect(() => {
    if (page !== "home") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["top", ...sectionIds, "guide"]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [page]);

  const linkClass = (current: boolean) =>
    cn(
      "rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
      current ? "bg-foreground text-background" : "text-foreground/75 hover:bg-foreground hover:text-background",
    );

  // A floating pill. The header itself takes no height: pages leave room at the top for it.
  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center px-3 sm:top-4">
        <div className="pointer-events-auto relative flex w-full max-w-xl items-center justify-between gap-1 rounded-full border bg-card/85 py-1.5 pr-1.5 pl-5 shadow-lg backdrop-blur-xl xl:w-auto xl:max-w-none">
          <a
            href={page === "home" ? "#top" : `/${lang}`}
            className="mr-2 font-heading text-lg font-bold tracking-tight whitespace-nowrap"
          >
            {site.shortName}
            <span aria-hidden className="text-primary">
              .
            </span>
          </a>

          <nav aria-label={nav.sections} className="hidden items-center gap-0.5 xl:flex">
            {links.map((l) => {
              const current = l.current || active === l.key;
              return (
                <Link
                  key={l.key}
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  className={linkClass(current)}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5">
            <LanguageSwitcher lang={lang} label={nav.language} path={page === "guide" ? "" : (path ?? "")} />
            <Button variant="ghost" size="icon" asChild className="hidden rounded-full sm:inline-flex">
              <a href={site.links.github} target="_blank" rel="noreferrer" aria-label={nav.githubProfile}>
                <GitHubIcon className="size-5" />
              </a>
            </Button>
            <ThemeToggle label={nav.toggleTheme} />
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full xl:hidden"
              aria-label={open ? nav.closeMenu : nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {open && (
            <nav
              aria-label={nav.sections}
              className="absolute inset-x-0 top-full mt-2 rounded-3xl border bg-card/95 p-2 shadow-xl backdrop-blur-xl xl:hidden"
            >
              {links.map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-semibold hover:bg-foreground hover:text-background"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
