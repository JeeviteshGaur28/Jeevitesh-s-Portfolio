"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./Hero.module.css";
import home from "./HomeChrome.module.css";
// The case studies' buttons live in ShipTurtle's Project Snapshot (no
// shared component); reused from there, not copied.
import caseStudy from "../shipturtle/ProjectSnapshot.module.css";
import { caveat } from "../shipturtle/fonts";
import { AudioPlayer } from "./AudioPlayer";
import { scrollToSection } from "./scrollToSection";

// Item 4: splits text into individually-hoverable letters. Hovering "D"
// tilts and recolors only "D" (see .letter:hover in Hero.module.css) -
// every other letter is unaffected.
//
// `leadingTrim`: capital letters carry left-side-bearing baked into their
// glyph box (empty space before the ink starts), so a plain shape like
// the eyebrow's dot - which has no such bearing - always sits a few
// pixels left of where a letter's visible strokes begin, even though
// both start at the exact same box edge. This nudges only the FIRST
// letter's own box via margin-left (not a transform on the whole line),
// so it extends the line's left edge without moving its right edge -
// right-alignment with the word below stays exact.
function HoverLetters({ text, leadingTrim }: { text: string; leadingTrim?: number }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        // Hover detection lives on this OUTER span, which never itself
        // transforms - a stable hitbox. The tilt is applied to the INNER
        // span only, purely visual. Without this split, a rotated letter's
        // hitbox shifts with it (browsers hit-test the transformed box),
        // which overlaps into neighboring letters and is exactly what was
        // causing the glitchy re-triggering on fast cursor movement.
        <span
          key={i}
          className={styles.letterHit}
          style={i === 0 && leadingTrim ? { marginLeft: -leadingTrim } : undefined}
        >
          <span className={styles.letter}>{ch === " " ? " " : ch}
        </span>
        </span>
      ))}
    </>
  );
}

// The two handwritten lines (eyebrow and roles): Figma Caveat Regular 20,
// uppercase, 1px tracking. The Figma text spaces its words out with runs of
// spaces; word-spacing gives the same air with ordinary text.
const handClass = `${caveat.className} whitespace-nowrap text-[20px] uppercase leading-[normal] tracking-[1px] [word-spacing:0.15em] text-[#18191B] dark:text-[#EFF0F1]`;

function Eyebrow() {
  return (
    <div data-hero-eyebrow className="flex items-baseline gap-[8px]">
      <span className="h-[8px] w-[8px] shrink-0 bg-[#FE5B2A] opacity-80" />
      <p className={handClass}>Hi I&rsquo;m Jeevitesh Gaur. A-</p>
    </div>
  );
}

// Item 3: auto-swapping last word. Words display for ~2s, then cross-slide
// (new word in from below, old word out above) inside a fixed-width,
// right-aligned, overflow-hidden box. Every word renders as an invisible
// sizer (see .wordSizer in Hero.module.css) so the browser measures real
// widths and picks the true widest one - not just the longest string.
const SWAP_WORDS = ["Solves", "Builds", "Codes", "Crafts", "Shapes", "Tests", "Ships"];

// Phones leave out "Shapes", the widest word, so the record player beside
// the word gets the room to show its controls. home-responsive.css hides
// its sizer there from the first paint; this drops it from the rotation.
const PHONE_QUERY = "(max-width: 767.98px)";
const PHONE_SKIP = "Shapes";

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return phone;
}

function SwappingWord() {
  // A running count (the AnimatePresence key); the word is count % length,
  // so the list can change length (phone / not) without going out of range.
  const [count, setCount] = useState(0);
  const phone = usePhone();
  const words = phone ? SWAP_WORDS.filter((w) => w !== PHONE_SKIP) : SWAP_WORDS;

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => c + 1);
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={styles.wordSwap}>
      {SWAP_WORDS.map((word) => (
        <span key={word} data-swap-sizer={word} className={styles.wordSizer} aria-hidden="true">
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={count}
          className={styles.wordItem}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <HoverLetters text={words[count % words.length]} />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const headlineTextClass = `${styles.headlineText} font-bricolage text-[100px] font-medium leading-[1.001] tracking-[1px] text-[#0C0C0C] dark:text-[#EFF0F1]`;
const headlineTextStyle = { fontVariationSettings: '"opsz" 14, "wdth" 100' } as const;

// Headline is two rows sharing one right edge, matching Figma: row 1 is
// "Designer Who" alone; row 2 is the audio player sitting beside the
// swapping word, with the word's own right edge lined up under "Who" -
// not the audio player's left edge lined up under "D" (that only happens
// to look true for whichever word's width happens to match, it isn't a
// real constraint). Flexbox can't express "match row 1's width exactly"
// on its own - align-items:flex-end lets whichever row is WIDER drag the
// other one along with it, which is exactly what shifted "Designer Who"
// off the eyebrow dot's left edge before. So row 2 gets an explicit width
// measured from row 1's real rendered box, then right-aligns its own
// content inside that fixed width - row 1 never moves regardless of how
// long the current swap word is.
function Headline() {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const [line1Width, setLine1Width] = useState<number>();

  // A ResizeObserver, not a one-shot measurement + `document.fonts.ready`
  // callback: that promise can resolve before the browser has actually
  // reflowed this element with the real webfont, so the captured width
  // stayed locked to the narrower fallback-font render. A ResizeObserver
  // re-fires whenever this element's real layout box changes size, for
  // any reason (webfont swap included), so it can't go stale like that.
  useLayoutEffect(() => {
    const el = line1Ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setLine1Width(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-headline className={styles.headline} role="heading" aria-level={1}>
      <span data-headline-line="primary" ref={line1Ref} className={`${headlineTextClass} whitespace-nowrap`} style={headlineTextStyle}>
        <HoverLetters text="Designer Who" leadingTrim={10} />
      </span>
      <div data-headline-second-line className="relative flex items-center justify-end" style={{ width: line1Width }}>
        {/* Left edge pinned to 0 - row 2 shares the same left origin as
            row 1 (both flex-start in .headline), so 0 here IS "Designer"'s
            own left edge ("D"), a fixed anchor with no measurement needed. */}
        <div data-audio-anchor className="absolute left-0 top-1/2" style={{ transform: "translateY(calc(-50% + 7px))" }}>
          <AudioPlayer />
        </div>
        <span data-headline-line="swap" className={`${headlineTextClass} translate-y-[3px] whitespace-nowrap`} style={headlineTextStyle}>
          <SwappingWord />
        </span>
      </div>
    </div>
  );
}

// Under the headline (Figma 3252:12356 and the two "Container" chips): the
// roles in the eyebrow's hand, then the landing's blue tags (#0059FF on
// rgba(0,89,255,0.11), Bricolage Medium 16 on a 12px line, 6 / 8px padding,
// 4px corners). Information, not controls: no hover. The chips sit on the
// copy's left edge with a 12px gap (Figma had them 3px in and 45px apart).
// At 1440 x 900 the roles start at y 557 and the chips at y 611, as in Figma.
function HeroMeta() {
  const chipClass =
    "rounded-[4px] bg-[rgba(0,89,255,0.11)] px-[8px] py-[6px] font-bricolage text-[16px] font-medium capitalize leading-[12px] tracking-[-0.2px] whitespace-nowrap text-[#0059FF] dark:bg-[rgba(96,149,249,0.16)] dark:text-[#8DB2FF]";
  return (
    <div data-hero-meta className="mt-[57px] flex flex-col items-start gap-[29px]">
      <p data-hero-roles className={handClass}>
        Interaction Designer
        <span aria-hidden="true" className="mx-[0.75em]">\</span>
        <span className="sr-only">and </span>
        Product Designer
      </p>
      <div data-hero-chips className="flex flex-wrap gap-[12px]">
        <p className={chipClass} style={headlineTextStyle}>
          Ahmedabad, India
        </p>
        <p className={chipClass} style={headlineTextStyle}>
          Graduating 2027
        </p>
      </div>
    </div>
  );
}

// The hero's one primary button, in the case studies' "Read Case Study"
// style. A real link to Featured Projects (the site's "work" destination);
// the click scrolls there smoothly, or instantly under reduced motion.
function ViewWorkCta() {
  const reduced = useReducedMotion();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!scrollToSection("featured-projects", !!reduced)) return;
    e.preventDefault();
    history.replaceState(null, "", "#featured-projects");
  };

  return (
    <a href="#featured-projects" data-view-work className={`${caseStudy.ctaPrimary} ${home.cta}`} onClick={onClick}>
      <span>See what I made</span>
      <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={caseStudy.ctaArrow} />
    </a>
  );
}

// The designer's sketch (Figma 1582:1729, layer "image 86": 354 x 531, dark
// lines on a transparent background), mirrored as in Figma so he faces the
// copy. Figma box: x 958, y 209, so 128px in from the right edge with its
// centre 474.5 / 900 = 52.72% down the hero. Dark mode turns the lines
// light with a filter (invert, then hue-rotate to keep their blue-grey
// tint) rather than a second file.
function HeroIllustration() {
  return (
    <Image
      src="/images/hero/hero-illustration.webp"
      alt="Illustration of Jeevitesh Gaur at his desk"
      width={354}
      height={531}
      priority
      sizes="(max-width: 1023px) 260px, 25vw"
      data-hero-photo
      className="absolute right-[128px] top-[calc(52.72%_-_265.5px)] h-[531px] w-[354px] -scale-x-100 select-none dark:hue-rotate-180 dark:invert"
    />
  );
}

// Every position below is taken directly from the Figma frame (1440x900),
// converted to percentages of the section's height so the whole canvas
// scales to fit any viewport - see Hero.module.css: section is `h-screen`
// instead of a fixed 900px, which is what makes it fit without scrolling.
// The fixed header above it lives in HomeHeader.tsx (outside ScaleStage).
//
//   Eyebrow  x=96  y=~240 (Frame 491)   -> top 240/900 = 26.67%
//   Roles    y=557, chips y=611 (in the copy column, under the headline)
//   Sketch   354x531 at (958, 209), mirrored -> right 128px, top 52.72% - 265.5px
//   CTA      centred on the page, y=724      -> top 724/900 = 80.44%
// Below 1440 the hero is a grid in normal flow (home-responsive.css).
export function Hero() {
  return (
    <section id="home-hero" data-hero-section className="relative h-screen overflow-visible bg-[#EFF0F1] dark:bg-[#18191B]">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[-0.8px] left-0 z-10 h-[0.8px] w-full bg-[#C3C4C8]"
      />
      {/* Item 1: plus-grid background, reusing the loading screen's asset at
          20% opacity. Dark mode swaps to a real dark-mode export from
          Figma (not just a CSS filter) - it's a different tile, not the
          same lines recolored - and is already composited at the right
          subtlety, so it renders at full opacity, not 20%. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/plus-grid.png"
          alt=""
          className="absolute left-0 top-0 h-full w-[112.5%] object-cover opacity-20 dark:hidden"
        />
        <img
          src="/images/plus-grid-dark.png"
          alt=""
          className="absolute left-0 top-0 hidden h-full w-[112.5%] object-cover dark:block"
        />
      </div>

      {/* Item 2: this whole block scales up from 92% and fades in together,
          the instant IntroLoader's exit panel finishes (see Hero.module.css). */}
      <div data-hero-content className={`absolute inset-0 mx-auto max-w-[1440px] ${styles.content}`}>
        <div data-hero-copy className="absolute left-[93px] top-[26.67%] flex flex-col gap-[16px]">
          <Eyebrow />
          <Headline />
          <HeroMeta />
        </div>

        <HeroIllustration />

        <div data-hero-cta-row className="absolute left-1/2 top-[80.44%] flex -translate-x-1/2 items-center">
          <ViewWorkCta />
        </div>
      </div>
    </section>
  );
}