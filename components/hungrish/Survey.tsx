import { CARD_ORDER, SECTION_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import { SectionHead } from "./SectionHead";
import { GrowBar } from "./GrowBar";
import s from "./Section.module.css";
import styles from "./Survey.module.css";

// Figma 3121:7472 "What the survey revealed". Text and numbers are copied
// verbatim from Figma: the late-night card with its 50-dot grid
// (2982:4482), triggers and location (2982:4542) and the two findings
// with their design responses (3121:7471).

const LATE_NIGHT = 28; // of 50 dots filled

// Trigger bars run on a 0–40% scale (Figma: 36% = 315 of a 350 track)
const TRIGGERS = [
  { label: "Boredom", value: 36, strong: true },
  { label: "Routine", value: 34, strong: true },
  { label: "Stress", value: 30 },
  { label: "Reward", value: 24 },
  { label: "Loneliness", value: 20 },
  { label: "Peer pressure", value: 8 },
];
const TRIGGER_SCALE = 40;

const PLACES = [
  { label: "In bed", value: 44 },
  { label: "Alone in their room", value: 32 },
];

// "Felt satisfied after eating" split (3009:8801), darkest first
const AFTER_EATING = [
  { label: "satisfied", value: 50 },
  { label: "neutral", value: 24 },
  { label: "guilty", value: 22 },
  { label: "wanted more", value: 4 },
];

export function Survey() {
  return (
    <section id="survey" className={`${s.section} ${styles.section}`} aria-labelledby="hg-survey-title">
      <div className={s.inner}>
        <SectionHead
          id="hg-survey-title"
          title="What the survey revealed"
          intro="50 college students · Self-reported responses"
          className={styles.head}
        />

        {/* late-night share */}
        <Reveal variant="card" className={styles.late}>
          <div className={styles.lateText}>
            <Reveal as="p" variant="fade" delay={CARD_ORDER.title} className={styles.lateNumber}>
              56%
            </Reveal>
            <Reveal as="p" variant="body" delay={CARD_ORDER.body} className={styles.finding}>
              selected late night as a craving time
            </Reveal>
            <Reveal as="p" variant="body" delay={CARD_ORDER.body} className={styles.sample}>
              28 of 50 respondents · timing options overlapped
            </Reveal>
          </div>
          <Reveal variant="swell" delay={CARD_ORDER.inner} className={styles.dotsWrap}>
            <div className={styles.dots} role="img" aria-label={`${LATE_NIGHT} of 50 dots filled`}>
              {Array.from({ length: 50 }, (_, i) => (
                <span key={i} className={i < LATE_NIGHT ? styles.dotOn : styles.dotOff} />
              ))}
            </div>
          </Reveal>
        </Reveal>

        {/* triggers | rule | location */}
        <div className={styles.split}>
          <div className={styles.triggers}>
            <Reveal as="h3" variant="ink" className={styles.h3}>
              What sets it off
            </Reveal>
            <Reveal as="p" variant="body" className={styles.note}>
              Students could pick more than one, so these overlap.
            </Reveal>
            <RevealGroup as="ul" stagger="inner" delay={SECTION_ORDER.media} className={styles.bars}>
              {TRIGGERS.map((t) => (
                <Reveal as="li" variant="row" key={t.label} className={styles.barRow}>
                  <span className={styles.barLabel}>{t.label}</span>
                  <span className={styles.track}>
                    <GrowBar
                      className={t.strong ? styles.fillStrong : styles.fillSoft}
                      style={{ width: `${(t.value / TRIGGER_SCALE) * 100}%` }}
                    />
                  </span>
                  <span className={styles.barValue}>{t.value}%</span>
                </Reveal>
              ))}
            </RevealGroup>
            <Reveal variant="body" className={styles.scale} aria-hidden>
              <span className={styles.scaleTrack}>
                <span>0</span>
                <span>{TRIGGER_SCALE}%</span>
              </span>
            </Reveal>
          </div>

          <span className={styles.rule} aria-hidden="true" />

          <div className={styles.places}>
            <Reveal as="h3" variant="ink" className={styles.h3}>
              Where it happens
            </Reveal>
            <Reveal as="p" variant="body" className={`${styles.note} ${styles.placesNote}`}>
              Students could select more than one context.
            </Reveal>
            <RevealGroup as="ul" delay={SECTION_ORDER.media} className={styles.placeList}>
              {PLACES.map((p) => (
                <Reveal as="li" variant="row" key={p.label} className={styles.place}>
                  <span className={styles.placeValue}>{p.value}%</span>
                  <span className={styles.placeBody}>
                    <span className={styles.placeLabel}>{p.label}</span>
                    <span className={`${styles.track} ${styles.trackThin}`}>
                      <GrowBar className={styles.fillStrong} style={{ width: `${p.value}%` }} />
                    </span>
                  </span>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </div>

        {/* findings + what they changed */}
        <div className={styles.findings}>
          <article className={styles.article}>
            <div className={styles.stat}>
              <Reveal as="p" variant="fade" className={styles.bigNumber}>
                50%
              </Reveal>
              <Reveal as="p" variant="body" className={styles.statText}>
                Felt satisfied after eating; 24% felt neutral, 22% guilty and 4% wanted more.
              </Reveal>
              <Reveal variant="body" delay={SECTION_ORDER.media} className={styles.splitBarWrap}>
                <GrowBar
                  className={styles.splitBar}
                  label={AFTER_EATING.map((a) => `${a.value}% ${a.label}`).join(", ")}
                >
                  {AFTER_EATING.map((a, i) => (
                    <span key={a.label} className={styles[`split${i + 1}`]} style={{ flexGrow: a.value }} />
                  ))}
                </GrowBar>
              </Reveal>
            </div>
            <div className={styles.response}>
              <Reveal as="h3" variant="ink" className={styles.responseTitle}>
                Keep eating a valid choice.
              </Reveal>
              <Reveal as="p" variant="body" className={styles.responseText}>
                I avoided calories, streaks and scores. Students can order and still use the check-in.
              </Reveal>
            </div>
          </article>

          <article className={styles.article}>
            <div className={styles.stat}>
              <Reveal as="p" variant="fade" className={styles.bigNumber}>
                30%
              </Reveal>
              <Reveal as="p" variant="body" className={styles.statText}>
                Said they would not want help. 36% said maybe, and 34% said yes.
              </Reveal>
            </div>
            <div className={styles.response}>
              <Reveal as="h3" variant="ink" className={styles.responseTitle}>
                Make it easy to leave.
              </Reveal>
              <Reveal as="p" variant="body" className={styles.responseText}>
                Every step is skippable. Students can return to ordering without explaining themselves.
              </Reveal>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
