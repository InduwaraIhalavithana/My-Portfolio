import { ExternalLink, Hammer, Timer } from "lucide-react";
import { cn } from "@/lib/utils";
import { resources, trackIds } from "@/data/guide";
import type { GuideText } from "@/i18n/guide/types";
import { SectionHeading } from "@/components/section-heading";

const levels = ["beginner", "intermediate", "advanced"] as const;

type PracticeProps = {
  practice: GuideText["practice"];
  tracks: GuideText["ui"]["tracks"];
};

// Project ideas by level, free resources, and the one-minute self-test.
export function Practice({ practice, tracks }: PracticeProps) {
  return (
    <section id="practice" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading title={practice.title}>{practice.intro}</SectionHeading>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
          {trackIds
            .filter((t) => t !== "pro")
            .map((tr) => {
              return (
                <article
                  key={tr}
                  className="reveal h-full min-w-0 overflow-hidden rounded-[2rem] border bg-card/70 break-words backdrop-blur-md"
                >
                  <div className="flex items-center gap-2 border-b bg-primary/10 px-5 py-3">
                    <Hammer className="size-4 shrink-0 text-primary" />
                    <h3 className="font-bold text-primary">{tracks[tr]}</h3>
                  </div>
                  <div className="space-y-4 p-6">
                    {levels.map((lv, n) => (
                      <div key={lv}>
                        <p className="flex items-center gap-2 text-sm font-semibold">
                          <span className="flex gap-0.5" aria-hidden>
                            {levels.map((_, d) => (
                              <span
                                key={d}
                                className={cn("h-2.5 w-1.5 rounded-sm", d <= n ? "bg-primary" : "bg-muted")}
                              />
                            ))}
                          </span>
                          {practice.levels[lv]}
                        </p>
                        <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                          {practice.projects[tr][lv].map((p) => (
                            <li key={p} className="flex gap-2">
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="reveal min-w-0 rounded-[2rem] border bg-card/70 p-6 break-words backdrop-blur-md sm:p-8">
            <h3 className="text-lg font-semibold">{practice.resourcesTitle}</h3>
            <p className="text-sm text-muted-foreground">{practice.resourcesIntro}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {resources.map((r) => (
                <li key={r.id} className="sm:odd:last:col-span-2">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "group flex h-full flex-col rounded-2xl border bg-muted/60 p-3.5 transition-colors hover:bg-accent",
                    )}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold">
                      {r.name}
                      <ExternalLink className="size-3 opacity-50 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 text-xs text-muted-foreground">{practice.resources[r.id]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal min-w-0 self-start rounded-[2rem] bg-primary lg:sticky lg:top-24 p-6 text-primary-foreground break-words sm:p-8">
            <div className="flex items-center gap-2">
              <Timer className="size-5 shrink-0" />
              <h3 className="text-lg font-semibold">{practice.interviewTitle}</h3>
            </div>
            <ol className="mt-4 space-y-3">
              {practice.interview.map((step, n) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-foreground font-mono text-xs font-bold text-primary">
                    {n + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
