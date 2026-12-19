import { Bot, Brain, Layers, LineChart, type LucideIcon } from "lucide-react";
import { deckNumber, roleIds, rolePaths, type RoleId } from "@/data/guide";
import type { GuideText } from "@/i18n/guide/types";
import { SectionHeading } from "@/components/section-heading";

const roleIcon: Record<RoleId, LucideIcon> = { fullstack: Layers, ai: Bot, ml: LineChart, dl: Brain };

type RolePathsProps = {
  lang: string;
  paths: GuideText["paths"];
  sections: GuideText["sections"];
};

// The four roles, what each one does, and the order to learn the guide's sections in.
export function RolePaths({ lang, paths, sections }: RolePathsProps) {
  return (
    <section id="paths" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading title={paths.title}>{paths.intro}</SectionHeading>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
          {roleIds.map((id) => {
            const r = paths.roles[id];
            const Icon = roleIcon[id];
            return (
              <article
                key={id}
                className="reveal flex h-full min-w-0 flex-col rounded-[2rem] border bg-card/70 p-6 break-words backdrop-blur-md sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10">
                    <Icon className="size-6 text-primary" />
                  </span>
                  <h3 className="text-xl font-extrabold">{r.name}</h3>
                </div>
                <dl className="mt-5 grid gap-2 text-sm sm:grid-cols-3">
                  {(["does", "builds", "key"] as const).map((k) => (
                    <div key={k} className="rounded-2xl bg-muted/60 p-3">
                      <dt className="text-xs font-semibold text-primary">{paths.labels[k]}</dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">{r[k]}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm font-semibold text-muted-foreground">{paths.labels.steps}</p>
                <ol className="mt-2 flex flex-wrap items-center gap-y-2">
                  {rolePaths[id].map((sectionId, n) => (
                    <li key={sectionId} className="flex min-w-0 max-w-full items-center">
                      <a
                        href={`/${lang}/guide/${sectionId}`}
                        className="inline-flex max-w-full items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary"
                      >
                        <span className="grid size-4 shrink-0 place-items-center rounded-sm bg-primary font-mono text-[0.6rem] font-bold text-primary-foreground">
                          {deckNumber[sectionId]}
                        </span>
                        <span className="min-w-0">{sections[sectionId].title}</span>
                      </a>
                      {n < rolePaths[id].length - 1 && <span aria-hidden className="mx-1 h-px w-3 bg-border" />}
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-4 rounded-[2rem] border bg-card/70 p-6 backdrop-blur-md sm:p-8">
          <h3 className="font-semibold">{paths.overlapTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{paths.overlap}</p>
        </div>
      </div>
    </section>
  );
}
