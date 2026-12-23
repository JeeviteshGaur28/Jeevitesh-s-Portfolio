import s from "./Section.module.css";
import styles from "./NextTest.module.css";

/*
  What I still need to test (Figma 3022:557). Static. Keeps the case study
  honest about the next step: the concept is not user-tested.
*/

export function NextTest() {
  return (
    <section id="next-test" className={s.section} aria-labelledby="next-test-title">
      <div className={styles.inner}>
        <h2 id="next-test-title" className={`${s.title} ${styles.title}`}>
          What I still need to test.
        </h2>
        <p className={styles.body}>
          Convenience sampling and the survey title may bias findings. Pause prompts, AI and delivery integration still
          need validation.
        </p>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>First test plan</h3>
          <p className={styles.body}>
            Test with 5–6 students. Can they dismiss, correct and keep ordering? Track completion and discomfort.
          </p>
        </div>
      </div>
    </section>
  );
}
