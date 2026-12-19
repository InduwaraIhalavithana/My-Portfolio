import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import { labs } from "@/data/labs";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon } from "@/components/brand-icons";
import { ProjectSlideshow } from "@/components/project-slideshow";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export function Labs({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.labs;

  return (
    <section id="labs" className="scroll-mt-16 py-20 lg:py-32">
      <div className="container-page">
        <SectionHeading title={t.title}>{t.intro}</SectionHeading>

        <div className="grid gap-16 lg:gap-24">
          {labs.map((lab) => {
            const text = t.items[lab.slug];
            return (
              // min-w-0 lets long Sinhala or Tamil words wrap instead of widening the grid.
              <article
                key={lab.slug}
                className="grid grid-cols-1 gap-8 break-words lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0"
              >
                <div className="flex flex-col lg:col-span-5">
                  <p className="text-sm font-medium text-primary">{text.tagline}</p>
                  <h3 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{lab.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{text.summary}</p>

                  <h4 className="mt-6 font-heading text-xl font-semibold">{t.stepsTitle}</h4>
                  <ol className="mt-2 border-t text-sm">
                    {text.steps.map((s, i) => (
                      <li key={s} className="flex gap-3 border-b py-2.5">
                        <span className="w-5 shrink-0 font-mono text-muted-foreground">{i + 1}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>

                  <h4 className="mt-6 font-heading text-xl font-semibold">{t.solvedTitle}</h4>
                  <ul className="mt-2 grid gap-2 text-sm">
                    {text.solved.map((s) => (
                      <li key={s} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.techStack}>
                    {lab.stack.map((s) => (
                      <li key={s} className="rounded-sm border bg-card px-2 py-1 font-mono text-xs">
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <Button asChild>
                      <Link href={`/${lang}/labs/${lab.slug}`} aria-label={`${t.fullStory}: ${lab.name}`}>
                        {t.fullStory} <ArrowRight />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href={lab.repo} target="_blank" rel="noreferrer">
                        <GitHubIcon /> {t.sourceCode}
                      </a>
                    </Button>
                    {lab.demo && (
                      <Button variant="outline" asChild>
                        <a href={lab.demo} target="_blank" rel="noreferrer">
                          <Play /> {t.watchDemo}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {/* The cover comes first, then the presentation slides. */}
                  <ProjectSlideshow
                    slides={[
                      { src: lab.cover, alt: `${lab.name} ${t.cover}`, fit: "cover" },
                      ...lab.slides.map((src, i) => ({
                        src,
                        alt: `${lab.name}: ${text.slides[i]}`,
                        caption: text.slides[i],
                        fit: "contain" as const,
                      })),
                    ]}
                    labels={{ previous: t.previousSlide, next: t.nextSlide, show: t.showSlide }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
