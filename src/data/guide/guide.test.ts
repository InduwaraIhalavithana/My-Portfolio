import { describe, expect, it } from "vitest";
import { guideEn } from "@/i18n/guide/en";
import type { GuideText } from "@/i18n/guide/types";
import { chartIds, guideSections, nextDeckOf, resources, roleIds, rolePaths, trackIds } from ".";

// The guide is English only (owner, 2026-12-21).
const texts: Record<string, GuideText> = { en: guideEn };
const allTopics = guideSections.flatMap((s) => s.topics);

describe("study guide data", () => {
  it("has unique section and topic ids", () => {
    const sections = guideSections.map((s) => s.id);
    const topics = allTopics.map((t) => t.id);
    expect(new Set(sections).size).toBe(sections.length);
    expect(new Set(topics).size).toBe(topics.length);
  });

  it("puts every deck in a known track, in track order", () => {
    const order = guideSections.map((s) => trackIds.indexOf(s.track));
    expect(order.every((t) => t >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("chains every deck to the next one, ending at the last", () => {
    guideSections.forEach((s, i) => expect(nextDeckOf(s.id)?.id).toBe(guideSections[i + 1]?.id));
  });

  it("gives every topic a picture and only known charts", () => {
    const pictures = ["flow", "cycle", "layers", "table", ...chartIds];
    for (const t of allTopics) {
      expect(t.emoji.trim(), t.id).not.toBe("");
      if (t.visual) expect(pictures, t.id).toContain(t.visual);
    }
  });

  it("builds role paths only from real decks", () => {
    const ids = new Set(guideSections.map((s) => s.id));
    for (const role of roleIds) for (const id of rolePaths[role]) expect(ids.has(id), `${role}: ${id}`).toBe(true);
  });

  // Each deck builds on the ones before it, so a role path may skip decks but never go back.
  it("keeps every role path in deck order", () => {
    const place = guideSections.map((s) => s.id);
    for (const role of roleIds) {
      const steps = rolePaths[role].map((id) => place.indexOf(id));
      expect(steps, role).toEqual([...steps].sort((a, b) => a - b));
    }
  });

  it("links resources over https with unique ids", () => {
    expect(new Set(resources.map((r) => r.id)).size).toBe(resources.length);
    for (const r of resources) expect(r.url).toMatch(/^https:\/\//);
  });
});

describe.each(Object.entries(texts))("study guide text (%s)", (_, g) => {
  it("names every deck and topic, and nothing else", () => {
    expect(Object.keys(g.sections).sort()).toEqual(guideSections.map((s) => s.id).sort());
    expect(Object.keys(g.topics).sort()).toEqual(allTopics.map((t) => t.id).sort());
  });

  it.each(guideSections)("deck $id has a character, a recap and a knowledge check", (deck) => {
    const s = g.sections[deck.id];
    expect(s.character?.name).toBeTruthy();
    expect(s.character?.says).toBeTruthy();
    expect(s.recap?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(s.quiz).toHaveLength(deck.quiz.length);
    expect(deck.tools.length).toBeGreaterThanOrEqual(4);
    expect(s.toolbox?.rows).toHaveLength(deck.tools.length);
    expect(s.toolbox?.choose.length ?? 0).toBeGreaterThanOrEqual(2);
    s.quiz?.forEach((q, i) => {
      expect(q.options).toHaveLength(4);
      expect(deck.quiz[i]).toBeLessThan(q.options.length);
      expect(q.why).toBeTruthy();
    });
  });

  it.each(allTopics)("slide $id has its definition, analogy, scenario, use-when, pitfall and picture text", (topic) => {
    const t = g.topics[topic.id];
    for (const field of [t.title, t.line, t.analogy, t.example ?? ""]) expect(field.trim()).not.toBe("");
    // First item: when to use it. Second: one pitfall, shown under "Watch out".
    expect(t.use).toHaveLength(2);
    expect(t.compare?.length ?? 0).toBe(topic.compare?.length ?? 0);
    if (topic.visual === "flow" || topic.visual === "cycle" || topic.visual === "layers") {
      expect(t.labels?.length ?? 0).toBeGreaterThanOrEqual(2);
    }
    if (topic.visual === "tree" && t.labels) expect(t.labels).toHaveLength(7);
    if (topic.visual === "table") {
      expect(t.table?.head.length).toBeGreaterThan(0);
      for (const row of t.table?.rows ?? []) expect(row).toHaveLength(t.table!.head.length);
    }
  });

  it("describes every resource", () => {
    expect(Object.keys(g.practice.resources).sort()).toEqual(resources.map((r) => r.id).sort());
  });
});
