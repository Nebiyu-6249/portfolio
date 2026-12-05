"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Counts a numeric value up to its target when it scrolls into view.
// If the display string is not a single clean number (for example "M0-M7"
// or "EN / AR"), it renders the string as-is with no animation.
export function CountUp({
  value,
  duration = 1.1,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  // Server render and first paint show the real number, so crawlers, link
  // previews and no-JS readers never see a placeholder zero. On the client the
  // counter resets to zero before it scrolls into view, then counts up.
  const [text, setText] = useState<string>(value);

  const digitGroups = value.match(/\d+(?:\.\d+)?/g);
  const animatable = digitGroups != null && digitGroups.length === 1;

  useIsoLayoutEffect(() => {
    if (!inView) setText(initialText(value, reduce));
    // Only on mount: after that the count-up effect owns the text.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!animatable || reduce) {
      setText(value);
      return;
    }
    if (!inView) return;

    const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
    if (!match) {
      setText(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      // easeOutExpo for a readout that settles instead of stopping dead.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const current = (target * eased).toFixed(decimals);
      setText(`${prefix}${current}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animatable, inView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function initialText(value: string, reduce: boolean | null): string {
  const digitGroups = value.match(/\d+(?:\.\d+)?/g);
  const animatable = digitGroups != null && digitGroups.length === 1;
  if (!animatable || reduce) return value;
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
  if (!match) return value;
  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return `${prefix}${(0).toFixed(decimals)}${suffix}`;
}
