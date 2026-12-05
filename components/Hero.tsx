"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { site } from "@/data/site";
import { heroStats } from "@/data/metrics";
import { CountUp } from "./CountUp";
import { ArrowUpRight } from "./Icons";
import { HandArrow, Tape } from "./Sketch";
import { TechLogos } from "./TechLogos";
import { Portrait } from "./Portrait";

const ease = [0.16, 1, 0.3, 1] as const;
const rots = ["rot-a", "rot-b", "rot-c", "rot-d", "rot-e"];

function PenNib() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full -rotate-90 drop-shadow-[1px_1px_0_rgba(31,31,31,0.35)]" fill="none" aria-hidden="true">
      <path d="M5 19 L15 9 L18 12 L8 22 Z" fill="rgb(var(--yellow))" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M15 9 l 3 -3 a 1.5 1.5 0 0 1 2.1 0 l 0.9 0.9 a 1.5 1.5 0 0 1 0 2.1 l -3 3 z" fill="rgb(var(--red))" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M5 19 l 2.6 -0.8 l -1.8 -1.8 z" fill="rgb(var(--ink))" />
    </svg>
  );
}

// One word of the name: the ink is uncovered left to right while a pen nib
// rides the edge. Both are CSS animations, so they stay in step.
function PenWord({ children, delay, duration }: { children: React.ReactNode; delay: number; duration: number }) {
  const timing = { "--d": `${delay}s`, "--t": `${duration}s` } as React.CSSProperties;
  return (
    <span className="relative inline-block" style={timing}>
      <span className="hw-ink inline-block">{children}</span>
      <span className="hw-nib" aria-hidden="true">
        <PenNib />
      </span>
    </span>
  );
}

// A red pen loop drawn around a phrase once the hero has settled.
function PenCircle({ children, reduce }: { children: React.ReactNode; reduce: boolean }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-[6%] -top-[22%] h-[148%] w-[112%] overflow-visible"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M 30 12 C 70 2, 150 1, 184 15 C 203 25, 197 47, 152 55 C 104 63, 34 59, 12 44 C -3 32, 8 14, 52 7"
          stroke="rgb(var(--red))"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: reduce ? 0 : 1.3, duration: reduce ? 0 : 0.75, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  // The pen-written name plays once; after that, coming back to the home page
  // in the same visit shows the name as is.
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js-write")) return;
    const id = window.setTimeout(() => root.classList.remove("js-write"), 1600);
    return () => window.clearTimeout(id);
  }, []);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.04 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section id="home" className="relative scroll-mt-20">
      <div className="relative container-edge pb-16 pt-14 sm:pt-20 md:pb-24 md:pt-24">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:pr-52">
          <motion.div variants={item} className="flex flex-wrap items-center gap-3 lg:pr-8">
            <p className="kicker">/ {site.role}</p>
            <span className="font-hand text-base text-muted">{site.location}</span>
            <span className="chip rot-b bg-yellow font-hand text-[0.8rem] font-bold normal-case tracking-normal">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-red" />
              Available for work
            </span>
          </motion.div>

          {/* Plain h1 (no fade) so the name paints at once. On a visitor's first
              load the pen writes it word by word; see .hw-* in globals.css. */}
          <h1 className="hero-name mt-6 font-display text-6xl leading-[0.92] tracking-tight sm:text-8xl">
            <PenWord delay={0} duration={0.3}>Nebiyu</PenWord>{" "}
            <PenWord delay={0.3} duration={0.24}>Elias</PenWord>{" "}
            <PenWord delay={0.54} duration={0.34}>
              <span className="mark-red">Gemedu</span>.
            </PenWord>
          </h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            I build production RAG pipelines, AI agents, and full-stack apps, and I{" "}
            <span className="mark-yellow font-semibold text-ink">
              measure whether they <PenCircle reduce={!!reduce}>actually work</PenCircle>
            </span>{" "}
            instead of shipping a demo that only looks good in a screenshot.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="/#projects" className="sk-btn sk-btn-primary rot-c">
              View the work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sk-btn sk-btn-ghost rot-a"
            >
              GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* Photo, with a "start here" pointer beneath it, in the top-right. */}
        <div className="mx-auto mt-12 w-52 lg:absolute lg:right-4 lg:top-24 lg:mx-0 lg:mt-0 lg:w-44 xl:right-10 xl:top-20">
          <Portrait />
          <div className="mt-3 flex items-center justify-center gap-1.5 text-red">
            <HandArrow className="h-9 w-9 -scale-x-100 rotate-[18deg]" />
            <span className="font-hand text-base font-bold">start here</span>
          </div>
        </div>

        {/* Signature: real, measured numbers as first-class content. */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          transition={{ delay: reduce ? 0 : 0.45, duration: 0.7, ease }}
          className="relative mt-16 md:mt-20"
        >
          <div className="mb-6 flex items-center gap-2">
            <HandArrow className="h-9 w-9 rotate-[100deg] text-ink" />
            <p className="font-hand text-lg font-bold text-ink">measured, not asserted</p>
          </div>
          <div className="flex flex-wrap gap-4 sm:gap-5">
            {heroStats.map((stat, i) => (
              <div
                key={stat.label}
                className={`sk-card ${rots[i % rots.length]} ${i % 2 === 0 ? "rad-1" : "rad-2"} relative min-w-[9rem] flex-1 p-4`}
              >
                {i === 0 ? <Tape className="-left-3 -top-3" rotate={-10} /> : null}
                <div className="font-mono text-3xl font-bold leading-none tracking-tight text-ink">
                  <CountUp value={stat.value} />
                </div>
                <div className="mt-2 text-sm leading-snug text-muted">{stat.label}</div>
                <span className="mt-1.5 block font-hand text-xs text-faint">{stat.source}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Language and platform logos he actually builds with. */}
        <div className="mt-16">
          <p className="mb-4 font-hand text-base font-bold text-muted">built with</p>
          <TechLogos />
        </div>
      </div>
    </section>
  );
}
