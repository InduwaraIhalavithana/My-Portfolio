import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { deckNumber, guideSections, trackIds } from "@/data/guide";
import type { GuideText } from "@/i18n/guide/types";
import { SectionHeading } from "@/components/section-heading";
import { fill } from "./guide-style";

type DeckGridProps = {
  lang: string;
  ui: GuideText["ui"];
  sections: GuideText["sections"];
};

// Every deck as a card, grouped by track and numbered in learning order.
export function DeckGrid({ lang, ui, sections }: DeckGridProps) {
  return (
    <section id="decks" className="container-page scroll-mt-20 py-20 lg:py-28">
      <SectionHeading title={ui.decksTitle}>{ui.decksIntro}</SectionHeading>

      <div className="space-y-14">
        {trackIds.map((tr) => (
          <div key={tr}>
            <div className="reveal mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b pb-3">
              <h3 className="text-2xl font-extrabold">{ui.tracks[tr]}</h3>
              <p className="min-w-0 text-sm text-muted-foreground">{ui.trackIntro[tr]}</p>
            </div>
            {/* Wrapping flex, centred: a last row with fewer cards sits in the middle instead of leaving a hole at the right. */}
            <div className="flex flex-wrap justify-center gap-4">
              {guideSections
                .filter((d) => d.track === tr)
                .map((deck) => {
                  const number = deckNumber[deck.id];
                  const t = sections[deck.id];
                  return (
                    <Link
                      key={deck.id}
                      href={`/${lang}/guide/${deck.id}`}
                      className="group flex min-w-0 basis-full flex-col rounded-3xl border bg-card/70 p-6 break-words backdrop-blur-md transition-[transform,box-shadow] duration-500 motion-reduce:transition-none sm:basis-[calc((100%-1rem)/2)] xl:basis-[calc((100%-2rem)/3)] 2xl:basis-[calc((100%-3rem)/4)] [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:shadow-xl [@media(hover:hover)]:hover:shadow-primary/20"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-3xl"
                          aria-hidden
                        >
                          {deck.emoji}
                        </span>
                        <span className="font-heading text-4xl leading-none font-extrabold text-primary">
                          {String(number).padStart(2, "0")}
                        </span>
                      </div>
                      <h4 className="mt-5 text-lg font-bold">{t.title}</h4>
                      {t.character && <p className="mt-0.5 text-sm font-medium text-primary">{t.character.name}</p>}
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t.intro}</p>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t pt-3 text-sm">
                        <span className="text-muted-foreground">{fill(ui.slides, { count: deck.topics.length })}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
                          {ui.start}
                          <ArrowRight className="size-4 transition-transform motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
