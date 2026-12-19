import { skillGroups } from "@/data/skills";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "@/components/section-heading";

export function Skills({ dict }: { dict: Dictionary }) {
  const t = dict.skills;

  return (
    <section id="skills" className="scroll-mt-16 py-20 lg:py-32">
      <div className="container-page">
        <SectionHeading title={t.title}>{t.intro}</SectionHeading>
        {/* One block per group: the group name, then its tools as pills that pop on hover. */}
        <dl className="lg:columns-2 lg:gap-4">
          {skillGroups.map((g) => (
            <div key={g.key} className="reveal mb-4 min-w-0 break-inside-avoid rounded-[2rem] border bg-card/70 p-6 backdrop-blur-md sm:p-8">
              <dt className="font-heading text-2xl font-extrabold text-primary sm:text-3xl">{t.groups[g.key]}</dt>
              <dd className="mt-5">
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border bg-background/70 px-4 py-2 text-base font-semibold transition-all duration-300 hover:scale-110 hover:-rotate-2 hover:bg-primary hover:text-primary-foreground motion-reduce:transition-none motion-reduce:hover:transform-none"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
