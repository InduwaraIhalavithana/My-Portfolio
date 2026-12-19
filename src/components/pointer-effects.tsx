"use client";

import { useEffect, useRef } from "react";

// Mouse-only effects: a soft glow under the pointer, and --mx / --my (-0.5 to 0.5) for parallax.
// Off for touch screens and for visitors who asked for reduced motion.
export function PointerEffects() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      glow.current?.style.setProperty("--gx", `${x}px`);
      glow.current?.style.setProperty("--gy", `${y}px`);
      root.style.setProperty("--mx", (x / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--my", (y / window.innerHeight - 0.5).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--mx");
      root.style.removeProperty("--my");
    };
  }, []);

  return <div ref={glow} aria-hidden className="pointer-glow" />;
}
