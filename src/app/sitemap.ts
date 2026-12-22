import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { caseStudies } from "@/data/case-studies";
import { guideSections } from "@/data/guide";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: "/", priority: 1 },
    ...caseStudies.map((c) => ({ path: `/${c.kind}/${c.slug}`, priority: 0.8 })),
    { path: "/guide", priority: 0.9 },
    ...guideSections.map((s) => ({ path: `/guide/${s.id}`, priority: 0.7 })),
  ].map(({ path, priority }) => ({
    url: new URL(path, site.url).href,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
