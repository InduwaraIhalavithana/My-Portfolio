import type { DeckColor, Priority } from "@/data/guide";

// One lead colour for every deck: decks are told apart by their emoji, number and name, not by hue.
const lead = {
  text: "text-primary",
  bg: "bg-primary",
  soft: "bg-primary/15",
  softer: "bg-primary/5",
  border: "border-primary/40",
  ring: "ring-primary/30",
  fill: "fill-primary",
  stroke: "stroke-primary",
};

export const deckStyle: Record<DeckColor, typeof lead> = {
  primary: lead,
  conf: lead,
  share: lead,
  spark: lead,
  agri: lead,
};

export const priorityStyle: Record<Priority, string> = {
  must: "bg-primary text-primary-foreground border-transparent",
  should: "border-primary/50 text-primary",
  good: "border-border text-muted-foreground",
};

export const fill = (template: string, values: Record<string, number | string>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
