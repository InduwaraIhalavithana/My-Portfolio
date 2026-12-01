import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  ExternalLink,
  Images,
  Info,
  Lightbulb,
  Play,
  Puzzle,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { caseStudies, shotsOf, type CaseStudy } from "@/data/case-studies";
import { labs } from "@/data/labs";
import { projects, type Accent } from "@/data/projects";
import { locales, type Locale } from "@/i18n/config";
import { getCaseStudyText } from "@/i18n/case-studies";
import { getDictionary } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

// Tailwind needs full class names in the source, so each accent spells them out.
const accents: Record<Accent, { text: string; soft: string; border: string; top: string }> = {
  agri: { text: "text-agri", soft: "bg-agri/10", border: "border-agri/30", top: "border-t-agri" },
  share: { text: "text-share", soft: "bg-share/10", border: "border-share/30", top: "border-t-share" },
  conf: { text: "text-conf", soft: "bg-conf/10", border: "border-conf/30", top: "border-t-conf" },
};

const pathOf = (c: CaseStudy) => `/${c.kind}/${c.slug}`;

function introOf(dict: Dictionary, c: CaseStudy): { tagline: string; summary: string } {
  const project = projects.find((p) => p.slug === c.slug);
  if (project) return dict.projects.items[project.slug];
  const lab = labs.find((l) => l.slug === c.slug)!;
  return dict.labs.items[lab.slug];
}

export async function caseStudyMetadata(lang: Locale, study: CaseStudy): Promise<Metadata> {
  const { tagline, summary } = introOf(await getDictionary(lang), study);
  const title = `${study.name}: ${tagline}`;
  const url = `/${lang}${pathOf(study)}`;
  return {
    title,
    description: summary,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${pathOf(study)}`])),
    },
    openGraph: { type: "website", title, description: summary, url, images: [study.cover] },
  };
}

function Block({ id, icon, title, children }: { id: string; icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="pt-14">
      <Reveal>
        <h2 id={id} className="flex items-center gap-2.5 text-2xl font-bold sm:text-3xl">
          {icon} {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

export async function CaseStudyPage({ lang, study }: { lang: Locale; study: CaseStudy }) {
  const [dict, t] = await Promise.all([getDictionary(lang), getCaseStudyText(lang)]);
  const intro = introOf(dict, study);
  const text = t.items[study.slug];
  const a = accents[study.accent];
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <>
      <SiteHeader lang={lang} nav={dict.nav} page="case-study" path={pathOf(study)} />
      {/* min-w-0 and break-words let long Sinhala or Tamil words wrap on phones. */}
      <main className="container-page w-full flex-1 pt-8 pb-20 break-words [&_*]:min-w-0">
        <Link
          href={`/${lang}#${study.kind}`}
          className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 shrink-0" /> {t.back}
        </Link>

        <div
          className={cn(
            "mt-4 grid grid-cols-1 items-center gap-8 rounded-3xl border p-5 sm:p-8 lg:grid-cols-2",
            a.soft,
            a.border,
          )}
        >
          <div>
            <p className={cn("font-mono text-xs font-semibold tracking-wide uppercase", a.text)}>{intro.tagline}</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{study.name}</h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">{intro.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild>
                <a href={study.repo} target="_blank" rel="noreferrer">
                  <GitHubIcon /> {dict.projects.sourceCode}
                </a>
              </Button>
              {study.demo && (
                <Button variant="outline" asChild>
                  <a href={study.demo} target="_blank" rel="noreferrer">
                    <Play /> {dict.projects.watchDemo}
                  </a>
                </Button>
              )}
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border bg-[#0b1220] shadow-lg">
            <Image
              src={study.cover}
              alt={`${study.name} ${dict.projects.cover}`}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
          <Block id="problem" icon={<CircleAlert className="size-6 shrink-0 text-share" />} title={t.problem}>
            <ul className="mt-5 grid gap-3">
              {text.problem.map((p) => (
                <li key={p} className="rounded-xl border border-share/30 bg-share/10 p-4 leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </Block>
          <Block id="solution" icon={<Lightbulb className="size-6 shrink-0 text-agri" />} title={t.solution}>
            <ol className="mt-5 grid gap-3">
              {text.solution.map((s, i) => (
                <li key={s} className="flex gap-3 rounded-xl border border-agri/30 bg-agri/10 p-4 leading-relaxed">
                  <span className="shrink-0 font-heading text-lg font-bold text-agri">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Block>
        </div>

        <Block id="screens" icon={<Images className={cn("size-6 shrink-0", a.text)} />} title={t.screens[study.kind]}>
          <p className="mt-2 text-sm text-muted-foreground">{t.screensNote[study.kind]}</p>
          <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {shotsOf(study).map((src, i) => (
              <li key={src}>
                <figure>
                  <a
                    href={src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.openImage}: ${text.shots[i]}`}
                    className="block overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Image
                      src={src}
                      alt={`${study.name}: ${text.shots[i]}`}
                      width={study.shots.width}
                      height={study.shots.height}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-2 text-sm text-muted-foreground">{text.shots[i]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="tools" icon={<Wrench className={cn("size-6 shrink-0", a.text)} />} title={t.tools}>
          <p className="mt-2 text-muted-foreground">{t.toolsIntro}</p>
          <dl className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {study.tools.map((tool, i) => (
              <div key={tool} className={cn("rounded-xl border border-t-4 bg-card p-5", a.top)}>
                <dt className={cn("font-heading text-lg font-bold", a.text)}>{tool}</dt>
                <dd className="mt-1.5 leading-relaxed">{text.tools[i]}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="challenges" icon={<Puzzle className="size-6 shrink-0 text-spark" />} title={t.challenges}>
          <ul className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {text.challenges.map((c) => (
              <li key={c.problem} className="rounded-xl border bg-card p-5 leading-relaxed">
                <p className="text-sm font-semibold text-share">{t.hard}</p>
                <p className="mt-1">{c.problem}</p>
                <p className="mt-4 text-sm font-semibold text-agri">{t.fix}</p>
                <p className="mt-1">{c.fix}</p>
              </li>
            ))}
          </ul>
        </Block>

        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
          <Block id="limits" icon={<Info className="size-6 shrink-0 text-muted-foreground" />} title={t.limits}>
            <ul className="mt-5 grid list-disc gap-2 pl-5 leading-relaxed">
              {text.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Block>
          <Block id="links" icon={<ExternalLink className={cn("size-6 shrink-0", a.text)} />} title={t.links}>
            <ul className="mt-5 flex flex-wrap gap-2">
              {study.links.map((l) => (
                <li key={l.href}>
                  <Button variant="outline" asChild className="h-auto py-2 whitespace-normal">
                    <a href={l.href} target="_blank" rel="noreferrer">
                      <ExternalLink /> {t.linkLabels[l.kind]}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <Link
          href={`/${lang}${pathOf(next)}`}
          className="mt-16 flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition hover:bg-accent sm:p-6"
        >
          <span>
            <span className="block text-sm text-muted-foreground">{t.next}</span>
            <span className="font-heading text-xl font-bold">{next.name}</span>
          </span>
          <ArrowRight className="size-6 shrink-0" />
        </Link>
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
