"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { CONTACT_EMAIL } from "@/lib/contact";
import { caveatBold } from "../shipturtle/fonts";
// Onest is the nav's face in Figma (Hero Section 1582:1729, "Nav Bar");
// loaded once in the Hungrish fonts file, imported here, not copied.
import { onest } from "../hungrish/fonts";
import { GlassFilter } from "./GlassFilter";
import { ThemeToggle } from "./ThemeToggle";
import { scrollToSection } from "./scrollToSection";
import styles from "./HomeHeader.module.css";

// The landing page's header (Figma "Header", 1582:1731): "Portfolio" on the
// left, the glass nav pill in the middle (avatar, Home / Work / About), and
// email, LinkedIn, Behance and the theme switch on the right. It stays at
// the top of the screen the whole way down the page. Below 900px the nav pill
// moves to the bottom of the screen, within thumb reach, and the rest stays
// on top. Rendered outside ScaleStage (page.tsx): it is position: fixed.

const BEHANCE = "https://www.behance.net/JeeviteshGaur_Design";
const LINKEDIN = "https://www.linkedin.com/in/jeevitesh-gaur-452b84331";

type LinkId = "home" | "work" | "about";
const LINKS: readonly { id: LinkId; label: string; href: string; target: string | null }[] = [
  { id: "home", label: "Home", href: "/", target: null },
  { id: "work", label: "Work", href: "#featured-projects", target: "featured-projects" },
  { id: "about", label: "About", href: "#about", target: "about" },
];

// This page is Home, so Home is the lit item; hovering or focusing another
// item moves the same dark pill onto it, and it slides back on leave.
const CURRENT: LinkId = "home";

// Glyphs from the old bottom nav (54px frame), cropped to their 24px box
// (the same shapes as the Figma nav buttons: 18px LinkedIn, 21px Behance).
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="15 15 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.1719 23.6659H28.2573V25.7009C28.8458 24.5305 30.355 23.4789 32.6221 23.4789C36.9682 23.4789 38 25.8087 38 30.0833V38H33.6V31.0568C33.6 28.6225 33.0115 27.2497 31.5133 27.2497C29.4354 27.2497 28.5719 28.7292 28.5719 31.0557V38H24.1719V23.6659ZM16.627 37.813H21.027V23.4789H16.627V37.813ZM21.6573 18.805C21.6575 19.1738 21.5843 19.539 21.4421 19.8792C21.2999 20.2195 21.0915 20.5282 20.829 20.7872C20.5657 21.0491 20.2534 21.2566 19.9099 21.3978C19.5664 21.539 19.1984 21.6111 18.827 21.61C18.0786 21.6083 17.3606 21.3133 16.8272 20.7883C16.5657 20.5283 16.3581 20.2193 16.2161 19.879C16.0742 19.5387 16.0008 19.1737 16 18.805C16 18.0603 16.297 17.3475 16.8283 16.8217C17.3604 16.2947 18.0792 15.9993 18.8281 16C19.5783 16 20.2977 16.2959 20.829 16.8217C21.3603 17.3475 21.6573 18.0603 21.6573 18.805Z"
      />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg width="21" height="21" viewBox="15 15 24 24" fill="currentColor" aria-hidden="true">
      <path d="M30.364 20.0584H35.8537V21.6013H30.364V20.0584ZM24.8633 26.1632C26.0768 25.4905 26.7124 24.4672 26.7124 22.886C26.7124 19.7587 24.7037 19 22.384 19H16V34.6972H22.5629C25.0229 34.6972 27.3316 33.3264 27.3316 30.1385C27.3316 28.1684 26.5281 26.7115 24.8633 26.1632ZM18.9774 21.6778H21.7704C22.8463 21.6778 23.8121 22.0253 23.8121 23.4726C23.8121 24.8051 23.0609 25.3407 21.996 25.3407H18.9774V21.6778ZM22.1556 32.0321H18.9746V27.7093H22.2189C23.5287 27.7093 24.357 28.3437 24.357 29.9504C24.357 31.5316 23.3691 32.0321 22.1556 32.0321ZM38 29.1789C38 25.8157 36.3022 23.0136 33.2313 23.0136C30.2457 23.0136 28.2149 25.6181 28.2149 29.0323C28.2149 32.5708 30.1383 35 33.2313 35C35.573 35 37.0892 33.779 37.8184 31.1745H35.4437C35.185 32.1468 34.1338 32.6569 33.3166 32.6569C31.7371 32.6569 30.9116 31.5858 30.9116 29.7655H37.9807C37.989 29.5774 38 29.3798 38 29.1789ZM30.9116 27.7954C30.9969 26.3003 31.8582 25.3662 33.146 25.3662C34.4998 25.3662 35.1767 26.2875 35.2951 27.7954H30.9116Z" />
    </svg>
  );
}

// Only Chromium bends the blurred backdrop through the SVG filter reliably
// (see GlassFilter.tsx); elsewhere the glass keeps its 3px blur, tint and rim.
function useLiquidGlass() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const ua = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData;
    setOn(!!ua?.brands?.some((b) => b.brand === "Chromium"));
  }, []);
  return on;
}

export function HomeHeader() {
  const reduced = useReducedMotion();
  const liquid = useLiquidGlass();
  const [hot, setHot] = useState<LinkId | null>(null);
  const lit = hot ?? CURRENT;

  // Plain clicks scroll here (smoothly, or at once under reduced motion);
  // a modified click (new tab, etc.) is left to the browser.
  const go = (e: MouseEvent<HTMLAnchorElement>, target: string | null) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const behavior = reduced ? "auto" : "smooth";
    if (!target) {
      window.scrollTo({ top: 0, behavior });
      history.replaceState(null, "", window.location.pathname);
      return;
    }
    if (scrollToSection(target, !!reduced)) history.replaceState(null, "", `#${target}`);
  };

  const email = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "#home-footer";

  return (
    <header className={`${styles.header} ${onest.variable}`} data-home-header data-liquid={liquid || undefined}>
      <a href="/" className={`${styles.brand} ${caveatBold.className}`} onClick={(e) => go(e, null)}>
        Portfolio
      </a>

      <nav aria-label="Main" className={`${styles.nav} ${styles.glass}`} onPointerLeave={() => setHot(null)}>
        <img src="/images/hero/nav-avatar.webp" alt="Jeevitesh Gaur" width={40} height={40} className={styles.avatar} />
        <span className={styles.divider} aria-hidden="true" />
        <LayoutGroup id="home-nav">
          <ul className={styles.list}>
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={styles.link}
                  data-lit={lit === link.id || undefined}
                  aria-current={link.id === CURRENT ? "page" : undefined}
                  onPointerEnter={() => setHot(link.id)}
                  onFocus={() => setHot(link.id)}
                  onBlur={() => setHot(null)}
                  onClick={(e) => go(e, link.target)}
                >
                  {lit === link.id && (
                    <motion.span
                      layoutId="home-nav-pill"
                      className={styles.pill}
                      // A px radius (clamped to a full round end) so the
                      // layout animation keeps the ends round while the
                      // pill stretches from one item to the next.
                      style={{ borderRadius: 999 }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 42, mass: 0.8 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.linkText}>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </LayoutGroup>
      </nav>

      <div className={styles.actions}>
        <a
          href={email}
          className={`${styles.round} ${styles.glass}`}
          aria-label="Email Jeevitesh"
          onClick={CONTACT_EMAIL ? undefined : (e) => go(e, "home-footer")}
        >
          <img src="/images/hero/icon-mail.svg" alt="" width={24} height={24} className={styles.mailIcon} />
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={`${styles.round} ${styles.glass}`} aria-label="LinkedIn (opens in a new tab)">
          <LinkedInIcon />
        </a>
        <a href={BEHANCE} target="_blank" rel="noopener noreferrer" className={`${styles.round} ${styles.glass}`} aria-label="Behance (opens in a new tab)">
          <BehanceIcon />
        </a>
        <span className={styles.toggleSlot}>
          <ThemeToggle />
        </span>
      </div>

      {liquid && <GlassFilter />}
    </header>
  );
}
