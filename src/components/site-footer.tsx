import { cacheLife } from "next/cache";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Cached so the year is fixed at build time; every deploy rebuilds it.
async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter({ dict }: { dict: Dictionary }) {
  const links = [
    { href: site.links.github, label: "GitHub", external: true },
    { href: site.links.linkedin, label: "LinkedIn", external: true },
    { href: `mailto:${site.links.email}`, label: site.links.email, external: false },
    { href: site.links.cv, label: dict.common.downloadCv, external: false },
  ];

  return (
    <footer className="border-t">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-heading text-xl font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {dict.hero.role}, {dict.common.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="break-all text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col gap-1 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}
          </p>
          <p>{dict.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
