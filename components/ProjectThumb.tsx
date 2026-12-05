import type { CSSProperties } from "react";

// Generated project thumbnails, drawn as hand-drawn wireframe sketches in the
// four-color palette only (pencil black lines, paper background, marker red and
// post-it yellow accents). The live sites can't be screenshotted from the build,
// so each card gets an on-brand sketch of what the product is.
//
// Elements tagged with an `a-*` class act out the product when the sketch sits
// inside a ThumbPlayer (see globals.css). `at(delay, duration)` staggers them.
// Without a player, or with reduced motion, the drawing is shown finished.

const PAPER = "#F8F3E9";
const INK = "#1F1F1F";
const RED = "#E8433F";
const YELLOW = "#FFD866";
const BAR = "#EDE4D2";
const sans = "var(--font-sans)";
const mono = "var(--font-mono)";

const URLS: Record<string, string> = {
  aibill: "wa.me / aibill",
  eduforge: "eduforge-aurak.vercel.app",
  "spare-room": "spare-room-demo.vercel.app",
  "uae-compliance-copilot": "uae-compliance-copilot",
  "fraud-detection": "fraud-detection",
  parentpilot: "parentpilot",
  "nomatech-website": "nomatech-ai-solutions.ae",
};

function at(delay: number, duration?: number) {
  const style: Record<string, string> = { "--d": `${delay}s` };
  if (duration) style["--t"] = `${duration}s`;
  return { style: style as CSSProperties };
}

export function ProjectThumb({ slug }: { slug: string }) {
  return (
    <div className="relative w-full overflow-hidden border-b-2 border-ink" style={{ background: PAPER }}>
      <svg viewBox="0 0 480 300" className="block h-auto w-full" role="img" aria-label="Project sketch" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="480" height="300" fill={PAPER} />
        {/* browser chrome */}
        <rect x="0" y="0" width="480" height="30" fill={BAR} />
        <line x1="0" y1="30" x2="480" y2="30" stroke={INK} strokeWidth="2" />
        <circle cx="16" cy="15" r="4" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="30" cy="15" r="4" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="44" cy="15" r="4" fill="none" stroke={INK} strokeWidth="1.5" />
        <rect x="62" y="8" width="360" height="15" rx="7" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <text x="74" y="19" fontFamily={mono} fontSize="8.5" fill={INK}>{URLS[slug] ?? slug}</text>
        {inner(slug)}
      </svg>
    </div>
  );
}

function box(x: number, y: number, w: number, h: number, fill = "none", rx = 8) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={INK} strokeWidth="2" />;
}

function inner(slug: string) {
  switch (slug) {
    // A question comes in, the cited answer is written, the source is pinned,
    // and the eval bars fill.
    case "uae-compliance-copilot":
      return (
        <>
          <g className="a-pop" {...at(0.1)}>
            {box(250, 50, 196, 30, RED)}
            <text x="262" y="69" fontFamily={sans} fontSize="9" fill={PAPER}>What is the UAE VAT rate?</text>
          </g>
          <g className="a-fade" {...at(0.45)}>{box(24, 96, 320, 86, PAPER)}</g>
          <text className="a-type" {...at(0.6)} x="38" y="116" fontFamily={sans} fontSize="9.5" fill={INK}>The standard VAT rate is 5%,</text>
          <text className="a-type" {...at(0.9)} x="38" y="129" fontFamily={sans} fontSize="9.5" fill={INK}>per the Federal Decree-Law.</text>
          <g className="a-pop" {...at(1.25)}>
            <rect x="38" y="140" width="190" height="30" rx="6" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
            <text x="48" y="153" fontFamily={mono} fontSize="7" fill={INK}>SOURCE · VAT Decree-Law</text>
            <text x="48" y="164" fontFamily={mono} fontSize="7" fill={INK}>Art. 3 · p.4  ✓ verified</text>
          </g>
          {box(356, 96, 100, 86, INK)}
          <text x="368" y="114" fontFamily={mono} fontSize="6.5" fill={YELLOW}>EVAL</text>
          {[128, 144, 160].map((y, k) => (
            <g key={y}>
              <rect x="368" y={y} width="76" height="5" rx="2.5" fill={PAPER} opacity="0.25" />
              <rect className="a-grow" {...at(1.35 + k * 0.14, 0.55)} x="368" y={y} width={70 - k * 6} height="5" rx="2.5" fill={YELLOW} />
            </g>
          ))}
          {box(24, 196, 432, 30, PAPER)}
          <text className="a-type" {...at(1.6, 0.6)} x="38" y="215" fontFamily={mono} fontSize="7.5" fill={INK}>HYBRID RETRIEVAL · RERANK · GROUNDING CHECK · GUARDRAIL</text>
        </>
      );

    // The live risk line streams across, transactions land, and each is scored.
    case "fraud-detection":
      return (
        <>
          <rect x="0" y="30" width="480" height="270" fill={INK} />
          <circle cx="24" cy="50" r="4" fill={YELLOW} />
          <text x="36" y="54" fontFamily={mono} fontSize="8" fill={PAPER}>LIVE STREAM · REDPANDA</text>
          <text className="a-fade" {...at(0.7)} x="366" y="54" fontFamily={mono} fontSize="8" fill={YELLOW}>2.4ms / txn</text>
          <polyline className="a-draw" {...at(0.1, 1.1)} pathLength={1} points="24,120 70,104 116,132 162,92 208,118 254,78 300,110 346,70 392,96 438,64" fill="none" stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
          <g className="a-fade" {...at(0.95)}>
            <rect x="24" y="164" width="432" height="30" rx="6" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.4" />
            <text x="40" y="182" fontFamily={sans} fontSize="9" fill={PAPER}>TXN 8842 · AED 9,400 · new device</text>
          </g>
          <g className="a-pop" {...at(1.3)}>
            <rect x="368" y="171" width="72" height="16" rx="8" fill={RED} />
            <text x="404" y="182" fontFamily={mono} fontSize="8" fill={PAPER} textAnchor="middle">HIGH 0.92</text>
          </g>
          <g className="a-fade" {...at(1.15)}>
            <rect x="24" y="200" width="432" height="30" rx="6" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.4" />
            <text x="40" y="218" fontFamily={sans} fontSize="9" fill={PAPER}>TXN 8843 · AED 120 · known merchant</text>
          </g>
          <g className="a-pop" {...at(1.5)}>
            <rect x="368" y="207" width="72" height="16" rx="8" fill={YELLOW} />
            <text x="404" y="218" fontFamily={mono} fontSize="8" fill={INK} textAnchor="middle">LOW 0.03</text>
          </g>
          <text className="a-type" {...at(1.7, 0.5)} x="24" y="252" fontFamily={mono} fontSize="7.5" fill={PAPER} opacity="0.7">AGENT CASE NOTE · SHAP EXPLANATION</text>
        </>
      );

    // A WhatsApp message is typed, the invoice is drawn line by line, and the
    // VAT-inclusive total lands.
    case "aibill":
      return (
        <>
          <rect x="0" y="30" width="480" height="26" fill={RED} />
          <circle cx="20" cy="43" r="8" fill={PAPER} />
          <text x="36" y="47" fontFamily={sans} fontSize="10" fontWeight="700" fill={PAPER}>AiBill</text>
          <text x="428" y="47" fontFamily={mono} fontSize="7.5" fill={PAPER}>EN / AR</text>
          <g className="a-fade" {...at(0.1)}>{box(24, 72, 240, 34, PAPER)}</g>
          <text className="a-type" {...at(0.3)} x="38" y="86" fontFamily={sans} fontSize="9" fill={INK}>Sold 3 office chairs at</text>
          <text className="a-type" {...at(0.65)} x="38" y="98" fontFamily={sans} fontSize="9" fill={INK}>200 AED each to Al Noor LLC</text>
          <g className="a-fade" {...at(1.05)}>
            {box(196, 120, 260, 118, PAPER)}
            <text x="392" y="142" fontFamily={mono} fontSize="7" fill={INK}>INVOICE</text>
          </g>
          <rect className="a-grow" {...at(1.2)} x="210" y="134" width="60" height="9" rx="4" fill={RED} />
          {[160, 174, 188].map((y, i) => (
            <line key={y} className="a-draw" {...at(1.3 + i * 0.12)} pathLength={1} x1="210" y1={y} x2="442" y2={y} stroke={INK} strokeWidth="1.5" opacity="0.5" />
          ))}
          <line className="a-draw" {...at(1.66)} pathLength={1} x1="210" y1="206" x2="442" y2="206" stroke={INK} strokeWidth="2" />
          <text className="a-fade" {...at(1.78)} x="210" y="222" fontFamily={sans} fontSize="9" fontWeight="700" fill={INK}>Total incl. 5% VAT</text>
          <g className="a-pop" {...at(1.92)}>
            <rect x="360" y="212" width="82" height="15" rx="4" fill={YELLOW} />
            <text x="401" y="224" fontFamily={sans} fontSize="9" fontWeight="700" fill={INK} textAnchor="middle">AED 630.00</text>
          </g>
        </>
      );

    // The syllabus is read, its problems are settled, the question is drafted,
    // its key re-solved, and the teacher approves.
    case "eduforge":
      return (
        <>
          {box(20, 46, 168, 200, PAPER)}
          <text x="34" y="66" fontFamily={mono} fontSize="7.5" fill={INK}>SYLLABUS · CSAI 351</text>
          {[80, 94, 108, 122].map((y, i) => (
            <line key={y} className="a-draw" {...at(0.1 + i * 0.1)} pathLength={1} x1="34" y1={y} x2={i % 2 ? 150 : 172} y2={y} stroke={INK} strokeWidth="1.5" opacity="0.55" />
          ))}
          <g className="a-pop" {...at(0.55)}>
            <rect x="34" y="138" width="140" height="44" rx="6" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
            <text x="44" y="153" fontFamily={sans} fontSize="8.5" fontWeight="700" fill={INK}>Things to check · 2</text>
            <text x="44" y="166" fontFamily={sans} fontSize="8" fill={INK}>Weights add up to 95%</text>
            <text x="44" y="177" fontFamily={sans} fontSize="8" fill={INK}>Week 9 has no topic</text>
          </g>
          <line className="a-draw" {...at(0.95, 0.25)} pathLength={1} x1="42" y1="163.5" x2="142" y2="163.5" stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
          <line className="a-draw" {...at(1.12, 0.25)} pathLength={1} x1="42" y1="174.5" x2="130" y2="174.5" stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
          <g className="a-pop" {...at(1.3)}>
            <rect x="34" y="198" width="140" height="22" rx="6" fill={RED} stroke={INK} strokeWidth="1.5" />
            <text x="104" y="213" fontFamily={sans} fontSize="8.5" fontWeight="700" fill={PAPER} textAnchor="middle">Confirm for this term</text>
          </g>
          <g className="a-fade" {...at(1.45)}>
            {box(206, 46, 254, 170, PAPER)}
            <text x="220" y="66" fontFamily={sans} fontSize="9.5" fontWeight="700" fill={INK}>Q3. Which test compares two means?</text>
          </g>
          {["A. Chi-square", "B. t-test", "C. ANOVA F", "D. Pearson r"].map((t, i) => (
            <g key={t} className="a-fade" {...at(1.55 + i * 0.07)}>
              <rect x="220" y={78 + i * 22} width="150" height="17" rx="5" fill={PAPER} stroke={INK} strokeWidth="1.5" />
              {i === 1 ? <rect className="a-grow" {...at(1.95, 0.4)} x="221" y="101" width="148" height="15" rx="4" fill={YELLOW} /> : null}
              <text x="230" y={90 + i * 22} fontFamily={sans} fontSize="8.5" fill={INK}>{t}</text>
            </g>
          ))}
          <g className="a-fade" {...at(1.6)}>
            <text x="380" y="90" fontFamily={mono} fontSize="6.5" fill={INK}>OUTCOME 2</text>
            <text x="380" y="102" fontFamily={mono} fontSize="6.5" fill={INK}>WEEK 6</text>
          </g>
          <text className="a-type" {...at(2.15, 0.3)} x="380" y="114" fontFamily={mono} fontSize="6.5" fill={RED}>RE-SOLVED ✓</text>
          <line x1="220" y1="176" x2="446" y2="176" stroke={INK} strokeWidth="1.5" opacity="0.4" />
          <text x="220" y="198" fontFamily={mono} fontSize="7.5" fill={INK}>paper.docx</text>
          <text x="300" y="198" fontFamily={mono} fontSize="7.5" fill={INK}>answer-key.docx</text>
          <g className="a-stamp" {...at(2.4)}>
            <rect x="396" y="186" width="50" height="18" rx="5" fill={RED} stroke={INK} strokeWidth="1.5" />
            <text x="421" y="198" fontFamily={sans} fontSize="8" fontWeight="700" fill={PAPER} textAnchor="middle">Approve</text>
          </g>
          <text x="20" y="272" fontFamily={mono} fontSize="7.5" fill={INK}>EXTRACT · CHECK · CONFIRM · DRAFT · VERIFY · EXPORT</text>
        </>
      );

    // Every planted secret is reachable from your account; then, one by one,
    // the spare room blocks them and its counter drops to zero.
    case "spare-room": {
      const rows = [".ssh/id_ed25519", ".aws/credentials", "project/.env", "wallet extension", "gh token"];
      const cols = [
        { x: 20, title: "YOUR ACCOUNT", tag: "REACHABLE", fill: RED, ink: PAPER, start: 0.15 },
        { x: 248, title: "SPARE ROOM", tag: "BLOCKED", fill: INK, ink: YELLOW, start: 1.05 },
      ];
      return (
        <>
          {cols.map((col) => (
            <g key={col.title}>
              {box(col.x, 46, 212, 206, PAPER)}
              <rect x={col.x} y="46" width="212" height="26" rx="8" fill={col.fill} stroke={INK} strokeWidth="2" />
              <text x={col.x + 12} y="63" fontFamily={mono} fontSize="8" fontWeight="700" fill={col.ink}>{col.title}</text>
              {rows.map((r, i) => (
                <g key={r}>
                  <text x={col.x + 12} y={94 + i * 30} fontFamily={mono} fontSize="7.5" fill={INK}>{r}</text>
                  <g className="a-pop" {...at(col.start + i * 0.14)}>
                    <rect x={col.x + 132} y={84 + i * 30} width="68" height="15" rx="7" fill={col.fill === RED ? RED : YELLOW} stroke={INK} strokeWidth="1.2" />
                    <text x={col.x + 166} y={94.5 + i * 30} fontFamily={mono} fontSize="6.5" fill={col.fill === RED ? PAPER : INK} textAnchor="middle">{col.tag}</text>
                  </g>
                </g>
              ))}
            </g>
          ))}
          <text x={220} y="63" fontFamily={mono} fontSize="8" fontWeight="700" fill={PAPER} textAnchor="end">13 / 13</text>
          <text className="a-out" {...at(1.85)} x={448} y="63" fontFamily={mono} fontSize="8" fontWeight="700" fill={YELLOW} textAnchor="end">13 / 13</text>
          <text className="a-fade" {...at(1.95)} x={448} y="63" fontFamily={mono} fontSize="8" fontWeight="700" fill={YELLOW} textAnchor="end">0 / 13</text>
          <text x="20" y="276" fontFamily={mono} fontSize="7.5" fill={INK}>SAME PROBE · SAME 13 FAKE SECRETS · OFFLINE</text>
        </>
      );
    }

    case "parentpilot":
      return (
        <>
          <rect x="24" y="44" width="150" height="232" rx="18" fill={PAPER} stroke={INK} strokeWidth="2" />
          <rect x="38" y="62" width="122" height="96" rx="6" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
          <text x="50" y="84" fontFamily={sans} fontSize="10" fontWeight="700" fill={INK}>3/4 + 1/8 = ?</text>
          <text x="50" y="104" fontFamily={sans} fontSize="9" fill={RED}>4/12</text>
          <path d="M50 108 L80 98" stroke={RED} strokeWidth="1.5" />
          {[124, 138].map((y) => (
            <line key={y} x1="50" y1={y} x2="148" y2={y} stroke={INK} strokeWidth="1.2" opacity="0.5" />
          ))}
          <circle cx="99" cy="186" r="18" fill={RED} stroke={INK} strokeWidth="2" />
          <rect x="93" y="181" width="12" height="10" rx="2" fill={PAPER} />
          <path d="M95 181 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke={PAPER} strokeWidth="2" />
          <text x="99" y="226" fontFamily={sans} fontSize="8" fill={INK} textAnchor="middle">Hold to reveal</text>
          {box(198, 52, 258, 168, PAPER)}
          <text x="212" y="72" fontFamily={mono} fontSize="7.5" fill={INK}>ASK IN THIS ORDER</text>
          {["What does the 8 tell you?", "Can 3/4 be written in eighths?", "Now add the tops.", "Does the answer make sense?", "Explain it back to me."].map((q, i) => (
            <g key={q}>
              <circle cx="220" cy={92 + i * 24} r="8" fill={i === 0 ? YELLOW : PAPER} stroke={INK} strokeWidth="1.5" />
              <text x="220" y={95 + i * 24} fontFamily={mono} fontSize="7.5" fontWeight="700" fill={INK} textAnchor="middle">{i + 1}</text>
              <text x="236" y={95 + i * 24} fontFamily={sans} fontSize="9" fill={INK}>{q}</text>
            </g>
          ))}
          <text x="198" y="248" fontFamily={mono} fontSize="7.5" fill={RED}>LIVE MODE · PARENT GAVE THE ANSWER AWAY</text>
        </>
      );

    case "nomatech-website":
      return (
        <>
          <rect x="0" y="30" width="480" height="270" fill={INK} />
          <text x="24" y="54" fontFamily={sans} fontSize="11" fontWeight="800" fill={PAPER}>NomaTech</text>
          {["Products", "About", "Contact"].map((t, i) => (
            <text key={t} x={330 + i * 46} y="54" fontFamily={mono} fontSize="7.5" fill={PAPER} opacity="0.7">{t}</text>
          ))}
          <text x="24" y="112" fontFamily={sans} fontSize="24" fontWeight="800" fill={PAPER}>AI products,</text>
          <text x="24" y="140" fontFamily={sans} fontSize="24" fontWeight="800" fill={RED}>shipped.</text>
          <rect x="24" y="156" width="88" height="22" rx="6" fill={RED} />
          <text x="68" y="171" fontFamily={sans} fontSize="9" fontWeight="700" fill={PAPER} textAnchor="middle">Explore</text>
          {[24, 174, 324].map((x) => (
            <g key={x}>
              <rect x={x} y="206" width="132" height="66" rx="8" fill="none" stroke={PAPER} strokeWidth="1.5" opacity="0.5" />
              <rect x={x + 14} y="220" width="48" height="8" rx="4" fill={YELLOW} />
            </g>
          ))}
        </>
      );

    default: {
      const boxes = [
        { x: 20, label: "Docs" },
        { x: 140, label: "Vectors" },
        { x: 260, label: "LLM" },
        { x: 380, label: "Answer" },
      ];
      return (
        <>
          <text x="24" y="58" fontFamily={mono} fontSize="8" fill={INK}>RETRIEVAL PIPELINE</text>
          {boxes.map((b, i) => (
            <g key={b.label}>
              {box(b.x, 120, 80, 52)}
              <circle cx={b.x + 24} cy="146" r="8" fill={i % 2 ? YELLOW : RED} stroke={INK} strokeWidth="1.5" />
              <text x={b.x + 40} y="150" fontFamily={sans} fontSize="9" fontWeight="700" fill={INK}>{b.label}</text>
              {i < boxes.length - 1 ? (
                <path d={`M${b.x + 84} 146 L${b.x + 116} 146`} stroke={RED} strokeWidth="2.5" markerEnd="url(#ar)" />
              ) : null}
            </g>
          ))}
          <defs>
            <marker id="ar" markerWidth="7" markerHeight="7" refX="4" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill={RED} />
            </marker>
          </defs>
          {box(20, 200, 440, 30, PAPER)}
          <text x="34" y="219" fontFamily={mono} fontSize="7.5" fill={INK}>RETRIEVE CONTEXT → GROUND ANSWER</text>
        </>
      );
    }
  }
}
