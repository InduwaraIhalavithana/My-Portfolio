import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { guideSections, topicCount, trackIds } from "@/data/guide";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getGuideText } from "@/i18n/guide";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FadeIn } from "@/components/fade-in";
import { DeckGrid } from "@/components/guide/deck-grid";
import { fill } from "@/components/guide/guide-style";
import { Practice } from "@/components/guide/practice";
import { RolePaths } from "@/components/guide/role-paths";
import { Button } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[lang]/guide">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const g = await getGuideText(lang);
  return {
    title: g.meta.title,
    description: g.meta.description,
    alternates: {
      canonical: `/${lang}/guide`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/guide`])),
    },
    openGraph: { type: "website", title: g.meta.title, description: g.meta.description, url: `/${lang}/guide` },
    twitter: { card: "summary_large_image", title: g.meta.title, description: g.meta.description },
  };
}

export default async function GuidePage({ params }: PageProps<"/[lang]/guide">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, g] = await Promise.all([getDictionary(lang), getGuideText(lang)]);
  const { ui } = g;
  // Only what the deck cards need, so the page stays light.
  const cardText = Object.fromEntries(
    guideSections.map((s) => [
      s.id,
      { title: g.sections[s.id].title, intro: g.sections[s.id].intro, character: g.sections[s.id].character },
    ]),
  );

  const stats = [
    { value: `${guideSections.length}`, label: ui.decksTitle },
    { value: `${topicCount}`, label: ui.stats.topics },
    { value: `${locales.length}`, label: ui.stats.languages },
  ];

  return (
    <>
      <SiteHeader lang={lang} nav={dict.nav} page="guide" />
      <main className="flex-1 break-words">
        <section id="top">
          <div className="container-page grid gap-12 pt-24 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-24 [&>*]:min-w-0">
            <FadeIn className="lg:col-span-7">
              <a
                href={`/${lang}`}
                className="mb-8 inline-flex items-center gap-1.5 rounded-full border bg-card/70 px-4 py-2.5 text-sm font-medium backdrop-blur-md hover:bg-card"
              >
                <ArrowLeft className="size-4 shrink-0" />
                {ui.backToPortfolio}
              </a>
              <h1 className="display-title">{ui.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {fill(ui.intro, { count: guideSections.length })}
              </p>
              <p className="mt-4 max-w-2xl text-sm font-medium">{ui.priorityHint}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-auto min-h-11 max-w-full rounded-full py-2 font-bold whitespace-normal"
                >
                  <a href={`/${lang}/guide/${guideSections[0].id}`}>
                    {ui.start}: {guideSections[0].emoji} {g.sections[guideSections[0].id].title}
                    <ArrowRight />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-auto min-h-11 max-w-full rounded-full bg-card/70 py-2 whitespace-normal"
                >
                  <a href="#paths">
                    <Compass />
                    {g.paths.title}
                  </a>
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <dl className="grid grid-cols-3 gap-3">
                {stats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col-reverse gap-1 rounded-3xl border bg-card/70 p-4 backdrop-blur-md sm:p-5"
                  >
                    <dt className="text-sm leading-snug text-muted-foreground">{label}</dt>
                    <dd className="font-heading text-4xl leading-none font-extrabold text-primary sm:text-5xl">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex flex-wrap gap-2" aria-hidden>
                {guideSections.map((s) => (
                  <li
                    key={s.id}
                    className="grid size-11 place-items-center rounded-2xl border bg-card/70 text-xl backdrop-blur-md"
                  >
                    {s.emoji}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 divide-y rounded-3xl border bg-card/70 px-5 backdrop-blur-md">
                {trackIds.map((tr) => (
                  <li key={tr} className="py-3 text-sm leading-relaxed">
                    <span className="font-semibold">{ui.tracks[tr]}</span>
                    <span className="text-muted-foreground"> · {ui.trackIntro[tr]}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </section>

        <DeckGrid lang={lang} ui={ui} sections={cardText} />
        <RolePaths lang={lang} paths={g.paths} sections={g.sections} />
        <Practice practice={g.practice} tracks={ui.tracks} />
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
