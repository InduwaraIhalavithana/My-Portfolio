import type { Metadata, Viewport } from "next";
import { fontClasses } from "./fonts";
import { site } from "@/data/site";
import { en } from "@/i18n/dictionaries/en";
import { AuroraBackground } from "@/components/aurora-background";
import { PointerEffects } from "@/components/pointer-effects";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const title = `${site.name} · ${en.hero.role}`;
const { description } = en.meta;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description,
  openGraph: { type: "website", title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontClasses} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuroraBackground />
          <PointerEffects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
