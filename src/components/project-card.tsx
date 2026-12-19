import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon } from "@/components/brand-icons";
import { Button } from "@/components/ui/button";

type ProjectCardProps = {
  project: Project;
  lang: Locale;
  labels: Dictionary["projects"];
};

// One card in the projects rail: the cover on top (it carries the colour), the facts below.
export function ProjectCard({ project, lang, labels }: ProjectCardProps) {
  const text = labels.items[project.slug];

  return (
    <article className="group flex w-[min(33rem,86vw)] shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] border bg-card break-words transition-[transform,box-shadow] duration-500 ease-out motion-reduce:transition-none motion-reduce:hover:transform-none hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25 [&_*]:min-w-0">
      <div className="relative aspect-video overflow-hidden bg-[#0b1220]">
        <Image
          src={project.cover}
          alt={`${project.name} ${labels.cover}`}
          fill
          sizes="(min-width: 640px) 528px, 86vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-4xl leading-none font-extrabold tracking-tight">{project.name}</h3>
        <p className="mt-3 font-heading text-lg font-semibold text-primary">{text.tagline}</p>
        <p className="mt-1 text-sm text-muted-foreground">{text.context}</p>

        <p className="mt-5 leading-relaxed">{text.summary}</p>

        <ul className="mt-5 grid gap-2.5 text-sm">
          {text.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-muted/60 p-4">
          {project.stats.map((value, i) => (
            <div key={text.stats[i]} className="flex flex-col-reverse gap-1">
              <dt className="text-xs leading-tight text-muted-foreground">{text.stats[i]}</dt>
              <dd className="font-heading text-3xl leading-none font-extrabold text-primary">{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={labels.techStack}>
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border bg-background/60 px-2.5 py-1 font-mono text-xs">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <Button size="lg" asChild className="rounded-full font-bold">
            <Link href={`/${lang}/projects/${project.slug}`} aria-label={`${labels.fullStory}: ${project.name}`}>
              {labels.fullStory} <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full">
            <a href={project.repo} target="_blank" rel="noreferrer">
              <GitHubIcon /> {labels.sourceCode}
            </a>
          </Button>
          {project.demo && (
            <Button size="lg" variant="outline" asChild className="rounded-full">
              <a href={project.demo} target="_blank" rel="noreferrer">
                <Play /> {labels.watchDemo}
              </a>
            </Button>
          )}
          {project.live && (
            <Button size="lg" variant="outline" asChild className="rounded-full">
              <a href={project.live} target="_blank" rel="noreferrer">
                {labels.liveDemo}
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
