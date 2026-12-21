import "server-only";
import type { GuideText } from "./types";

// The guide has its own dictionary so the main site's stay small. It is in English only
// (owner, 2026-12-21); the rest of the site stays in English, Sinhala and Tamil.
export const getGuideText = (): Promise<GuideText> => import("./en").then((m) => m.guideEn);
