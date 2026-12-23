import Image from "next/image";
import s from "./Section.module.css";
import styles from "./FeatureOverview.module.css";

/*
  Feature overview (Figma 3022:321). Static: no scroll animation.
  Meadow photo (also used by the footer) under a pale veil; three glass
  cards with crops of the prototype screens, two line illustrations and the
  desk scene. At ≥960 the stage is a 5-track grid (339 | 20 | 291 | 26 | 326
  at 1440, as fr) and every offset is a percentage of its own column, so
  the collage keeps the Figma proportions as it scales. Below 960 the cards
  stack and the two small illustrations are dropped.

  Added copy (content rule: AI and detection are prototype-only): a short
  note under the panel. Flagged in the build log for the designer.
*/

export function FeatureOverview() {
  return (
    <section id="features" className={s.section} aria-labelledby="features-title">
      <div className={s.inner}>
        <div className={styles.panel}>
          <Image src="/images/hungrish/meadow.webp" alt="" fill sizes="(max-width: 1188px) 100vw, 1128px" className={styles.meadow} />
          <div className={styles.veil} aria-hidden="true" />

          <div className={styles.content}>
            <h2 id="features-title" className={styles.heading}>
              Space to reflect.
              <br />
              Freedom to choose.
            </h2>
            <p className={styles.sub}>A brief check-in, optional actions and a weekly reflection on confirmed patterns.</p>

            <div className={styles.stage}>
              <div className={styles.col1}>
                <figure className={styles.card}>
                  <Image
                    src="/images/hungrish/feature-suggest.webp"
                    alt="Prototype screen: the buddy says “I noticed a few things… This looks more like boredom than hunger”, tagged “A guess, not a verdict”."
                    width={616}
                    height={334}
                    sizes="(max-width: 959px) 390px, 308px"
                    className={styles.shot}
                  />
                  <figcaption className={styles.caption}>A suggestion you can correct</figcaption>
                </figure>
                <figure className={styles.card}>
                  <Image
                    src="/images/hungrish/feature-checkin.webp"
                    alt="Prototype screen: “How’s the craving now? Nothing here is a score.”"
                    width={616}
                    height={161}
                    sizes="(max-width: 959px) 390px, 308px"
                    className={styles.shot}
                  />
                  <figcaption className={styles.caption}>A check-in after the choice</figcaption>
                </figure>
              </div>

              <div className={styles.col2}>
                <img src="/images/hungrish/ill-bowl.svg" alt="" width={184} height={184} loading="lazy" className={styles.bowl} />
                <figure className={`${styles.card} ${styles.cardLilac}`}>
                  <Image
                    src="/images/hungrish/feature-pause.webp"
                    alt="Prototype screen: a ten-minute timer at 07:18, “Let it pass like a wave. Stay with it.”"
                    width={519}
                    height={453}
                    sizes="(max-width: 959px) 390px, 260px"
                    className={styles.shot}
                  />
                  <figcaption className={styles.caption}>The optional ten-minute pause</figcaption>
                </figure>
              </div>

              <div className={styles.col3}>
                <img
                  src="/images/hungrish/ill-desk.svg"
                  alt="Illustration: the buddy dozing on a desk by a night window, beside a lamp, books and chai."
                  width={326}
                  height={324}
                  loading="lazy"
                  className={styles.desk}
                />
                <img src="/images/hungrish/ill-hand.svg" alt="" width={157} height={157} loading="lazy" className={styles.hand} />
              </div>
            </div>
          </div>
        </div>
        <p className={styles.note}>
          Screens from the Figma prototype. The suggestion is scripted; there is no real AI or detection of
          delivery-app use.
        </p>
      </div>
    </section>
  );
}
