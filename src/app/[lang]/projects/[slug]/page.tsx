import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesOf, findCaseStudy } from "@/data/case-studies";
import { hasLocale, locales } from "@/i18n/config";
import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study/case-study-page";

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudiesOf("projects").map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const study = findCaseStudy("projects", slug);
  return hasLocale(lang) && study ? caseStudyMetadata(lang, study) : {};
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const study = findCaseStudy("projects", slug);
  if (!hasLocale(lang) || !study) notFound();
  return <CaseStudyPage lang={lang} study={study} />;
}
