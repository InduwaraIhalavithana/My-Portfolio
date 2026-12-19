import { FileDown, Mail } from "lucide-react";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { Button } from "@/components/ui/button";

export function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;
  const { github, linkedin, email, cv } = site.links;

  return (
    <section id="contact" className="scroll-mt-16">
      <div className="container-page grid gap-10 py-20 break-words lg:grid-cols-12 lg:gap-12 lg:py-32 [&>*]:min-w-0">
        <div className="lg:col-span-7">
          <h2 className="reveal display-title text-[clamp(2.75rem,7vw,6.5rem)]">{t.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.text}</p>
          {email && (
            <a
              href={`mailto:${email}`}
              className="mt-10 inline-block font-heading text-[clamp(1rem,5vw,1.75rem)] leading-tight font-medium whitespace-nowrap lg:text-[clamp(1.25rem,2.9vw,2.5rem)] text-primary underline decoration-primary/40 underline-offset-8 hover:decoration-primary"
            >
              {email}
            </a>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:max-w-xs lg:grid-cols-1 lg:self-end">
          {email && (
            <Button
              size="lg"
              variant="outline"
              className="h-12 justify-start rounded-full bg-card/70 px-6 font-semibold backdrop-blur-md"
              asChild
            >
              <a href={`mailto:${email}`}>
                <Mail /> {t.emailMe}
              </a>
            </Button>
          )}
          <Button
            size="lg"
            variant="outline"
            className="h-12 justify-start rounded-full bg-card/70 px-6 font-semibold backdrop-blur-md"
            asChild
          >
            <a href={github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub
            </a>
          </Button>
          {linkedin && (
            <Button
              size="lg"
              variant="outline"
              className="h-12 justify-start rounded-full bg-card/70 px-6 font-semibold backdrop-blur-md"
              asChild
            >
              <a href={linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
            </Button>
          )}
          {cv && (
            <Button
              size="lg"
              variant="outline"
              className="h-12 justify-start rounded-full bg-card/70 px-6 font-semibold backdrop-blur-md"
              asChild
            >
              <a href={cv} download>
                <FileDown /> {dict.common.downloadCv}
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
