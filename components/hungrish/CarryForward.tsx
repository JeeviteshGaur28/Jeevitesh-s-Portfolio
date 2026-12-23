import s from "./Section.module.css";
import styles from "./CarryForward.module.css";

/* What I'd carry forward (Figma 3115:451). Static. */

const LEARNINGS = [
  "Timing is part of the interface. Moving the check-in to the moment of ordering mattered more than adding another feature.",
  "AI should offer a hypothesis, not a verdict. The person needs an easy way to correct it or move on.",
  "Research gives me direction, not proof. The next step is to see whether students welcome this support in the moment.",
];

export function CarryForward() {
  return (
    <section id="carry-forward" className={s.section} aria-labelledby="carry-title">
      <div className={styles.inner}>
        <h2 id="carry-title" className={`${s.title} ${styles.title}`}>
          What I&rsquo;d carry forward
        </h2>
        <div className={styles.text}>
          {LEARNINGS.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
