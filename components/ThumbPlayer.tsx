"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Plays a project sketch's animation (see the `a-*` classes in globals.css)
// the first time it scrolls into view, and again when the card is hovered or
// focused. The finished drawing is the default, so with reduced motion or
// without JavaScript the sketch simply sits there complete.
export function ThumbPlayer({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("js-motion")) return;

    let last = -Infinity;
    const play = () => {
      const now = performance.now();
      // Let a run finish before it can start again.
      if (now - last < 2400) return;
      last = now;
      el.classList.remove("thumb-play");
      void el.offsetWidth; // restart the CSS animations
      el.classList.add("thumb-play");
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);

    const card = el.closest<HTMLElement>("[data-thumb-card]") ?? el;
    card.addEventListener("mouseenter", play);
    card.addEventListener("focusin", play);
    return () => {
      io.disconnect();
      card.removeEventListener("mouseenter", play);
      card.removeEventListener("focusin", play);
    };
  }, []);

  return (
    <div ref={ref} className={`thumb-anim ${className ?? ""}`}>
      {children}
    </div>
  );
}
