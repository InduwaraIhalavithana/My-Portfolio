import type { Metadata } from "next";
import { en as dict } from "@/i18n/dictionaries/en";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { GuideTeaser } from "@/components/sections/guide-teaser";
import { Hero } from "@/components/sections/hero";
import { Labs } from "@/components/sections/labs";
import { Projects } from "@/components/sections/projects";
import { Research } from "@/components/sections/research";
import { Skills } from "@/components/sections/skills";

// Set here, not in the layout, so the 404 page does not inherit it.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <SiteHeader nav={dict.nav} />
      <main className="flex-1">
        <Hero dict={dict} />
        <Projects dict={dict} />
        <Labs dict={dict} />
        <Skills dict={dict} />
        <Research dict={dict} />
        <GuideTeaser dict={dict} />
        <About dict={dict} />
        <Contact dict={dict} />
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
