"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

// A hand-drawn red pen line that zigzags down the page: it runs down the
// margin beside one section, swings across the empty gap between sections,
// then runs down the opposite margin beside the next. It is drawn to wherever
// the reader is, so the pen tip travels with the reading position.
//
// The path is measured from the real sections on the page, so it always lines
// up with the content, and it sits behind everything so it never covers text.

type Layout = { width: number; height: number; d: string };

// Small deterministic PRNG so the wobble is the same on every render.
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Catmull-Rom through the points, written as cubic beziers.
function smooth(points: [number, number][]) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function buildLayout(main: HTMLElement): Layout | null {
  const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"));
  if (sections.length === 0) return null;

  const width = main.clientWidth;
  const height = main.scrollHeight;
  const mainRect = main.getBoundingClientRect();

  // Where the content column starts, so the line stays in the margin.
  const container = sections[0].querySelector<HTMLElement>(".container-edge");
  let contentLeft = 24;
  if (container) {
    const r = container.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(container).paddingLeft) || 0;
    contentLeft = r.left - mainRect.left + pad;
  }
  const inset = Math.max(12, contentLeft - Math.min(52, contentLeft * 0.5));
  const xs = [inset, width - inset];

  const rand = rng(7);
  const wobble = () => (rand() - 0.5) * 2 * (4 + rand() * 6);

  let d = "";
  let side = 0;
  let y = 26;
  let x = xs[side];
  d = `M ${x.toFixed(1)} ${y}`;

  sections.forEach((section, i) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const last = i === sections.length - 1;
    // Leave the vertical run a little before the section's bottom padding so
    // the crossing happens inside the empty gap between sections.
    const runEnd = last ? bottom - 120 : bottom - 52;

    // Vertical run with an irregular hand-drawn wobble.
    const pts: [number, number][] = [[x, y]];
    const step = 150;
    for (let yy = y + step; yy < runEnd - 40; yy += step * (0.7 + rand() * 0.6)) {
      pts.push([xs[side] + wobble(), yy]);
    }
    pts.push([xs[side] + wobble() * 0.4, runEnd]);
    d += smooth(pts);
    x = pts[pts.length - 1][0];
    y = runEnd;

    if (!last) {
      // Swing across the gap to the other margin. y only ever increases, which
      // keeps the scroll-to-length lookup simple.
      const next = 1 - side;
      const nx = xs[next] + wobble() * 0.4;
      const ny = bottom + 60;
      const sag = 12 + rand() * 10;
      d += ` C ${x.toFixed(1)} ${(y + 40 + sag).toFixed(1)}, ${nx.toFixed(1)} ${(ny - 40 - sag).toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`;
      side = next;
      x = nx;
      y = ny;
    }
  });

  return { width, height, d };
}

function PenNib() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 -rotate-90 drop-shadow-[1px_1px_0_rgba(31,31,31,0.35)]" fill="none" aria-hidden="true">
      <path d="M5 19 L15 9 L18 12 L8 22 Z" fill="rgb(var(--yellow))" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M15 9 l 3 -3 a 1.5 1.5 0 0 1 2.1 0 l 0.9 0.9 a 1.5 1.5 0 0 1 0 2.1 l -3 3 z" fill="rgb(var(--red))" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M5 19 l 2.6 -0.8 l -1.8 -1.8 z" fill="rgb(var(--ink))" />
    </svg>
  );
}

export function ScrollJourneyLine() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const samples = useRef<{ len: number; y: number }[]>([]);
  const total = useRef(1);
  const reduce = useReducedMotion();
  const [layout, setLayout] = useState<Layout | null>(null);

  const target = useMotionValue(0);
  const drawn = useSpring(target, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  const penX = useMotionValue(-100);
  const penY = useMotionValue(-100);

  // Measure the sections and rebuild the path whenever the page changes size.
  useEffect(() => {
    const main = wrapRef.current?.parentElement;
    if (!main) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.matchMedia("(min-width: 640px)").matches) setLayout(buildLayout(main));
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(main);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, []);

  // Map the reader's position to how far along the path the pen should be.
  const update = useCallback(() => {
    const main = wrapRef.current?.parentElement;
    const s = samples.current;
    if (!main || s.length < 2) return;
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const readY = window.scrollY + window.innerHeight * 0.6 - mainTop;
    if (atBottom) {
      target.set(1);
      return;
    }
    let lo = 0;
    let hi = s.length - 1;
    if (readY <= s[0].y) return target.set(0);
    if (readY >= s[hi].y) return target.set(1);
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (s[mid].y < readY) lo = mid;
      else hi = mid;
    }
    const a = s[lo];
    const b = s[hi];
    const f = b.y === a.y ? 0 : (readY - a.y) / (b.y - a.y);
    target.set((a.len + (b.len - a.len) * f) / total.current);
  }, [target]);

  // Sample the path once per layout so scrolling only does a binary search.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !layout) return;
    const len = path.getTotalLength();
    total.current = len || 1;
    const n = Math.min(1200, Math.max(200, Math.round(len / 8)));
    const out: { len: number; y: number }[] = [];
    let maxY = -Infinity;
    for (let i = 0; i <= n; i++) {
      const l = (len * i) / n;
      const p = path.getPointAtLength(l);
      maxY = Math.max(maxY, p.y);
      out.push({ len: l, y: maxY });
    }
    samples.current = out;
    update();
    if (reduce) return;
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [layout, reduce, update]);

  useMotionValueEvent(drawn, "change", (p) => {
    const path = pathRef.current;
    if (!path || reduce) return;
    const pt = path.getPointAtLength(total.current * Math.min(Math.max(p, 0), 1));
    penX.set(pt.x);
    penY.set(pt.y);
  });

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden sm:block" aria-hidden="true">
      {layout ? (
        <>
          <svg
            className="absolute left-0 top-0"
            width={layout.width}
            height={layout.height}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
          >
            <motion.path
              ref={pathRef}
              d={layout.d}
              fill="none"
              stroke="rgb(var(--red))"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: reduce ? 1 : drawn }}
            />
          </svg>
          {!reduce ? (
            <motion.div
              className="absolute left-0 top-0 h-7 w-7"
              style={{ x: penX, y: penY, translateX: "-46%", translateY: "-50%" }}
            >
              <PenNib />
            </motion.div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
