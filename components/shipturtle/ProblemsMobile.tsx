"use client";

import { useLayoutEffect, useRef } from "react";
import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./ProblemsSection.module.css";

// Below 960px: the four-circle diagram restacked as one big circle per
// problem, in order 1-4, each holding its own text. The desktop stage in
// ProblemsSection is untouched (hidden below 960px).
//
// - Circles are the diagram's own Figma SVGs, so the fill, outline and fade
//   direction match desktop (1 fades to the top-left, 2 right, 3 down,
//   4 left), still rotated -9.5deg as in Figma.
// - Diameter: min(108% of the width, 460px). If a problem's text doesn't fit
//   inside the circle, that circle grows (up to 520px) rather than the text
//   spilling. A centred w x h block fits inside a circle when
//   sqrt(w^2 + h^2) + 2 * SAFE <= diameter.
// - Circles 1 and 3 centre at 46% of the width, 2 and 4 at 54%. They never
//   overlap: 28px apart, with a 14px dot centred in each gap (all CSS).
//
// Motion: circle "swell" (fade + 0.96 -> 1) -> numeral and title "ink" ->
// body "body" -> chips 60ms apart. Each dot lives in the lower circle's box,
// so it triggers with that circle and fades in 0.5s later, after both.

export type MobileProblem = {
  n: string;
  title: string;
  body: string;
  breaks: string[];
  circle: string;
};

const BASE_RATIO = 1.08;
const BASE_MAX = 460;
const GROW_MAX = 520;
/** clearance between the text block's corners and the circle */
const SAFE = 18;
const DOT = 14;

export function ProblemsMobile({ problems }: { problems: MobileProblem[] }) {
  const listRef = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const layout = () => {
      const W = list.clientWidth;
      if (!W) return; // hidden (>= 960px)
      const items = Array.from(list.children) as HTMLElement[];

      const base = Math.min(W * BASE_RATIO, BASE_MAX);
      for (const li of items) {
        const content = li.querySelector<HTMLElement>("[data-circle-content]");
        if (!content) continue;
        const need = Math.hypot(content.offsetWidth, content.offsetHeight) + 2 * SAFE;
        const d = Math.min(GROW_MAX, Math.max(base, Math.ceil(need)));
        li.style.setProperty("--d", `${d}px`);
      }
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(list);
    list.querySelectorAll("[data-circle-content]").forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);

  return (
    <ol ref={listRef} className={styles.mList}>
      {problems.map((p, i) => (
        <li key={p.n} className={styles.mItem} data-side={i % 2 === 0 ? "left" : "right"} aria-labelledby={`st-problem-m-${p.n}`}>
          <Reveal variant="swell" className={styles.mCircle} aria-hidden>
            <img src={p.circle} alt="" width={500} height={500} />
          </Reveal>

          {i > 0 && (
            <Reveal variant="fade" delay={0.5} className={styles.mDotLayer} aria-hidden>
              <img className={styles.mDot} src="/images/shipturtle/problem-dot-light.svg" alt="" width={DOT} height={DOT} />
            </Reveal>
          )}

          <div className={styles.mContent} data-circle-content="">
            <Reveal variant="ink" delay={CARD_ORDER.title} className={styles.mNumeral} aria-hidden>
              {p.n}
            </Reveal>
            <Reveal as="h3" variant="ink" delay={CARD_ORDER.title} id={`st-problem-m-${p.n}`} className={styles.title}>
              <span className={styles.srOnly}>Problem {p.n}: </span>
              {p.title}
            </Reveal>
            <Reveal as="p" variant="body" delay={CARD_ORDER.body} className={styles.body}>
              {p.body}
            </Reveal>
            <RevealGroup as="ul" stagger="inner" delay={CARD_ORDER.inner} className={`${styles.breaks} ${styles.mBreaks}`} aria-label="Breaks">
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
        </li>
      ))}
    </ol>
  );
}
