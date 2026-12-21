import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guideSections, roleIds, topicCount } from "@/data/guide";
import { guideLocale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Button } from "@/components/ui/button";

// A sample of topic names; they are technical terms, so they stay the same in every language.
const sampleTopics = [
  "Big-O",
  "SOLID",
  "Design patterns",
  "REST vs GraphQL",
  "JWT",
  "Docker",
  "SQL vs NoSQL",
  "XGBoost",
  "Transformers",
  "RAG",
  "LoRA",
  "MLOps",
];

export function GuideTeaser({ dict }: { dict: Dictionary }) {
  const t = dict.guideTeaser;
  const counts = [topicCount, guideSections.length, roleIds.length];

  return (
    <section id="guide" className="scroll-mt-16 py-12 lg:py-20">
      <div className="container-page">
        <div className="reveal grid gap-12 rounded-[2.5rem] bg-primary p-8 break-words text-primary-foreground sm:p-12 lg:grid-cols-12 lg:gap-12 lg:p-16 [&>*]:min-w-0">
          <div className="lg:col-span-7">
            <h2 className="display-title">{t.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">{t.intro}</p>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {t.points.map((p, i) => (
                <div key={p} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm leading-snug text-primary-foreground">{p}</dt>
                  <dd className="font-heading text-5xl leading-none font-semibold sm:text-6xl">{counts[i]}</dd>
                </div>
              ))}
            </dl>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-10 h-auto min-h-12 max-w-full py-2 whitespace-normal"
            >
              <Link href={`/${guideLocale}/guide`} hrefLang={guideLocale}>
                {t.cta}
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <ul className="flex flex-wrap content-center gap-2 lg:col-span-5" aria-label={t.sampleLabel}>
            {sampleTopics.map((label) => (
              <li
                key={label}
                className="rounded-full border border-primary-foreground/40 px-4 py-1.5 font-mono text-sm transition-transform hover:-translate-y-1 motion-reduce:transition-none"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
