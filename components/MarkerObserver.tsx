"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Swipes each highlighter stroke (.mark-yellow / .mark-red) across its words
// the first time it scrolls into view. The styles live in globals.css and only
// apply when motion is allowed; otherwise the highlights are simply there.
export function MarkerObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>(".mark-yellow, .mark-red")).filter(
      (el) => !el.closest(".hero-name") && !el.classList.contains("mark-on"),
    );
    if (marks.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("mark-on");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.6, rootMargin: "0px 0px -60px 0px" },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
