// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const visit = (path: string, headers: Record<string, string> = {}) =>
  proxy(new NextRequest(`https://example.com${path}`, { headers }));

describe("proxy", () => {
  // The study guide is English only; shared Sinhala and Tamil links must still open the same page.
  it.each([
    ["/si/guide", "/en/guide"],
    ["/ta/guide", "/en/guide"],
    ["/si/guide/dsa", "/en/guide/dsa"],
    ["/ta/guide/llm", "/en/guide/llm"],
  ])("sends %s to %s for good", (from, to) => {
    const res = visit(from);
    expect(res.status).toBe(308);
    expect(new URL(res.headers.get("location")!).pathname).toBe(to);
  });

  it("only runs on the root and the Sinhala and Tamil guide pages", () => {
    expect(config.matcher).not.toContain("/en/guide");
    expect(config.matcher).not.toContain("/si");
  });

  it("still opens the home page in the visitor's language", () => {
    const res = visit("/", { "accept-language": "ta-LK,ta;q=0.9" });
    expect(new URL(res.headers.get("location")!).pathname).toBe("/ta");
  });
});
