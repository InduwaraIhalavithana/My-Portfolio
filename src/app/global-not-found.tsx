import type { Metadata } from "next";
import { AuroraBackground } from "@/components/aurora-background";
import { NotFoundView } from "@/components/not-found-view";
import { ThemeProvider } from "@/components/theme-provider";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404" };

// Used for any address that matches no route. It bypasses the layout, so it sets up fonts, theme and background itself.
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontClasses} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuroraBackground />
          <NotFoundView />
        </ThemeProvider>
      </body>
    </html>
  );
}
