"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HowMightWe.module.css";

/*
  How might we (Figma 3022:298), animation C.

  The statement types itself once, character by character with a blinking
  caret, when it scrolls into view. The whole sentence is always in the DOM
  as visually hidden text for screen readers; the typed layer is
  aria-hidden. Every character is laid out from the start (untyped ones are
  just transparent), so typing never shifts the layout, and the caret is a
  pseudo-element on the last typed character.

  Like Reveal: the server HTML shows the full text, and the effect only arms
  when the statement starts below the viewport, so no-JS, reduced motion and
  anchor jumps all see the finished sentence. Scrolling past it before it is
  typed finishes it at once.

  Fixes to the frame: the text box is centred on the column (it sits 25px
  right of centre in Figma), and the grey lead is darkened for contrast
  (see --hg-hmw-lead).
*/

const SEGMENTS = [
  { text: "How might we help students understand their cravings", tone: "lead" },
  { text: " ", tone: "ink" },
  { text: "without guilt or getting in the way of eating?", tone: "accent" },
] as const;

const FULL = SEGMENTS.map((s) => s.text).join("");
const TOTAL = FULL.length;
const CHAR_MS = 34;
/** short beat where the grey lead turns into the purple answer */
const BEAT_AT = SEGMENTS[0].text.length;
const BEAT_MS = 280;
/** caret keeps blinking this long after the last character, then fades */
const CARET_TAIL_MS = 2400;

export function HowMightWe() {
  const ref = useRef<HTMLHeadingElement>(null);
  const [count, setCount] = useState(TOTAL);
  const [caret, setCaret] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setCount(0);
    setCaret(true);
    let raf = 0;
    let tail = 0;
    let started = false;

    const finish = () => {
      cancelAnimationFrame(raf);
      setCount(TOTAL);
      setCaret(false);
    };

    const type = () => {
      const t0 = performance.now();
      const step = (now: number) => {
        let elapsed = now - t0;
        let n = Math.floor(elapsed / CHAR_MS);
        if (n > BEAT_AT) {
          elapsed -= BEAT_MS;
          n = Math.max(BEAT_AT, Math.floor(elapsed / CHAR_MS));
        }
        n = Math.min(n, TOTAL);
        setCount(n);
        if (n < TOTAL) raf = requestAnimationFrame(step);
        else tail = window.setTimeout(() => setCaret(false), CARET_TAIL_MS);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (started) return;
        if (entry.isIntersecting) {
          started = true;
          io.disconnect();
          type();
        } else if (entry.boundingClientRect.bottom < 0) {
          // flung past it: show the finished sentence
          started = true;
          io.disconnect();
          finish();
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);

    // A jump or fast fling can cross the heading without it ever
    // intersecting (ratio 0 -> 0), so the observer never fires; a scroll
    // check catches that and shows the finished sentence.
    let sweep = 0;
    const onScroll = () => {
      if (started || sweep) return;
      sweep = requestAnimationFrame(() => {
        sweep = 0;
        if (!started && el.getBoundingClientRect().bottom < 0) {
          started = true;
          io.disconnect();
          finish();
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sweep);
      window.clearTimeout(tail);
    };
  }, []);

  let i = 0;
  return (
    <section id="hmw" className={styles.section} aria-labelledby="hmw-title">
      <h2 id="hmw-title" ref={ref} className={styles.statement} data-typing={count < TOTAL ? "" : undefined}>
        <span className={styles.srOnly}>{FULL}</span>
        <span aria-hidden="true">
          {SEGMENTS.map((seg) => (
            <span key={seg.tone} className={styles[seg.tone]}>
              {Array.from(seg.text).map((ch) => {
                const idx = i++;
                const typed = idx < count;
                const atCaret = caret && (count === 0 ? idx === 0 : idx === count - 1);
                const cls = [
                  styles.ch,
                  !typed && styles.pending,
                  atCaret && (count === 0 ? styles.caretBefore : styles.caret),
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <span key={idx} className={cls}>
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </h2>
    </section>
  );
}
