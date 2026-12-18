import { CARD_ORDER, SECTION_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import { ProblemsMobile } from "./ProblemsMobile";
import styles from "./ProblemsSection.module.css";

// "The findings kept pointing to four problems" (Figma 2698:21) and the
// four-circle diagram (2700:24, 1427 x 1178 at x 13). Text is copied
// verbatim from Figma.
//
// Desktop: the diagram is a stage at Figma's proportions; circles, dots and
// the four problem blocks are placed with percentages of it, and the big
// numerals scale with it.
// Below 960px: ProblemsMobile, one big circle per problem (see that file).
//
// Motion (lib/motion.ts): heading "ink" -> arrow "body"; circles and dots
// "fade" in turn; each problem: numeral "fade" -> title "ink" -> body
// "body" -> its "Breaks" chips one by one (60ms).

type Problem = {
  n: string;
  title: string;
  body: string;
  breaks: string[];
  side: "left" | "right";
  /** text block: left, top, width (% of the 1427 x 1178 stage) */
  block: [number, number, number];
  /** numeral: left, top (% of the stage) */
  numeral: [number, number];
};

const W = 1427;
const H = 1178;
const pctX = (v: number) => `${(v / W) * 100}%`;
const pctY = (v: number) => `${(v / H) * 100}%`;

const PROBLEMS: Problem[] = [
  {
    n: "1",
    title: "Three ways in, all at once",
    body: "A registration link, an invitation field and an 11-field form shared one window, split by a small “OR”. Owners had to pick a route while already looking at fields from all three.",
    breaks: ["Hick’s law", "Common region", "Progressive disclosure"],
    side: "left",
    block: [171, 244, 404],
    numeral: [608, 232],
  },
  {
    n: "2",
    title: "“Created” looked like “ready to sell”",
    body: "A new vendor showed as Approved and Active, with zero products and no inventory location. Nothing said what was left, so unfinished sellers looked finished.",
    breaks: ["Goal-gradient effect", "Visibility of system status"],
    side: "left",
    block: [29, 695, 472],
    numeral: [519, 672],
  },
  {
    n: "3",
    title: "Icons said what they were, not where they led",
    body: "A pencil opened payments and shipping, “Vendor onboarding” opened help, and five tiny icons crowded every row. Owners had to click just to find out.",
    breaks: ["Fitts’s law", "Recognition over recall", "Jakob’s law"],
    side: "right",
    block: [888, 357, 466],
    numeral: [824, 347],
  },
  {
    n: "4",
    title: "Help was loud where it wasn’t needed, and missing where it was",
    body: "A video took over the dashboard and closing the tour asked twice. Meanwhile the help used names the screens didn’t, and the registration form hid under website settings.",
    breaks: ["Minimalist design", "User Control and freedom", "Consistency"],
    side: "right",
    block: [763, 824, 470],
    numeral: [689, 809],
  },
];

// Circle wrappers (575.654px boxes holding a 500px circle rotated -9.5deg)
// and the orbit dots, from Figma.
const CIRCLES = [
  { src: "/images/shipturtle/problem-circle-audit.svg", left: 204.21, top: 14.67 },
  { src: "/images/shipturtle/problem-circle-define.svg", left: 704.04, top: 117.6 },
  { src: "/images/shipturtle/problem-circle-ideate.svg", left: 593.22, top: 612.67 },
  { src: "/images/shipturtle/problem-circle-design.svg", left: 100.29, top: 514.67 },
];
const DOTS = [
  { src: "/images/shipturtle/problem-dot-light.svg", left: 633, top: 497 },
  { src: "/images/shipturtle/problem-dot-dark.svg", left: 789, top: 555 },
  { src: "/images/shipturtle/problem-dot-light.svg", left: 719, top: 699 },
  { src: "/images/shipturtle/problem-dot-light.svg", left: 575, top: 641 },
];

// The full audit lives in the ShipTurtle Figma file; opens in a new tab.
const FULL_AUDIT_HREF = "https://www.figma.com/design/AkKsvT85SqudrfQggfKdWN/Shipturtle-UI-UX-design?node-id=0-1&t=o0VFWUG4gI7sVVMZ-1";

function ProblemBlock({ p, i }: { p: Problem; i: number }) {
  const base = i * 0.09; // problems are a staggered group
  return (
    <article
      className={`${styles.problem} ${p.side === "left" ? styles.left : styles.right}`}
      style={
        {
          "--block-left": pctX(p.block[0]),
          "--block-top": pctY(p.block[1]),
          "--block-width": pctX(p.block[2]),
          "--num-left": pctX(p.numeral[0]),
          "--num-top": pctY(p.numeral[1]),
        } as React.CSSProperties
      }
      aria-labelledby={`st-problem-${p.n}`}
    >
      <Reveal variant="fade" delay={base} className={styles.numeral} aria-hidden>
        {p.n}
      </Reveal>
      <div className={styles.text}>
        <Reveal as="h3" variant="ink" delay={base + CARD_ORDER.title} id={`st-problem-${p.n}`} className={styles.title}>
          <span className={styles.srOnly}>Problem {p.n}: </span>
          {p.title}
        </Reveal>
        <Reveal as="p" variant="body" delay={base + CARD_ORDER.body} className={styles.body}>
          {p.body}
        </Reveal>
        <RevealGroup as="ul" stagger="inner" delay={base + CARD_ORDER.inner} className={styles.breaks} aria-label="Breaks">
          <Reveal as="li" variant="row" className={styles.breaksLabel} aria-hidden>
            Breaks:
          </Reveal>
          {p.breaks.map((b) => (
            <Reveal as="li" variant="row" key={b} className={styles.chip}>
              {b}
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </article>
  );
}

export function ProblemsSection() {
  return (
    <section id="problems" className={styles.section} aria-labelledby="st-problems-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-problems-title" className={styles.heading}>
          The findings kept pointing <br />
          to four problems
        </Reveal>
        <Reveal as="p" variant="body" className={styles.arrow} aria-hidden>
          ↓
        </Reveal>
      </header>

      <div className={styles.canvas}>
        {/* The CTA sits outside the stage so it can drop below the diagram
            when the problem texts get tall (< 1200px). */}
        <div className={styles.diagram}>
        {/* Below 960px only; the stage below is hidden there. */}
        <ProblemsMobile
          problems={PROBLEMS.map(({ n, title, body, breaks }, i) => ({ n, title, body, breaks, circle: CIRCLES[i].src }))}
        />
        <div className={styles.stage}>
          <div className={styles.art} aria-hidden="true">
            {CIRCLES.map((c, i) => (
              <Reveal
                key={c.src}
                variant="fade"
                delay={SECTION_ORDER.heading + i * 0.09}
                className={styles.circle}
                aria-hidden
              >
                <span className={styles.circleBox} style={{ left: pctX(c.left), top: pctY(c.top) }}>
                  <img src={c.src} alt="" width={500} height={500} />
                </span>
              </Reveal>
            ))}
            {DOTS.map((d, i) => (
              <Reveal key={i} variant="fade" delay={0.4 + i * 0.06} className={styles.dotLayer} aria-hidden>
                <img className={styles.dot} src={d.src} alt="" width={14} height={14} style={{ left: pctX(d.left), top: pctY(d.top) }} />
              </Reveal>
            ))}
          </div>

          {PROBLEMS.map((p, i) => (
            <ProblemBlock key={p.n} p={p} i={i} />
          ))}
        </div>

          <Reveal variant="body" delay={0.2} className={styles.ctaWrap}>
            <a href={FULL_AUDIT_HREF} target="_blank" rel="noopener" className={styles.cta}>
              <span>View Full Audit</span>
              <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={styles.ctaArrow} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
