"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const MAX = 8; // px; small enough that a click never misses

// Wraps a button or link so it leans a few pixels toward the mouse.
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = Math.max(-MAX, Math.min(MAX, (e.clientX - r.left - r.width / 2) * 0.2));
    const dy = Math.max(-MAX, Math.min(MAX, (e.clientY - r.top - r.height / 2) * 0.3));
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={cn("inline-flex transition-transform duration-200 ease-out", className)}
    >
      {children}
    </span>
  );
}
