"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Slide = {
  src: string;
  alt: string;
  // Captions are shown under screenshots; the cover artwork already carries its own text.
  caption?: string;
  // Covers are 16:9 artwork and fill the frame; screenshots are wider and are letterboxed instead.
  fit: "cover" | "contain";
};

type ProjectSlideshowProps = {
  slides: Slide[];
  labels: { previous: string; next: string; show: string };
};

// One slide is mounted at a time, so only the image on screen is downloaded.
export function ProjectSlideshow({ slides, labels }: ProjectSlideshowProps) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const go = (i: number) => setIndex((i + count) % count);
  const slide = slides[index];

  return (
    <div
      className="flex flex-col gap-3"
      role="region"
      aria-roledescription="carousel"
      aria-label={slides[0].alt}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="relative aspect-video overflow-hidden rounded-md border bg-[#0b1220]">
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(min-width: 1536px) 640px, (min-width: 1024px) 45vw, 100vw"
          className={cn(
            "animate-in fade-in duration-300",
            slide.fit === "cover"
              ? "object-cover transition-transform duration-700 group-hover:scale-105"
              : "object-contain",
          )}
        />
      </div>

      {/* Arrows sit beside the dots, not on the image, so they never cover the artwork's own text. */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p className={"min-h-5 min-w-0 text-sm font-medium text-primary"} aria-live="polite">
          {slide.caption ?? " "}
        </p>
        {count > 1 && (
          <div className="flex shrink-0 items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={labels.previous}
              className="grid size-8 place-items-center rounded-md border bg-card text-muted-foreground transition hover:text-foreground"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${labels.show} ${i + 1} / ${count}`}
                  aria-current={i === index}
                  // 24 px tap area (WCAG target size); the visible dot stays small.
                  className="group grid h-6 min-w-6 place-items-center"
                >
                  <span
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === index ? "w-5 bg-primary" : "w-2 bg-muted-foreground/30 group-hover:bg-muted-foreground/60",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={labels.next}
              className="grid size-8 place-items-center rounded-md border bg-card text-muted-foreground transition hover:text-foreground"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
