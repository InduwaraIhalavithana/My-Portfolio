import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deckNumber, findDeck, guideSections, nextDeckOf } from "@/data/guide";
import { en as dict } from "@/i18n/dictionaries/en";
import { getGuideText } from "@/i18n/guide";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DeckPlayer } from "@/components/guide/deck-player";

export function generateStaticParams() {
  return guideSections.map((s) => ({ deck: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[deck]">): Promise<Metadata> {
  const { deck } = await params;
  if (!findDeck(deck)) return {};
  const g = await getGuideText();
  const s = g.sections[deck];
  return {
    title: `${s.title} · ${g.meta.title}`,
    description: s.intro,
    alternates: { canonical: `/guide/${deck}` },
    openGraph: { type: "website", title: s.title, description: s.intro, url: `/guide/${deck}` },
  };
}

export default async function DeckPage({ params }: PageProps<"/guide/[deck]">) {
  const { deck: deckId } = await params;
  const deck = findDeck(deckId);
  if (!deck) notFound();
  const g = await getGuideText();
  // Only this deck's words go to the browser.
  const topics = Object.fromEntries(deck.topics.map((t) => [t.id, g.topics[t.id]]));
  const next = nextDeckOf(deck.id);

  return (
    <>
      <SiteHeader nav={dict.nav} page="guide" />
      <main className="flex-1 pt-20">
        <DeckPlayer
          deck={deck}
          number={deckNumber[deck.id]}
          text={g.sections[deck.id]}
          topics={topics}
          ui={g.ui}
          next={next && { id: next.id, title: g.sections[next.id].title, emoji: next.emoji }}
        />
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
