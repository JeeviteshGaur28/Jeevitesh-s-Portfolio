import { Reveal } from "./Reveal";
import { ScrollWindow } from "./ScrollWindow";
import { Tilt } from "./Tilt";
import styles from "./NutshellSection.module.css";

// Figma: "In a nutshell," 2683:58, "I took this" 2683:63 + frame 2687:73,
// "And made this" 2683:65 + frame 2687:75, glow 2687:76.
// Text is copied verbatim from Figma.
// Motion: heading + labels "ink", before frame "card", the after
// dashboard is a showcase panel ("tilt", scroll-linked).
export function NutshellSection() {
  return (
    <section className={styles.section} aria-labelledby="st-nutshell-title">
      <div className={styles.inner}>
        <Reveal as="h2" variant="ink" id="st-nutshell-title" className={styles.heading}>
          In a nutshell,
        </Reveal>

        <div className={styles.collage}>
          <span className={styles.glow} aria-hidden="true" />

          <div className={styles.rowBefore}>
            <Reveal variant="card" delay={0.3} className={styles.frameBefore}>
              <ScrollWindow id="before" ratio="587 / 337" />
            </Reveal>
            <Reveal as="p" variant="ink" delay={0.15} className={`${styles.label} ${styles.labelBefore}`}>
              I took this
            </Reveal>
          </div>

          <div className={styles.rowAfter}>
            <Reveal as="p" variant="ink" delay={0.15} className={`${styles.label} ${styles.labelAfter}`}>
              And made this
            </Reveal>
            <Tilt className={styles.frameAfter}>
              <ScrollWindow id="after" ratio="617 / 445" />
            </Tilt>
          </div>
        </div>

        {/* The result caption ("Which turned a cluttered...") is rendered by
            PlaneFlight, pinned above the trail that starts under it. */}
      </div>
    </section>
  );
}
