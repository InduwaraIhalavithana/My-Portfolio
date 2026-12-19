import Image from "next/image";
import { ArrowRight, FileDown } from "lucide-react";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LinkedInIcon } from "@/components/brand-icons";
import { CountUp } from "@/components/count-up";
import { FadeIn } from "@/components/fade-in";
import { Magnetic } from "@/components/magnetic";
import { RoleLine } from "@/components/role-line";
import { Button } from "@/components/ui/button";

// Numbers and suffixes only; labels come from the dictionary in the same order.
const statValues: [number, string][] = [[projects.length, ""], [3, ""], [550, "+"], [10, ""]];

export function Hero({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const { hero, common } = dict;
  const words = site.name.split(" ");

  return (
    <section id="top" className="relative scroll-mt-16">
      <div className="container-page grid gap-12 pt-28 pb-12 sm:pt-32 lg:min-h-[44rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-28 lg:pb-16">
        <div className="min-w-0 lg:col-span-7">
          <FadeIn>
            <p className="text-base font-medium text-muted-foreground">
              {site.degreeShort}, {common.university}. {common.location}.
            </p>
          </FadeIn>

          {/* Letters are split only for the hover effect; the heading keeps one plain label. */}
          <h1
            aria-label={site.name}
            className="mt-5 text-[clamp(3rem,8.2vw,7.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em]"
          >
            {words.map((word) => (
              <span key={word} aria-hidden className="block">
                {[...word].map((ch, i) => (
                  <span key={i} className="letter">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <FadeIn delay={0.2}>
            <p className="mt-6 font-heading text-2xl font-semibold text-primary sm:text-3xl">{hero.role}</p>
            <div className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
              <RoleLine phrases={hero.phrases} typing={lang === "en"} label={hero.phrases.join(". ")} />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button size="lg" asChild className="h-12 rounded-full px-7 text-base font-bold">
                  <a href="#projects">
                    {hero.seeProjects} <ArrowRight />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button size="lg" variant="outline" asChild className="h-12 rounded-full px-6 text-base font-bold">
                  <a href={site.links.cv} download>
                    <FileDown /> {common.downloadCv}
                  </a>
                </Button>
              </Magnetic>
              <Button size="icon-lg" variant="outline" asChild className="rounded-full">
                <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon className="size-5" />
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} className="min-w-0 lg:col-span-5">
          <figure className="drift relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
            <div className="morph absolute inset-0 overflow-hidden bg-card shadow-[0_30px_80px_-20px] shadow-primary/40">
              <Image
                src={site.photo}
                alt={hero.portraitAlt}
                fill
                priority
                quality={90}
                sizes="(min-width: 1024px) 448px, 90vw"
                className="object-cover"
              />
            </div>
            {/* Project names floating around the portrait: decoration, the projects section has the real links. */}
            {projects.slice(0, 3).map((p, i) => (
              <span
                key={p.slug}
                aria-hidden
                className={
                  [
                    "bob absolute top-[12%] left-0 xl:-left-[8%]",
                    "bob absolute top-[46%] right-0 xl:-right-[6%] [animation-delay:-1s]",
                    "bob absolute bottom-[2%] left-[6%] [animation-delay:-2s]",
                  ][i] + " rounded-full border bg-card px-4 py-2 text-sm font-bold shadow-lg"
                }
              >
                {p.name}
              </span>
            ))}
          </figure>
        </FadeIn>
      </div>

      <dl className="container-page reveal grid grid-cols-2 gap-3 pb-16 sm:gap-4 lg:grid-cols-4 lg:pb-24">
        {statValues.map(([value, suffix], i) => (
          <div
            key={hero.stats[i]}
            className="flex flex-col-reverse justify-end gap-2 rounded-3xl border bg-card/70 p-5 backdrop-blur-md sm:p-7"
          >
            <dt className="text-sm leading-snug text-muted-foreground">{hero.stats[i]}</dt>
            <dd className="font-heading text-5xl leading-none font-extrabold tracking-tight text-primary sm:text-6xl">
              <CountUp value={value} suffix={suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
