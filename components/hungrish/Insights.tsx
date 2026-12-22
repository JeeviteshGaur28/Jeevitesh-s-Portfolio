import { Reveal } from "@/components/shipturtle/Reveal";
import { SectionHead } from "./SectionHead";
import s from "./Section.module.css";
import styles from "./Insights.module.css";

/*
  Insights (Figma 3048:388). Four cards on a cross: top, left, right,
  bottom, over three overlapping rings and a vertical thread (decorative).
  At 1440 the cards sit in a 3x3 grid of 320px columns (2px apart) with
  ~23.5px between rows, which reproduces the Figma positions exactly.
  Below 960 they stack on the thread; the rings are dropped.
  Motion: the standard Reveal (heading ink, intro body, cards in order).
*/

const INSIGHTS = [
  {
    pos: "top",
    title: "Meet the decision moment.",
    body: "56% selected late night. One interviewee described browsing delivery apps for half an hour.",
  },
  {
    pos: "left",
    title: "Ask, don\u2019t assume.",
    body: "Boredom (36%) and routine (34%) were common; interviews also pointed to genuine hunger.",
  },
  {
    pos: "right",
    title: "Awareness isn\u2019t enough.",
    body: "82% reported they could usually or clearly distinguish hunger from craving; interviews still revealed indecision.",
  },
  {
    pos: "bottom",
    title: "Keep support optional.",
    body: "50% felt satisfied after eating; 30% did not want help. Reviews flagged forced or repetitive prompts.",
  },
] as const;

export function Insights() {
  return (
    <section id="insights" className={s.section} aria-labelledby="insights-title">
      <div className={s.inner}>
        <SectionHead
          id="insights-title"
          title="Insights"
          intro="Four insights that shaped the concept."
          className={styles.head}
        />
        <div className={styles.pattern}>
          <div className={styles.decor} aria-hidden="true">
            <span className={styles.thread} />
            <span className={`${styles.ring} ${styles.ring1}`} />
            <span className={`${styles.ring} ${styles.ring2}`} />
            <span className={`${styles.ring} ${styles.ring3}`} />
          </div>
          <ul className={styles.grid}>
            {INSIGHTS.map((it, i) => (
              <Reveal as="li" key={it.pos} variant="card" delay={0.45 + i * 0.1} className={`${styles.card} ${styles[it.pos]}`}>
                <h3 className={styles.title}>{it.title}</h3>
                <p className={styles.body}>{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
