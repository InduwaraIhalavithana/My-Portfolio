import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ProjectCard } from "@/components/project-card";
import { ScrollRail } from "@/components/scroll-rail";
import { SectionHeading } from "@/components/section-heading";

export function Projects({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.projects;

  return (
    <section id="projects" className="scroll-mt-16 py-20 lg:py-32">
      <div className="container-page">
        <SectionHeading title={t.title}>{t.intro}</SectionHeading>
        <ScrollRail label={t.title} previousLabel={dict.research.previousSlide} nextLabel={dict.research.nextSlide}>
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} lang={lang} labels={t} />
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}
