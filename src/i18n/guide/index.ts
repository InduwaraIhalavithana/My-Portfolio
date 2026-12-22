import "server-only";
import type { GuideText } from "./types";

// The guide has its own dictionary so the main site's stays small.
export const getGuideText = (): Promise<GuideText> => import("./en").then((m) => m.guideEn);
