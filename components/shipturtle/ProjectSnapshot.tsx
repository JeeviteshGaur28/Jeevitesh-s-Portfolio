import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./ProjectSnapshot.module.css";

// Lower part of the hero band (Figma: divider 2661:831, "Project Snapshot"
// 2678:1297, CTAs 2678:1375). Text is copied verbatim from Figma.
// Motion: card -> its title (ink) -> fields (body, 60ms apart) -> tags
// (rows, 60ms apart); then the two CTAs, 90ms apart.

const ROLE = [
  "UX audit of the test account",
  "Flows and information architecture",
  "Low-fidelity wireframes",
  "UI design and prototype",
  "Design system and handoff notes",
  "This presentation deck :)",
];

const OUTCOMES = [
  { title: "Two clear ways in", body: "Invite the seller or enter details yourself, chosen before any typing." },
  { title: "Setup made visible", body: "A new account lists what is left before it can sell." },
  { title: "Invitations tracked on their own", body: "Sent, submitted and reviewed, never mixed with approval." },
];

const TAGS = [
  "B2B SaaS",
  "UX audit",
  "Marketplace",
  "Onboarding",
  "Information architecture",
  "Form design",
  "Dashboard",
  "Design system",
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal variant="body" className={styles.field}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{children}</dd>
    </Reveal>
  );
}

export function ProjectSnapshot() {
  return (
    <div className={styles.wrap}>
      <Reveal variant="fade" className={styles.divider} aria-hidden>
        {null}
      </Reveal>

      <Reveal variant="card" as="section" className={styles.card} aria-labelledby="st-snapshot-title">
        <h2 id="st-snapshot-title" className={styles.cardTitle}>
          <Reveal as="span" variant="ink" delay={CARD_ORDER.title} className={styles.cardTitleText}>
            Project Snapshot
          </Reveal>
        </h2>
        <div className={styles.body}>
          <RevealGroup as="dl" stagger="inner" delay={CARD_ORDER.body} className={styles.column}>
            <Field label="CAPACITY">Solo project</Field>
            <Field label="MY ROLE">
              <ul className={styles.bullets}>
                {ROLE.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Field>
            <Field label="DURATION">1 week (October 2026)</Field>
            <Field label="PLATFORM">Web app, desktop admin dashboard</Field>
            <Field label="STATUS">Design challenge, clickable prototype</Field>
          </RevealGroup>

          <RevealGroup as="dl" stagger="inner" delay={CARD_ORDER.body} className={styles.column}>
            <Field label="SUMMARY">
              A redesign of how ShipTurtle marketplace owners add, invite and set up sellers, so a created account is
              never mistaken for one that&apos;s ready to sell.
            </Field>
            <Field label="DESIGN OUTCOMES">
              <ul className={styles.bullets}>
                {OUTCOMES.map((o) => (
                  <li key={o.title}>
                    <strong className={styles.outcomeTitle}>{o.title}</strong>
                    <span className={styles.outcomeBody}>{o.body}</span>
                  </li>
                ))}
              </ul>
            </Field>
            <Field label="TAGS">
              <ul className={styles.tags}>
                {TAGS.map((t) => (
                  <li key={t} className={styles.tag}>
                    {t}
                  </li>
                ))}
              </ul>
            </Field>
          </RevealGroup>
        </div>
      </Reveal>

      {/* The reveal wraps each link rather than being the link: framer-motion
          writes an inline transform on what it animates, which would
          override the links' own CSS hover scale. */}
      <RevealGroup className={styles.ctas}>
        <Reveal variant="body">
          <a href="#about" className={styles.ctaPrimary}>
            <span>Read Case Study</span>
            <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={styles.ctaArrow} />
          </a>
        </Reveal>
        <Reveal variant="body">
          <a href="#decisions" className={styles.ctaSecondary}>
            See Final Screens
          </a>
        </Reveal>
      </RevealGroup>
    </div>
  );
}
