import Image from "next/image";
import s from "./Section.module.css";
import styles from "./Decisions.module.css";

/*
  Five design decisions (Figma 3121:7475 = title, flow strip and Decision 1;
  3073:438 / 447 / 456 / 465 = Decisions 2-5; Decision 5's phones are the
  separate frame 3079:427). Static: no scroll animation.

  Every decision is the same 1128x846 Figma frame: a faded numeral, the
  lavender tile (y 331-773) with the copy on one side, and the tilted phone
  export overhanging it on the other. The phones keep their Figma render
  boxes (x, y, w, h in frame px, shadow included), placed in container-query
  units so the whole frame scales with the column. Below 960 it stacks:
  numeral and phone, then the tile.

  Copy is verbatim. "Solves" = the hypothesis each decision addresses, as the
  frame's own legend says. The phones are exports of the Figma prototype.
*/

type Callout = { label: string; chip: [number, number]; line: [number, number, number, number] };
type Decision = {
  n: number;
  side: "left" | "right";
  numeralX: number;
  title: string;
  body: string;
  solves: string;
  phone: {
    src: string;
    w: number;
    h: number;
    box: [number, number, number, number];
    /** the phone itself inside the export (shadow excluded): left, top, width, height as fractions */
    vis: [number, number, number, number];
    alt: string;
  };
  callout?: Callout;
};

const DECISIONS: Decision[] = [
  {
    n: 1,
    side: "right",
    numeralX: 955,
    title: "Meet the moment.",
    body: "After 10 PM, a proposed prompt asks: hungry, or something else? Students can skip it in one tap.",
    solves: "Late-night browsing",
    phone: {
      src: "/images/hungrish/decision-1.webp",
      w: 866,
      h: 1347,
      box: [-36.7, -19.4, 576.5, 897.1],
      vis: [0.1975, 0.0802, 0.6224, 0.784],
      alt: "Prototype: over a delivery app's home screen, a Hungrish card asks “Hungry, or something else?” with “Actually hungry”, “Something else” and “Just let me order”.",
    },
  },
  {
    n: 2,
    side: "left",
    numeralX: 55,
    title: "Let students name it.",
    body: "Hungrish suggests a possible reason from confirmed check-ins. Students confirm, correct or skip it.",
    solves: "Different causes, one urge",
    phone: {
      src: "/images/hungrish/decision-2.webp",
      w: 865,
      h: 1346,
      box: [573.2, -12, 576.4, 896.9],
      vis: [0.1769, 0.0921, 0.6428, 0.7682],
      alt: "Prototype: the buddy says “This looks more like boredom than hunger”, listing the signals behind the guess, with “Yes, that’s it” and “Not quite, let me pick”.",
    },
    callout: { label: "You can correct it", chip: [478, 708], line: [632, 728.5, 782, 703.8] },
  },
  {
    n: 3,
    side: "right",
    numeralX: 837,
    title: "Make the pause optional.",
    body: "A ten-minute timer makes an optional pause visible. Students can choose to wait or skip it.",
    solves: "Uncertainty at the decision point",
    phone: {
      src: "/images/hungrish/decision-3.webp",
      w: 710,
      h: 1191,
      box: [50.6, 0, 473.4, 793.8],
      vis: [0.0915, 0.0705, 0.7873, 0.8724],
      alt: "Prototype: a ten-minute pause timer at 07:18, “Let it pass like a wave”, with the buddy saying “You don’t have to fight it. Just notice if it gets softer.”",
    },
  },
  {
    n: 4,
    side: "left",
    numeralX: 55,
    title: "Keep ordering a valid choice.",
    body: "Wait, take a break or order anyway. Eating remains a valid choice, without scores or streaks.",
    solves: "Mixed feelings about help",
    phone: {
      src: "/images/hungrish/decision-4.webp",
      w: 865,
      h: 1346,
      box: [562.1, -25.8, 576.4, 896.9],
      vis: [0.1561, 0.0743, 0.6809, 0.7897],
      alt: "Prototype: “What feels right now?” with three equal options: wait 10 minutes, take a 2-minute break, or order anyway.",
    },
    callout: { label: "Based on your check-ins", chip: [432, 708], line: [615, 727, 713, 496.8] },
  },
  {
    n: 5,
    side: "right",
    numeralX: 837,
    title: "Reflect without scoring.",
    body: "An optional follow-up and a weekly summary of confirmed patterns. No scores.",
    solves: "Repetitive prompts, mixed outcomes",
    phone: {
      src: "/images/hungrish/decision-5.webp",
      w: 1079,
      h: 1286,
      box: [-37.5, -10.9, 719, 857],
      vis: [0.0927, 0.0264, 0.7776, 0.8694],
      alt: "Prototype: a follow-up asking “How’s the craving now?”, and the weekly view “Your week” showing seven late cravings, four of them boredom.",
    },
  },
];

/** frame px -> container-query units (the frame is 1128 wide) */
const cq = (px: number) => `${((px / 1128) * 100).toFixed(3)}cqw`;
const FRAME_H = 846;

const FLOW = ["Prompt", "Suggestion", "Choice / pause", "Check-in", "Your week"];

export function Decisions() {
  return (
    <section id="decisions" className={s.section} aria-labelledby="decisions-title">
      <div className={s.inner}>
        <h2 id="decisions-title" className={`${s.title} ${styles.title}`}>
          Five design decisions.
        </h2>
        <ol className={styles.flow} aria-label="The flow these decisions follow">
          {FLOW.map((step, i) => (
            <li key={step}>
              <span className={styles.step}>{step}</span>
              {i < FLOW.length - 1 && (
                <svg className={styles.flowArrow} viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" focusable="false">
                  <path d="M1 5h7M5.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ol>

        <div className={styles.list}>
          {DECISIONS.map((d) => {
            const [x, y, w, h] = d.phone.box;
            return (
              <article key={d.n} className={styles.decision} data-side={d.side} aria-labelledby={`decision-${d.n}`}>
                <span className={styles.numeral} style={{ marginLeft: cq(d.numeralX) }} aria-hidden="true">
                  {d.n}
                </span>
                <div className={styles.tile} aria-hidden="true" />
                <div
                  className={styles.phone}
                  style={
                    {
                      marginLeft: cq(x),
                      marginTop: cq(y),
                      width: cq(w),
                      marginBottom: cq(FRAME_H - y - h),
                      // below 960 the phone is sized from its visible part (Decisions.module.css)
                      "--vl": d.phone.vis[0],
                      "--vt": d.phone.vis[1],
                      "--vw": d.phone.vis[2],
                      "--vh": d.phone.vis[3],
                      "--ar": (d.phone.w / d.phone.h).toFixed(4),
                    } as React.CSSProperties
                  }
                >
                  <Image
                    src={d.phone.src}
                    alt={d.phone.alt}
                    width={d.phone.w}
                    height={d.phone.h}
                    sizes="(max-width: 959px) 440px, 577px"
                    className={styles.phoneImg}
                  />
                </div>
                <div className={styles.text}>
                  <h3 id={`decision-${d.n}`} className={styles.headline}>
                    <span className={styles.srOnly}>Decision {d.n}: </span>
                    {d.title}
                  </h3>
                  <p className={styles.body}>{d.body}</p>
                  <p className={styles.solves}>
                    <span className={styles.solvesLabel}>Solves</span> {d.solves}
                  </p>
                </div>
                {d.callout && (
                  <>
                    <svg className={styles.calloutLine} viewBox="0 0 1128 846" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
                      <line x1={d.callout.line[0]} y1={d.callout.line[1]} x2={d.callout.line[2]} y2={d.callout.line[3]} />
                      <circle cx={d.callout.line[2]} cy={d.callout.line[3]} r="5.5" />
                    </svg>
                    <p className={styles.chip} style={{ left: cq(d.callout.chip[0]), top: cq(d.callout.chip[1]) }}>
                      {d.callout.label}
                    </p>
                  </>
                )}
                {d.n === 1 && <p className={styles.legend}>Solves = Hypothesis</p>}
              </article>
            );
          })}
        </div>

        <p className={styles.linkRow}>
          {/* PLACEHOLDER: the designer will supply this link's destination (decision 5 in CLAUDE.md). */}
          <a className={styles.link} aria-disabled="true" data-placeholder="true">
            View all screens
            <span className={styles.linkDisc} aria-hidden="true">
              <svg viewBox="0 0 16 16" width="13" height="13" focusable="false">
                <path d="M4 4l8 8M12 5v7H5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </p>
      </div>
    </section>
  );
}
