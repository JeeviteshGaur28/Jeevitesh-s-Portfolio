"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Reveal } from "@/components/shipturtle/Reveal";
import styles from "./ProblemSolution.module.css";

// Figma 3126:7480 ("The problem" / "The solution"), connector lines
// 2982:4430–4433, the Calm buddy 2982:4435 and its glow 2982:4434.
// Text is verbatim from Figma.
//
// Animation A (scroll-scrubbed, runs forwards and backwards with the
// scroll): after the problem, the buddy pops up at the top of the left
// line, travels down and along it to the centre while the purple glow
// appears, then travels along the right line and the solution is revealed
// as it arrives. Below 960 the blocks stack and the buddy travels down one
// vertical line. Reduced motion, no JS and the server HTML show the
// finished composition (glow and solution visible, buddy at rest in the
// centre, as in Figma).
//
// Two small deviations from the frame: the left line starts 12 below the
// problem paragraph (in Figma it starts inside it and crosses the text),
// and the solution has the same 26 heading gap as the problem (0 in Figma).

type Pt = [number, number]; // x as a fraction of the band width, y in px

// Band coordinates measured in Figma (band = the 320 gap between blocks).
const WIDE: Pt[] = [
  [0.2606, 12], // pops up: top of the left line
  [0.2606, 103.5], // left elbow
  [0.3936, 103.5], // end of the left line
  [0.5, 97], // centre of the glow (Figma's buddy position)
  [0.6232, 104.5], // start of the right line
  [0.7553, 104.5], // right elbow
  [0.7553, 216], // end of the right line, above the solution
];
const STACKED: Pt[] = [
  [0.5, 16],
  [0.5, 100],
  [0.5, 184],
];
const CENTRE = { wide: 3, stacked: 1 }; // index of the glow centre in each path

// Scroll progress -> phase. p in [0, 1].
const POP = [0, 0.08];
const LEG1 = [0.08, 0.42];
const LEG2 = [0.55, 0.85];
const GLOW = [0.18, 0.45];
const SOLUTION = [0.68, 0.92];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const phase = (p: number, [a, b]: number[]) => clamp01((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Point at fraction t along a polyline (by length).
function along(pts: [number, number][], t: number): [number, number] {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0) || 1;
  let d = clamp01(t) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, d / seg[i]) : 1;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}

function buddyAt(p: number, width: number, stacked: boolean): [number, number] {
  const path = (stacked ? STACKED : WIDE).map(([x, y]) => [x * width, y] as [number, number]);
  const c = stacked ? CENTRE.stacked : CENTRE.wide;
  if (p <= LEG2[0]) return along(path.slice(0, c + 1), ease(phase(p, LEG1)));
  return along(path.slice(c), ease(phase(p, LEG2)));
}

function useScene(target: React.RefObject<HTMLElement>, band: React.RefObject<HTMLElement>) {
  const [live, setLive] = useState(false);
  const width = useMotionValue(0);
  const stacked = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 959.98px)");
    const sync = () => {
      stacked.current = narrow.matches;
      if (band.current) width.set(band.current.getBoundingClientRect().width);
    };
    sync();
    setLive(!reduce.matches);
    const ro = new ResizeObserver(sync);
    if (band.current) ro.observe(band.current);
    const onReduce = () => setLive(!reduce.matches);
    reduce.addEventListener("change", onReduce);
    narrow.addEventListener("change", sync);
    return () => {
      ro.disconnect();
      reduce.removeEventListener("change", onReduce);
      narrow.removeEventListener("change", sync);
    };
  }, [band, width]);

  // 0 when the band's top reaches 75% of the viewport, 1 when the solution's
  // bottom does; a light spring keeps wheel steps smooth.
  const { scrollYProgress } = useScroll({ target, offset: ["start 0.75", "end 0.75"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  const x = useTransform<number, number>([p, width] as MotionValue<number>[], ([v, w]) => buddyAt(v, w, stacked.current)[0] - 34);
  const y = useTransform<number, number>([p, width] as MotionValue<number>[], ([v, w]) => buddyAt(v, w, stacked.current)[1] - 34);
  const pop = useTransform(p, (v) => ease(phase(v, POP)));
  const glow = useTransform(p, (v) => ease(phase(v, GLOW)));
  const glowScale = useTransform(glow, [0, 1], [0.6, 1]);
  const sol = useTransform(p, (v) => ease(phase(v, SOLUTION)));
  const solY = useTransform(sol, [0, 1], [28, 0]);
  const solBlur = useTransform(sol, (v) => `blur(${(1 - v) * 4}px)`);

  return { live, x, y, pop, glow, glowScale, sol, solY, solBlur };
}

export function ProblemSolution() {
  const scene = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const a = useScene(scene, band);

  return (
    <section id="problem" className={styles.section} aria-labelledby="hg-problem-title">
      <div className={styles.inner}>
        <div className={styles.problem}>
          <Reveal as="h2" variant="ink" id="hg-problem-title" className={styles.heading}>
            The problem
          </Reveal>
          <Reveal as="p" variant="body" className={styles.body}>
            Students described indecision before ordering: the same urge might come from hunger, boredom or routine.
            The issue isn&apos;t eating late. It&apos;s making a choice when the context is unclear.
          </Reveal>
        </div>

        <div ref={scene} className={styles.scene}>
          <div ref={band} className={styles.band} aria-hidden="true">
            <span className={styles.lineIn} />
            <span className={styles.lineOut} />
            <motion.span
              className={styles.glow}
              style={a.live ? { opacity: a.glow, scale: a.glowScale } : undefined}
            />
            <motion.span
              className={a.live ? `${styles.buddy} ${styles.buddyLive}` : styles.buddy}
              style={a.live ? { x: a.x, y: a.y, scale: a.pop, opacity: a.pop } : undefined}
            >
              <img src="/images/hungrish/buddy-calm.svg" alt="" width={68} height={68} loading="lazy" className={styles.buddyImg} />
            </motion.span>
          </div>

          <motion.div
            className={styles.solution}
            style={a.live ? { opacity: a.sol, y: a.solY, filter: a.solBlur } : undefined}
          >
            <h2 className={styles.heading}>The solution</h2>
            <p className={styles.body}>
              Hungrish is a proposed check-in inside delivery apps after 10 PM. It offers a possible explanation from
              confirmed check-ins. Students can confirm it, correct it, skip it or continue ordering.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
