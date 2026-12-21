import { BadgeCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "@/components/section-heading";
import { fill } from "@/components/guide/guide-style";
import { guideSections } from "@/data/guide";

export function About({ dict }: { dict: Dictionary }) {
  const t = dict.about;

  return (
    <section id="about" className="scroll-mt-16 py-20 lg:py-32">
      <div className="container-page">
        <SectionHeading title={t.title} />
        <p className="reveal max-w-3xl font-heading text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
          {t.motto}
        </p>
        <div className="mt-16 grid gap-12 break-words lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="space-y-5 text-lg leading-relaxed lg:col-span-7">
            <p>
              {t.p1Start}
              <span className="font-semibold">{t.p1Strong}</span>
              {t.p1End}
            </p>
            <p className="text-muted-foreground">{fill(t.p2, { count: guideSections.length })}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="reveal rounded-[2rem] border bg-card/70 p-6 backdrop-blur-md">
              <p className="text-sm text-muted-foreground">{t.educationLabel}</p>
              <p className="mt-1 text-lg font-semibold">{t.degree}</p>
              <p className="text-muted-foreground">{dict.common.university}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                <BadgeCheck className="size-4 shrink-0" /> {t.studyStatus}
              </p>
            </div>
            <dl className="mt-4 border-t">
              {t.facts.map((f) => (
                <div key={f.label} className="grid gap-1 border-b py-3 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
