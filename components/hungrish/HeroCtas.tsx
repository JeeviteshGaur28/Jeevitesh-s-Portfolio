import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import styles from "./HeroCtas.module.css";

// The two neumorphic pills under the hero card (Figma 3001:7605).
// The reveal wraps each link rather than being the link: framer-motion
// writes an inline transform on what it animates, which would override
// the links' own hover scale.
//
// "View final screens" goes to the screens ring (#screens) after the five
// design decisions (docs/hungrish-build-log.md, screens showcase entries).
//
// id="hg-hero-end": the fixed "Available for work" pill (page.tsx) appears
// once this row, the last part of the hero, has scrolled past.

export function HeroCtas() {
  return (
    <RevealGroup className={styles.row} id="hg-hero-end">
      <Reveal variant="body">
        <a href="#snapshot" className={styles.primary}>
          <span>Read full case study</span>
          {/* Figma 3120:7466: grey disc with a down arrow */}
          <svg className={styles.chip} viewBox="0 0 31 31" aria-hidden="true">
            <circle cx="15.5" cy="15.5" r="15.5" />
            <path d="M15.58 22.37V8.23M21.47 16.47l-5.89 5.9-5.9-5.9" />
          </svg>
        </a>
      </Reveal>
      <Reveal variant="body">
        <a href="#screens" className={styles.secondary}>
          View final screens
        </a>
      </Reveal>
    </RevealGroup>
  );
}
