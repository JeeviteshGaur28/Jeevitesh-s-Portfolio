import type { ReactNode } from "react";
import { caveat, instrumentSerif } from "./shipturtle/fonts";
import styles from "./StatusBar.module.css";

// The case studies' status bar (ShipTurtle): one pill holding "Jeevitesh
// Gaur Portfolio", optional text at the far right and optional inner pills
// (the round back button). It sits in the page flow and scrolls away with
// it; the fixed chrome (CaseStudyChrome.tsx) takes over after that. The
// landing page has its own fixed header (components/home/HomeHeader.tsx).
//
// Inner pills sit 6px inside the bar on all four sides (44px tall in a 56px
// bar, both fully round, so the curves are concentric). Text that starts or
// ends the bar sits 20px from its rounded end instead.

type StatusBarProps = {
  /** Inner pills before the name (ShipTurtle: the round back button). */
  start?: ReactNode;
  /** Makes the name a button (ShipTurtle: it goes home). Plain text without it. */
  onNameClick?: () => void;
  /** Text at the far right (ShipTurtle: "UI/UX Case Study"). The first thing
   *  to go when a phone is too narrow for everything. */
  label?: string;
  /** Inner pills at the far right. */
  end?: ReactNode;
  className?: string;
};

export function StatusBar({ start, onNameClick, label, end, className }: StatusBarProps) {
  // One line box, so both words share a baseline.
  const name = (
    <span className={styles.nameLine}>
      Jeevitesh Gaur <span className={styles.portfolio}>Portfolio</span>
    </span>
  );

  return (
    <div className={`${styles.root} ${instrumentSerif.variable} ${caveat.variable}${className ? ` ${className}` : ""}`}>
      <div className={styles.bar}>
        {start ? <div className={styles.group}>{start}</div> : null}
        {onNameClick ? (
          <button type="button" className={styles.name} onClick={onNameClick}>
            {name}
          </button>
        ) : (
          <p className={styles.name}>{name}</p>
        )}
        {label ? <p className={styles.label}>{label}</p> : null}
        {end ? <div className={`${styles.group} ${styles.end}`}>{end}</div> : null}
      </div>
    </div>
  );
}
