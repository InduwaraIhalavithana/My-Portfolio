import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesOf, findCaseStudy } from "@/data/case-studies";
import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study/case-study-page";

export function generateStaticParams() {
  return caseStudiesOf("projects").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = findCaseStudy("projects", slug);
  return study ? caseStudyMetadata(study) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = findCaseStudy("projects", slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
