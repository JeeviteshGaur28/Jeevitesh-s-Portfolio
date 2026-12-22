"use client";

import { useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import styles from "./DesignSystem.module.css";

/*
  Animation D: the colour tile (Figma 3028:232). No labels at rest. On hover
  (real mouse), focus or tap a swatch grows to ~1.5x its neighbours, which
  shrink to make room inside the tile's fixed height, so nothing outside the
  tile moves. Its name slides in from the left and its hex from the right.
  Each swatch is a button whose aria-label always carries name, role and hex.

  The hex values are the palette being shown (content), so they live here as
  data rather than as page tokens.
*/

const SWATCHES = [
  { name: "Cream", role: "Page", hex: "#F6F5F3", light: false },
  { name: "Lavender", role: "Selected", hex: "#EFEBFF", light: false },
  { name: "Violet 400", role: "Glow", hex: "#B7A9F5", light: false },
  { name: "Violet 500", role: "Gradient", hex: "#8E7EEA", light: false },
  { name: "Violet 600", role: "Action", hex: "#7564D8", light: true },
  { name: "Deep", role: "Pressed", hex: "#5E49C5", light: true },
  { name: "Ink", role: "Text", hex: "#1F1B24", light: true },
  { name: "Yellow", role: "Buddy + cues", hex: "#FDCA49", light: false },
];

export function ColourPalette() {
  const [active, setActive] = useState<number | null>(null);
  // A tap or focus keeps the swatch open after the pointer leaves
  const [held, setHeld] = useState(false);

  const onEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType === "mouse" && !held) setActive(i);
  };
  const onLeaveList = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && !held) setActive(null);
  };
  const onClick = (i: number) => () => {
    if (active === i && held) {
      setActive(null);
      setHeld(false);
    } else {
      setActive(i);
      setHeld(true);
    }
  };
  // Keyboard focus only: a click also focuses the button, and onClick
  // already handles that path (otherwise the click would close it again).
  const onFocus = (i: number) => (e: FocusEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    setActive(i);
    setHeld(true);
  };
  const onBlurList = (e: FocusEvent<HTMLUListElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setActive(null);
      setHeld(false);
    }
  };

  return (
    <ul
      className={styles.swatches}
      aria-label="Colour palette"
      data-open={active !== null ? "true" : undefined}
      onPointerLeave={onLeaveList}
      onBlur={onBlurList}
      onKeyDown={(e) => {
        if (e.key === "Escape" && active !== null) {
          setActive(null);
          setHeld(false);
        }
      }}
    >
      {SWATCHES.map((sw, i) => (
        <li
          key={sw.name}
          className={styles.swatch}
          data-active={active === i ? "true" : undefined}
          data-light={sw.light ? "true" : undefined}
          style={{ "--sw": sw.hex } as CSSProperties}
        >
          <button
            type="button"
            className={styles.swatchBtn}
            aria-label={`${sw.name}, ${sw.role}, ${sw.hex}`}
            aria-pressed={active === i}
            onPointerEnter={onEnter(i)}
            onClick={onClick(i)}
            onFocus={onFocus(i)}
          >
            <span className={styles.swatchName} aria-hidden="true">
              <strong>{sw.name}</strong>
              <span>{sw.role}</span>
            </span>
            <span className={styles.swatchHex} aria-hidden="true">
              {sw.hex}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
