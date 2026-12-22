import Image from "next/image";
import s from "./Section.module.css";
import styles from "./ThePauseMoved.module.css";

/*
  The pause moved (Figma 3121:7474). Static: no scroll animation (overnight
  prompt). Before card, arrow, After card, then the prototype phone, which
  rises 57px above the lavender panel and hangs 52px below it as in Figma
  (percentage margins of its own width, so it scales with the column).
*/

export function ThePauseMoved() {
  return (
    <section id="the-pause-moved" className={s.section} aria-labelledby="pause-title">
      <div className={s.inner}>
        <div className={s.head}>
          <h2 id="pause-title" className={s.title}>
            The pause moved.
          </h2>
          <p className={styles.lead}>
            My first concept asked students to open a separate app mid-craving. I moved the check-in to the point of
            ordering.
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.before}>
            <p className={styles.label}>Before</p>
            <h3 className={styles.headline}>One more app to open.</h3>
            <p className={styles.body}>Students would have to remember Hungrish in the middle of a craving.</p>
            <p className={styles.ask}>Why would anyone open another app at that moment?</p>
          </div>

          {/* Bricolage's "→" (Figma 3056:512) is not in the loaded subset, so it is drawn */}
          <svg className={styles.arrow} viewBox="0 0 30 22" width="30" height="22" aria-hidden="true" focusable="false">
            <path d="M3 11h23M17 3l9 8-9 8" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className={styles.after}>
            <p className={styles.label}>After</p>
            <h3 className={`${styles.headline} ${styles.headlineTight}`}>Inside the delivery app.</h3>
            <p className={styles.afterBody}>A proposed prompt appears at the point of choice, after 10&nbsp;PM.</p>
          </div>

          <div className={styles.phone}>
            <Image
              src="/images/hungrish/pause-phone.webp"
              alt="Figma prototype: inside a delivery app at 1:12 AM, a Hungrish card asks “Hungry, or something else?” with “Actually hungry”, “Something else” and “Just let me order”."
              width={696}
              height={1290}
              sizes="(max-width: 959px) 300px, 348px"
              className={styles.phoneImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
