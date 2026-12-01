import "server-only";
import type { Locale } from "../config";
import type { CaseStudyText } from "./types";

// Separate from the main dictionaries so the home page stays small.
const texts: Record<Locale, () => Promise<CaseStudyText>> = {
  en: () => import("./en").then((m) => m.caseEn),
  si: () => import("./si").then((m) => m.caseSi),
  ta: () => import("./ta").then((m) => m.caseTa),
};

export const getCaseStudyText = (locale: Locale) => texts[locale]();
