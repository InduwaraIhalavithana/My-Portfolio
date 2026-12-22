import { Geist, Geist_Mono, Noto_Sans_Sinhala, Noto_Sans_Tamil, Bricolage_Grotesque } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Variable width axis lets the hero name settle from condensed to full width.
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
});
// Only for the study guide slide on translation (React deck), whose example shows Sinhala and Tamil words.
// Used only through the font-multilingual class: in a site-wide font list, joined emoji would download them too.
const sinhala = Noto_Sans_Sinhala({ variable: "--font-sinhala", subsets: ["sinhala"], preload: false });
const tamil = Noto_Sans_Tamil({ variable: "--font-tamil", subsets: ["tamil"], preload: false });

// Class names that put every font variable on <html>.
export const fontClasses = [geistSans, geistMono, display, sinhala, tamil].map((f) => f.variable).join(" ");
