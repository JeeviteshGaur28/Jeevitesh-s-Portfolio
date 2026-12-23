import Image from "next/image";
import s from "./Section.module.css";
import styles from "./DesignSystem.module.css";
import { ColourPalette } from "./ColourPalette";

/*
  The design system (Figma 3121:7476). Static except the colour tile
  (animation D, ColourPalette). Figma places the tiles absolutely on a
  1129px board; here the same bento is rebuilt from grids whose fr tracks
  are the Figma widths, so it matches at 1440 and shrinks proportionally
  down to 960, then stacks.

  Band 1: type | app + AI screens | buddy moods
  Band 2: [spacing | illustration | actions] / [home phone | ink tiles /
          (contrast | navigation)]  beside  [wordmark / colour palette]
*/

const WEIGHTS = [
  { w: 700, label: "Bold · 700" },
  { w: 600, label: "Semibold · 600" },
  { w: 500, label: "Medium · 500" },
  { w: 400, label: "Regular · 400" },
  { w: 300, label: "Light · 300" },
];

const SPACES = [4, 8, 12, 16, 20, 24, 32, 40];
const BAR_H = [7, 14, 22, 29, 36, 43, 58, 72]; // Figma bar heights (px at 1440)

const RADII = [
  { label: "12", cls: "r12" },
  { label: "20", cls: "r20" },
  { label: "28", cls: "r28" },
  { label: "Pill", cls: "rPill" },
] as const;

const INK = [
  { src: "ink-1", alt: "Moon and cloud" },
  { src: "ink-2", alt: "Hand scrolling a phone" },
  { src: "ink-3", alt: "Plate with fork and spoon" },
  { src: "ink-4", alt: "Hourglass" },
  { src: "ink-5", alt: "Glass of water and sneakers" },
  { src: "ink-6", alt: "Takeaway box with chopsticks" },
];

const PAIRS = [
  { ratio: "15.5 : 1", what: "Text on page", pair: "#1F1B24 on #F6F5F3", cls: "pairPage" },
  { ratio: "4.6 : 1", what: "Solid button label", pair: "#FFFFFF on #7564D8", cls: "pairAction" },
  { ratio: "4.9 : 1", what: "Secondary text", pair: "#6E6878 on #F6F5F3", cls: "pairMuted" },
] as const;

const BUDDIES = [
  { src: "buddy-curious", alt: "Buddy, curious" },
  { src: "buddy-sleepy", alt: "Buddy, sleepy" },
  { src: "buddy-thinking", alt: "Buddy, thinking" },
];

const IMG = "/images/hungrish/ds-";

export function DesignSystem() {
  return (
    <section id="design-system" className={s.section} aria-labelledby="ds-title">
      <div className={s.inner}>
        <h2 id="ds-title" className={`${s.title} ${styles.title}`}>
          The design system
        </h2>

        <div className={styles.board}>
          {/* Band 1 */}
          <div className={styles.band1}>
            <div className={`${styles.tile} ${styles.type}`}>
              <p className={styles.typeLabel}>Font</p>
              <p className={styles.typeName}>Onest</p>
              <p className={styles.sample}>The quick brown fox jumps over the lazy dog.</p>
              <ul className={styles.weights}>
                {WEIGHTS.map((w) => (
                  <li key={w.w}>
                    <span className={styles.weightName} style={{ fontWeight: w.w }}>
                      Onest
                    </span>
                    <span className={styles.weightLabel}>{w.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.screens}>
              <Image
                src={`${IMG}app-ai.webp`}
                alt="Three prototype screens: onboarding (“You’re all set, Aanya”), the scripted “AI thinking” screen with the buddy, and the You screen with sample profile data."
                width={1062}
                height={665}
                sizes="(max-width: 959px) 92vw, 708px"
                className={styles.screensImg}
              />
            </div>

            <ul className={styles.buddies} aria-label="Buddy moods">
              {BUDDIES.map((b) => (
                <li key={b.src}>
                  <Image src={`${IMG}${b.src}.webp`} alt={b.alt} width={207} height={207} sizes="103px" />
                </li>
              ))}
            </ul>
          </div>

          {/* Band 2 */}
          <div className={styles.band2}>
            <div className={styles.left}>
              <div className={styles.row2a}>
                <div className={`${styles.tile} ${styles.spacing}`}>
                  <p className={styles.label}>Spacing</p>
                  <ul className={styles.bars} aria-label="Spacing scale in pixels">
                    {SPACES.map((v, i) => (
                      <li key={v} className={styles.barItem}>
                        <span className={styles.bar} style={{ height: BAR_H[i] }} data-step={i + 1} aria-hidden="true" />
                        <span className={styles.barValue} data-hl={v === 20 ? "true" : undefined}>
                          {v}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.margin}>20 = screen margin</p>
                  <ul className={styles.radii} aria-label="Corner radii">
                    {RADII.map((r) => (
                      <li key={r.label}>
                        <span className={`${styles.radiusBox} ${styles[r.cls]}`} aria-hidden="true" />
                        <span className={styles.radiusLabel}>{r.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`${styles.tile} ${styles.tileWhite} ${styles.illus}`}>
                  <p className={styles.label}>Illustration</p>
                  <Image
                    src={`${IMG}illustration.webp`}
                    alt="Line illustration of three friends sitting cross-legged, one holding a cup of tea."
                    width={364}
                    height={404}
                    sizes="182px"
                    className={styles.illusImg}
                  />
                </div>

                <div className={`${styles.tile} ${styles.tileWhite} ${styles.actions}`}>
                  <p className={styles.label}>Actions</p>
                  <div
                    className={styles.actionDemo}
                    role="img"
                    aria-label="Action styles: a glowing primary button “Start a pause”, a secondary button “Not quite, let me pick”, a text link “Just let me order”, and two chips, “A guess, not a verdict” and a selected “Bored”."
                  >
                    <span className={styles.glowBtn}>Start a pause</span>
                    <span className={styles.secondaryBtn}>Not quite, let me pick</span>
                    <span className={styles.textLink}>Just let me order</span>
                    <span className={styles.chips}>
                      <span className={styles.chip}>A guess, not a verdict</span>
                      <span className={`${styles.chip} ${styles.chipOn}`}>Bored</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.row2b}>
                <div className={styles.home}>
                  <span className={styles.homePanel} aria-hidden="true" />
                  <Image
                    src={`${IMG}home.webp`}
                    alt="A hand holding a phone with the Tonight home screen: “Quiet so far, Aanya.”"
                    width={371}
                    height={616}
                    sizes="247px"
                    className={styles.homeImg}
                  />
                </div>

                <div className={styles.stack}>
                  <div className={`${styles.tile} ${styles.ink}`}>
                    <p className={styles.label}>Ink tiles</p>
                    <ul className={styles.inkRow}>
                      {INK.map((t) => (
                        <li key={t.src} className={styles.inkTile}>
                          <Image src={`${IMG}${t.src}.webp`} alt={t.alt} width={156} height={156} sizes="78px" />
                        </li>
                      ))}
                    </ul>
                    <p className={styles.caption}>Ink tiles keep the yellow buddy visually distinct.</p>
                  </div>

                  <div className={styles.row2c}>
                    <div className={`${styles.tile} ${styles.tileWhite} ${styles.contrast}`}>
                      <p className={styles.label}>Contrast</p>
                      <ul className={styles.pairs}>
                        {PAIRS.map((p) => (
                          <li key={p.what} className={styles.pairRow}>
                            <span className={`${styles.pairBox} ${styles[p.cls]}`} aria-hidden="true">
                              Aa
                            </span>
                            <span className={styles.pairText}>
                              <strong className={styles.pairRatio}>{p.ratio}</strong>
                              <span>{p.what}</span>
                              <span>{p.pair}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`${styles.tile} ${styles.nav}`}>
                      <p className={styles.label}>Navigation</p>
                      <div className={styles.tabBars}>
                        <span className={styles.tabBar}>
                          <Image
                            src={`${IMG}tab-tonight.webp`}
                            alt="Tab bar with Tonight active: Tonight, Week, a centre pause button, Toolkit, You."
                            width={576}
                            height={166}
                            sizes="288px"
                          />
                        </span>
                        <span className={styles.tabBar}>
                          <Image
                            src={`${IMG}tab-toolkit.webp`}
                            alt="The same tab bar with Toolkit active."
                            width={576}
                            height={166}
                            sizes="288px"
                          />
                        </span>
                      </div>
                      <p className={styles.caption}>Four destinations. The centre action starts a check-in.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.right}>
              <p className={styles.wordmark}>
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG */}
                <img src={`${IMG}mascot.svg`} alt="" width={61} height={61} loading="lazy" className={styles.mascot} />
                hungrish
              </p>
              <div className={`${styles.tile} ${styles.tileWhite} ${styles.colour}`}>
                <ColourPalette />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
