import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesOf, findCaseStudy } from "@/data/case-studies";
import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study/case-study-page";

export function generateStaticParams() {
  return caseStudiesOf("labs").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/labs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = findCaseStudy("labs", slug);
  return study ? caseStudyMetadata(study) : {};
}

export default async function LabPage({ params }: PageProps<"/labs/[slug]">) {
  const { slug } = await params;
  const study = findCaseStudy("labs", slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
