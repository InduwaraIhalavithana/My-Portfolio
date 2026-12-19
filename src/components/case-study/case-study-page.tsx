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
import { caseStudies, shotsOf, type CaseStudy } from "@/data/case-studies";
import { labs } from "@/data/labs";
import { projects } from "@/data/projects";
import { locales, type Locale } from "@/i18n/config";
import { getCaseStudyText } from "@/i18n/case-studies";
import { getDictionary } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon } from "@/components/brand-icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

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
    <section aria-labelledby={id} className="reveal pt-16">
      <h2 id={id} className="flex items-center gap-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/12">{icon}</span> {title}
      </h2>
      {children}
    </section>
  );
}

export async function CaseStudyPage({ lang, study }: { lang: Locale; study: CaseStudy }) {
  const [dict, t] = await Promise.all([getDictionary(lang), getCaseStudyText(lang)]);
  const intro = introOf(dict, study);
  const text = t.items[study.slug];
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <>
      <SiteHeader lang={lang} nav={dict.nav} page="case-study" path={pathOf(study)} />
      {/* min-w-0 and break-words let long Sinhala or Tamil words wrap on phones. */}
      <main className="w-full flex-1 break-words [&_*]:min-w-0">
        <div>
          <div className="container-page pt-24 pb-6 lg:pb-10">
            <Link
              href={`/${lang}#${study.kind}`}
              className="inline-flex items-center gap-1.5 rounded-full border bg-card/70 px-4 py-2.5 text-sm font-medium backdrop-blur-md hover:bg-card"
            >
              <ArrowLeft className="size-4 shrink-0" /> {t.back}
            </Link>
            <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-heading text-xl font-semibold text-primary">{intro.tagline}</p>
                <h1 className="mt-2 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-tighter">
                  {study.name}
                </h1>
                <p className="mt-5 leading-relaxed text-muted-foreground">{intro.summary}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  <Button size="lg" asChild className="rounded-full font-bold">
                    <a href={study.repo} target="_blank" rel="noreferrer">
                      <GitHubIcon /> {dict.projects.sourceCode}
                    </a>
                  </Button>
                  {study.demo && (
                    <Button size="lg" variant="outline" asChild className="rounded-full">
                      <a href={study.demo} target="_blank" rel="noreferrer">
                        <Play /> {dict.projects.watchDemo}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-[2rem] border bg-[#0b1220] shadow-2xl shadow-primary/20 lg:col-span-7">
                <Image
                  src={study.cover}
                  alt={`${study.name} ${dict.projects.cover}`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container-page pb-24">
          <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
            <Block id="problem" icon={<CircleAlert className="size-6 shrink-0 text-primary" />} title={t.problem}>
              <ul className="mt-5 grid gap-3">
                {text.problem.map((p) => (
                  <li key={p} className="rounded-3xl border bg-card/70 p-5 leading-relaxed backdrop-blur-md">
                    {p}
                  </li>
                ))}
              </ul>
            </Block>
            <Block id="solution" icon={<Lightbulb className="size-6 shrink-0 text-primary" />} title={t.solution}>
              <ol className="mt-5 grid gap-3">
                {text.solution.map((s, i) => (
                  <li key={s} className="flex gap-4 rounded-3xl border bg-card/70 p-5 leading-relaxed backdrop-blur-md">
                    <span className="shrink-0 font-heading text-2xl leading-none font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </Block>
          </div>

          <Block id="screens" icon={<Images className="size-6 shrink-0 text-primary" />} title={t.screens[study.kind]}>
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
                      className="group block overflow-hidden rounded-3xl border bg-card transition-[transform,box-shadow] duration-500 hover:shadow-xl hover:shadow-primary/20 motion-reduce:transition-none motion-reduce:hover:transform-none [@media(hover:hover)]:hover:-translate-y-1"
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

          <Block id="tools" icon={<Wrench className="size-6 shrink-0 text-primary" />} title={t.tools}>
            <p className="mt-2 text-muted-foreground">{t.toolsIntro}</p>
            <dl className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {study.tools.map((tool, i) => (
                <div key={tool} className="rounded-3xl border bg-card/70 p-6 backdrop-blur-md">
                  <dt className="font-heading text-xl font-semibold">{tool}</dt>
                  <dd className="mt-1.5 leading-relaxed">{text.tools[i]}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="challenges" icon={<Puzzle className="size-6 shrink-0 text-primary" />} title={t.challenges}>
            <ul className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {text.challenges.map((c) => (
                <li key={c.problem} className="rounded-3xl border bg-card/70 p-6 leading-relaxed backdrop-blur-md">
                  <p className="text-sm font-semibold text-muted-foreground">{t.hard}</p>
                  <p className="mt-1">{c.problem}</p>
                  <p className="mt-4 text-sm font-semibold text-primary">{t.fix}</p>
                  <p className="mt-1">{c.fix}</p>
                </li>
              ))}
            </ul>
          </Block>

          <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
            <Block id="limits" icon={<Info className="size-6 shrink-0 text-primary" />} title={t.limits}>
              <ul className="mt-5 grid list-disc gap-2 pl-5 leading-relaxed">
                {text.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>
            <Block id="links" icon={<ExternalLink className="size-6 shrink-0 text-primary" />} title={t.links}>
              <ul className="mt-5 flex flex-wrap gap-2">
                {study.links.map((l) => (
                  <li key={l.href}>
                    <Button
                      variant="outline"
                      asChild
                      className="h-auto rounded-full bg-card/70 px-5 py-2.5 whitespace-normal"
                    >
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
            className="group reveal mt-20 flex items-center justify-between gap-4 rounded-[2rem] bg-primary p-6 text-primary-foreground transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/30 motion-reduce:transition-none sm:p-10"
          >
            <span>
              <span className="block text-sm">{t.next}</span>
              <span className="font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">{next.name}</span>
            </span>
            <ArrowRight className="size-8 shrink-0 transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-2" />
          </Link>
        </div>
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
