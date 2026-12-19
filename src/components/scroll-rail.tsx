"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

type ScrollRailProps = {
  children: ReactNode;
  label: string;
  previousLabel: string;
  nextLabel: string;
};

// A row of cards that snaps as you swipe or scroll sideways. Arrow buttons appear only when the row overflows.
export function ScrollRail({ children, label, previousLabel, nextLabel }: ScrollRailProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScrollable(el.scrollWidth > el.clientWidth + 4);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div>
      {/* Focusable so the keyboard arrow keys scroll it. */}
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-4 flex scroll-px-4 sm:scroll-px-6 xl:scroll-px-12 2xl:scroll-px-16 snap-x snap-mandatory gap-6 overflow-x-auto px-4 pt-3 pb-8 [scrollbar-width:none] sm:-mx-6 sm:px-6 xl:-mx-12 xl:px-12 2xl:-mx-16 2xl:px-16 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {scrollable && (
        <div className="mt-2 flex justify-end gap-2">
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full"
            aria-label={previousLabel}
            onClick={() => go(-1)}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full"
            aria-label={nextLabel}
            onClick={() => go(1)}
          >
            <ArrowRight />
          </Button>
        </div>
      )}
    </div>
  );
}
