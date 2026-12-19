"use client";

import { useEffect, useState } from "react";

type RoleLineProps = {
  phrases: readonly string[];
  /** Type letter by letter (English). Sinhala and Tamil letters join, so those fade between phrases instead. */
  typing: boolean;
  /** Plain-text description for screen readers; the moving text is hidden from them. */
  label: string;
};

// The first phrase is in the HTML, so the line reads fine without scripts and under reduced motion.
export function RoleLine({ phrases, typing, label }: RoleLineProps) {
  const [text, setText] = useState(phrases[0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = phrases.length;

    if (!typing) {
      const id = window.setInterval(() => setIndex((i) => (i + 1) % n), 3800);
      return () => window.clearInterval(id);
    }

    let timer = 0;
    let at = 0;
    let pos = phrases[0].length;
    let deleting = true;
    const tick = () => {
      if (deleting) {
        pos--;
        setText(phrases[at].slice(0, pos));
        if (pos <= 0) {
          at = (at + 1) % n;
          deleting = false;
        }
        timer = window.setTimeout(tick, 25);
      } else {
        pos++;
        setText(phrases[at].slice(0, pos));
        if (pos >= phrases[at].length) {
          deleting = true;
          timer = window.setTimeout(tick, 1800);
          return;
        }
        timer = window.setTimeout(tick, 55);
      }
    };
    timer = window.setTimeout(tick, 2400);
    return () => window.clearTimeout(timer);
  }, [phrases, typing]);

  return (
    <div className="relative">
      <p className="sr-only">{label}</p>
      {/* Invisible copy of every phrase reserves the tallest height, so nothing below moves. */}
      <div aria-hidden className="invisible grid">
        {phrases.map((p) => (
          <span key={p} className="col-start-1 row-start-1">
            {p}
          </span>
        ))}
      </div>
      {typing ? (
        <p aria-hidden className="absolute inset-0">
          {text}
          <span className="caret ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-primary" />
        </p>
      ) : (
        <p key={index} aria-hidden className="phrase-in absolute inset-0">
          {phrases[index]}
        </p>
      )}
    </div>
  );
}
