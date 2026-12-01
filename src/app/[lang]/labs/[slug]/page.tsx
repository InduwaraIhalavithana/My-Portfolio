import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesOf, findCaseStudy } from "@/data/case-studies";
import { hasLocale, locales } from "@/i18n/config";
import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study/case-study-page";

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudiesOf("labs").map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/labs/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const study = findCaseStudy("labs", slug);
  return hasLocale(lang) && study ? caseStudyMetadata(lang, study) : {};
}

export default async function LabPage({ params }: PageProps<"/[lang]/labs/[slug]">) {
  const { lang, slug } = await params;
  const study = findCaseStudy("labs", slug);
  if (!hasLocale(lang) || !study) notFound();
  return <CaseStudyPage lang={lang} study={study} />;
}
