import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { caseStudies } from "@/data/case-studies";
import { guideSections } from "@/data/guide";
import { guideLocale, locales } from "@/i18n/config";

// One entry per language page, each pointing at its translations so search engines pair them up.
// The study guide is English only, so its pages have one entry each.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    ...caseStudies.map((c) => ({ path: `/${c.kind}/${c.slug}`, priority: 0.8 })),
  ];
  const guidePages = [
    { path: "/guide", priority: 0.9 },
    ...guideSections.map((s) => ({ path: `/guide/${s.id}`, priority: 0.7 })),
  ].map(({ path, priority }) => ({
    url: `${site.url}/${guideLocale}${path}`,
    changeFrequency: "monthly" as const,
    priority,
  }));
  const translated = pages.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`]));
    return locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
  return [...translated, ...guidePages];
}
