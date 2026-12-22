import s from "./Section.module.css";
import styles from "./Boundaries.module.css";

/*
  Where I drew the line (Figma 3022:474). Static: no scroll animation
  (overnight prompt). A 623px column of three ruled articles under a centred
  heading. "No food scores." keeps the no-gamification decision explicit.
*/

const LINES = [
  {
    title: "AI can be wrong.",
    body: "The suggestion must show its basis and be easy to confirm, correct or skip.",
  },
  {
    title: "Waiting stays optional.",
    body: "A compulsory timer would get in the way of someone who wants to eat.",
  },
  {
    title: "No food scores.",
    body: "The concept supports reflection and choice, without grading what a student eats.",
  },
];

export function Boundaries() {
  return (
    <section id="boundaries" className={s.section} aria-labelledby="boundaries-title">
      <div className={styles.inner}>
        <h2 id="boundaries-title" className={`${s.title} ${styles.title}`}>
          Where I drew the line.
        </h2>
        <ul className={styles.list}>
          {LINES.map((line) => (
            <li key={line.title} className={styles.item}>
              <h3 className={styles.itemTitle}>{line.title}</h3>
              <p className={styles.body}>{line.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
