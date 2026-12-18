import { Reveal, RevealGroup } from "./Reveal";
import { Tilt } from "./Tilt";
import styles from "./DesignSystemSection.module.css";

// "One system behind every screen" (Figma heading 2710:21, board 2724:1251,
// 1092 x 1270 at x 174). The specimen tiles are exported from Figma as
// images (they are type, colour and spacing specimens drawn at small sizes);
// the "Every component, six states" strip is rebuilt in HTML so it stays
// readable at any width. Text is copied verbatim from Figma.
//
// Desktop (>= 960px): tiles sit at their Figma positions on a stage at the
// board's proportions; the board tilts in as one showcase panel and the
// tiles stagger in (90ms).
//
// Below 960px: <BentoGrid/>, a responsive rebuild. The specimen tiles are
// HTML here (same Figma styles, values from the board node 2724:1251), so
// their text never drops under 12px when a tile is narrow; the screenshot,
// hand and brand tiles stay images (width 100%, own aspect ratio).
//   600-959px: 2 columns; type scale, screen, brand and states span both.
//   < 600px:   1 column, but the small squares (contrast + neutrals,
//              Headings "Aa" + Body "Aa") sit 2 across.

type Tile = { key: string; src: string; alt: string; x: number; y: number; w: number; h: number; span?: 2; img?: { w: number; h: number } };

const W = 1092;
const H = 1270;

const TILES: Tile[] = [
  { key: "type-scale", src: "ds-type-scale", alt: "Type scale: Display 40/48, Page 32/40, Section 24/32, Card 18/26 and Body 16/24 in Lato", x: 0, y: 0, w: 349, h: 240 },
  { key: "buttons", src: "ds-buttons", alt: "Buttons: 48px default and 40px compact, an orange Add vendor button and a white How it works button", x: 380, y: 0, w: 366, h: 240 },
  { key: "contrast", src: "ds-contrast", alt: "Contrast: brand orange at 2.8:1 for large text only, darker brand ink at 6.4:1 for small text", x: 777, y: 0, w: 305, h: 244 },
  { key: "screen", src: "ds-screen", alt: "The redesigned Manage vendors screen built from the system", x: 0, y: 258, w: 536, h: 420, span: 2 },
  { key: "headings", src: "ds-headings", alt: "Headings font: Bricolage Grotesque, Bold, 40 down to 18", x: 549, y: 258, w: 260, h: 300 },
  { key: "body", src: "ds-body", alt: "Body font: Lato, Regular and Bold, 16 down to 12", x: 822, y: 258, w: 260, h: 300 },
  { key: "logo", src: "ds-logo", alt: "The ShipTurtle turtle logo and the brand orange swatches from light tint to dark ink", x: 561, y: 580, w: 526, h: 161, span: 2 },
  { key: "greys", src: "ds-greys", alt: "Neutral swatches from light grey to near black", x: 0, y: 706, w: 84, h: 341 },
  { key: "inputs", src: "ds-inputs", alt: "Inputs: a default Business name field and an Email field in its error state with a helpful message", x: 96, y: 701, w: 300, h: 346 },
  // The hand export includes Figma's drop shadow (355 x 378 for a 341 x 353 box).
  { key: "hand", src: "ds-hand", alt: "A hand holding a laptop showing the redesigned ShipTurtle dashboard", x: 408, y: 694, w: 341, h: 353, img: { w: 355, h: 378 } },
  { key: "spacing", src: "ds-spacing", alt: "Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64", x: 761, y: 787, w: 320, h: 260 },
];

const STATES = [
  { label: "Default", text: "Add vendor", kind: "default" },
  { label: "Hover", text: "Add vendor", kind: "hover" },
  { label: "Focus", text: "Add vendor", kind: "focus" },
  { label: "Loading", text: "Adding…", kind: "loading" },
  { label: "Disabled", text: "Add vendor", kind: "disabled" },
  { label: "Error", text: "Couldn’t send", kind: "error" },
] as const;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function DesignSystemSection() {
  return (
    <section id="design-system" className={styles.section} aria-labelledby="st-ds-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-ds-title" className={styles.heading}>
          One system behind every screen
        </Reveal>
        <Reveal as="p" variant="body" className={styles.lead}>
          I built ShipTurtle’s design system alongside the screens: 128 variables, 9 text styles, and one set of rules for
          status, colour and space.
        </Reveal>
      </header>

      <BentoGrid />

      <Tilt className={styles.boardWrap} innerClassName={styles.board}>
        <span className={styles.glow} aria-hidden="true" />
        <RevealGroup className={styles.tiles}>
          {TILES.map((t) => (
            <Reveal
              key={t.key}
              variant="card"
              className={`${styles.tile} ${t.span ? styles.span2 : ""} ${styles[`t_${t.key.replace("-", "_")}`] ?? ""}`}
            >
              <div
                className={styles.tileBox}
                style={
                  {
                    "--x": pct(t.x, W),
                    "--y": pct(t.y, H),
                    "--w": pct(t.w, W),
                    "--h": pct(t.h, H),
                    "--ratio": `${t.w} / ${t.h}`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={`/images/shipturtle/${t.src}.webp`}
                  alt={t.alt}
                  width={(t.img?.w ?? t.w) * 2}
                  height={(t.img?.h ?? t.h) * 2}
                  loading="lazy"
                  style={t.img ? { width: `${(t.img.w / t.w) * 100}%`, maxWidth: "none" } : undefined}
                />
              </div>
            </Reveal>
          ))}

          <Reveal variant="card" className={`${styles.tile} ${styles.span2} ${styles.statesTile}`}>
            <StatesStrip />
          </Reveal>
        </RevealGroup>
      </Tilt>
    </section>
  );
}

function StatesStrip() {
  return (
    <div className={styles.states}>
      <p className={styles.statesLabel}>EVERY COMPONENT, SIX STATES</p>
      <ul className={styles.statesList}>
        {STATES.map((s) => (
          <li key={s.label} className={styles.state}>
            <span className={`${styles.stateButton} ${styles[s.kind]}`} aria-hidden="true">
              {s.kind === "loading" && <span className={styles.spinner} />}
              {s.text}
            </span>
            <span className={styles.stateLabel}>{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Below 960px ----------

const TYPE_SCALE = [
  { text: "Shipturtle", spec: "Display 40/48", cls: "tsDisplay" },
  { text: "Shipturtle", spec: "Page 32/40", cls: "tsPage" },
  { text: "shipturtle", spec: "Section 24/32", cls: "tsSection" },
  { text: "Shipturtle", spec: "Card 18/26", cls: "tsCard" },
  { text: "Shipturtle", spec: "Body 16/24 · Lato", cls: "tsBody" },
] as const;

/** Figma spacing tile: bar length = value x 2.6, opacity rising with it. */
const SPACING = [
  [4, 0.25],
  [8, 0.32],
  [12, 0.4],
  [16, 0.47],
  [20, 0.55],
  [24, 0.63],
  [32, 0.7],
  [40, 0.77],
  [48, 0.85],
  [64, 0.93],
] as const;

const GREYS = ["#f6f5f8", "#d6d9d7", "#606561", "#202322"];

const bento = (name: string) => `${styles.b} ${styles[name]}`;

function BentoGrid() {
  return (
    <RevealGroup className={styles.bento}>
      <Reveal variant="card" className={`${bento("bType")} ${styles.bTile}`}>
        <p className={styles.bLabel}>TYPE SCALE</p>
        <ul className={styles.tsList}>
          {TYPE_SCALE.map((r) => (
            <li key={r.cls} className={styles.tsRow}>
              <span className={`${styles.tsSample} ${styles[r.cls]}`}>{r.text}</span>
              <span className={styles.tsSpec}>{r.spec}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal variant="card" className={`${bento("bButtons")} ${styles.bTile}`}>
        <p className={styles.bNote}>
          48 default
          <br />
          40 compact
        </p>
        <div className={styles.btnStack} aria-hidden="true">
          <span className={`${styles.btnBig} ${styles.btnPrimary}`}>Add vendor</span>
          <span className={`${styles.btnBig} ${styles.btnSecondary}`}>How it works</span>
        </div>
        <p className={styles.bLabelMuted}>BUTTONS</p>
      </Reveal>

      <Reveal variant="card" className={`${bento("bContrast")} ${styles.bTile}`}>
        <p className={styles.bLabelMuted}>CONTRAST</p>
        <dl className={styles.contrastList}>
          <div className={styles.contrastRow}>
            <dt className={styles.contrastAa} style={{ color: "#ff6c4c" }}>
              Aa
            </dt>
            <dd>
              <strong>2.8:1</strong>
              <span>Large text only</span>
            </dd>
          </div>
          <div className={styles.contrastRow}>
            <dt className={styles.contrastAa} style={{ color: "#aa361f" }}>
              Aa
            </dt>
            <dd>
              <strong>6.4:1</strong>
              <span>Safe for small text</span>
            </dd>
          </div>
        </dl>
        <p className={styles.bSmall}>The orange stays. Small text takes the darker brand ink.</p>
      </Reveal>

      <Reveal variant="card" className={bento("bGreys")}>
        <ul className={styles.greys} aria-label="Neutral swatches from light grey to near black">
          {GREYS.map((g) => (
            <li key={g} style={{ background: g }} />
          ))}
        </ul>
      </Reveal>

      <Reveal variant="card" className={bento("bScreen")}>
        <img
          className={styles.bImg}
          src="/images/shipturtle/ds-screen.webp"
          alt="The redesigned Manage vendors screen built from the system"
          width={1072}
          height={840}
          loading="lazy"
        />
      </Reveal>

      <Reveal variant="card" className={`${bento("bHeadings")} ${styles.bTile} ${styles.fontTile}`}>
        <span className={styles.pillAdd} aria-hidden="true">
          <span className={styles.pillPlus}>
            <img src="/images/shipturtle/icon-plus.svg" alt="" width={16} height={16} />
          </span>
          Add vendor
        </span>
        <span className={styles.vLabel} aria-hidden="true">
          HEADINGS
        </span>
        <p className={`${styles.fontAa} ${styles.fontAaBricolage}`} aria-hidden="true">
          Aa
        </p>
        <p className={styles.fontName} style={{ fontWeight: 600 }}>
          Bricolage Grotesque
        </p>
        <p className={styles.bSmall}>Bold · 40 down to 18</p>
      </Reveal>

      <Reveal variant="card" className={`${bento("bBody")} ${styles.bTile} ${styles.fontTile}`}>
        <p className={`${styles.fontAa} ${styles.fontAaLato}`} aria-hidden="true">
          Aa
        </p>
        <p className={`${styles.fontName} ${styles.lato}`} style={{ fontWeight: 700 }}>
          Lato
        </p>
        <p className={styles.bSmall}>Regular &amp; Bold · 16 down to 12</p>
      </Reveal>

      <Reveal variant="card" className={bento("bLogo")}>
        <img
          className={styles.bImg}
          src="/images/shipturtle/ds-logo.webp"
          alt="The ShipTurtle turtle logo and the brand orange swatches from light tint to dark ink"
          width={1052}
          height={322}
          loading="lazy"
        />
      </Reveal>

      <Reveal variant="card" className={`${bento("bInputs")} ${styles.bTile}`}>
        <p className={styles.inputsTitle}>INPUTS</p>
        <div className={styles.field} aria-hidden="true">
          <span className={styles.fieldLabel}>Business name</span>
          <span className={styles.input}>Kora Home Goods</span>
        </div>
        <div className={styles.field} aria-hidden="true">
          <span className={styles.fieldLabel}>Email</span>
          <span className={`${styles.input} ${styles.inputError}`}>kora@home</span>
          <span className={styles.fieldError}>Add the full address, like name@shop.com</span>
        </div>
      </Reveal>

      <Reveal variant="card" className={bento("bHand")}>
        <img
          className={styles.bImg}
          src="/images/shipturtle/ds-hand.webp"
          alt="A hand holding a laptop showing the redesigned ShipTurtle dashboard"
          width={710}
          height={756}
          loading="lazy"
        />
      </Reveal>

      <Reveal variant="card" className={`${bento("bSpacing")} ${styles.bTile}`}>
        <p className={styles.spacingTitle} aria-hidden="true">
          SPACING
        </p>
        <ul className={styles.spacing} aria-label="Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64">
          {SPACING.map(([v, a]) => (
            <li key={v}>
              <span className={styles.bar} style={{ height: `${v * 2.6}px`, background: `rgba(255, 108, 76, ${a})` }} />
              <span className={styles.barValue}>{v}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal variant="card" className={bento("bStates")}>
        <StatesStrip />
      </Reveal>
    </RevealGroup>
  );
}
