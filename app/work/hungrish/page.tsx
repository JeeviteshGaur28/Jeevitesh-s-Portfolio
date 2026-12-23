import type { Metadata } from "next";
import { HeroIntro } from "@/components/hungrish/HeroIntro";
import { HeroCtas } from "@/components/hungrish/HeroCtas";
import { Snapshot } from "@/components/hungrish/Snapshot";
import { ScreensShowcase } from "@/components/hungrish/ScreensShowcase";
import { SmoothScroll } from "@/components/hungrish/SmoothScroll";
import { CaseStudyNav, type CaseStudyNavTheme } from "@/components/kuldhara/CaseStudyNav";
import { ProblemSolution } from "@/components/hungrish/ProblemSolution";
import { ResearchApproach } from "@/components/hungrish/ResearchApproach";
import { Survey } from "@/components/hungrish/Survey";
import { Quotes } from "@/components/hungrish/Quotes";
import { Personas } from "@/components/hungrish/Personas";
import { Insights } from "@/components/hungrish/Insights";
import { SupportingWork } from "@/components/hungrish/SupportingWork";
import { HowMightWe } from "@/components/hungrish/HowMightWe";
import { ThePauseMoved } from "@/components/hungrish/ThePauseMoved";
import { FeatureOverview } from "@/components/hungrish/FeatureOverview";
import { Decisions } from "@/components/hungrish/Decisions";
import { Boundaries } from "@/components/hungrish/Boundaries";
import { DesignSystem } from "@/components/hungrish/DesignSystem";
import { NextTest } from "@/components/hungrish/NextTest";
import { CarryForward } from "@/components/hungrish/CarryForward";
import { Thanks } from "@/components/hungrish/Thanks";
import { Footer } from "@/components/hungrish/Footer";
import { BackToTop } from "@/components/hungrish/BackToTop";
import { SectionNav } from "@/components/hungrish/SectionNav";
import { bricolageExtraBold, bricolageLight, onest } from "@/components/hungrish/fonts";
import tokens from "@/components/hungrish/tokens.module.css";

const TITLE = "Hungrish — Case Study";
const DESCRIPTION = "A card inside delivery apps, after 10 PM, that asks “Hungry, or something else?”";

// Link preview: the settled hero, 1200x630 (an explicit `images` entry keeps
// og:image:alt, which the opengraph-image convention file drops).
const OG_IMAGE = {
  url: "/images/hungrish/og-image.png",
  width: 1200,
  height: 630,
  alt: "Hungrish case study: “Hungry, or just 1 AM?” above two hands holding a phone showing the Hungrish splash screen.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jeevitesh-s-portfolio.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work/hungrish" },
  openGraph: {
    type: "article",
    url: "/work/hungrish",
    siteName: "Jeevitesh Gaur — Portfolio",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

// The "Available for work" bar from Kuldhara (components/kuldhara/
// CaseStudyNav.tsx), dressed in the colours and font of the hero's old
// section pill (white 87% fill, white 53% hairline, ink text, the dark pill
// for the call to action, Onest). The dot stays blue and blinking.
const NAV_THEME: CaseStudyNavTheme = {
  background: "var(--hg-pill)",
  frost: "transparent",
  edge: "var(--hg-pill-edge)",
  text: "var(--hg-hero-nav)",
  chip: "var(--hg-btn)",
  chipText: "var(--hg-btn-ink)",
  font: "var(--font-onest), system-ui, sans-serif",
};

// Fluid like ShipTurtle (no ScaleStage). Sections follow the Figma frame
// 2982:2760 top to bottom (see components/hungrish/CLAUDE.md).
export default function HungrishCaseStudy() {
  return (
    <div className={`${onest.variable} ${bricolageExtraBold.variable} ${bricolageLight.variable} ${tokens.page}`}>
      <CaseStudyNav theme={NAV_THEME} revealAfter="hg-hero-end" respectReducedMotion />
      <HeroIntro />
      <HeroCtas />
      <main id="content">
        <Snapshot />
        <ProblemSolution />
        <ResearchApproach />
        <Survey />
        <Quotes />
        <Personas />
        <Insights />
        <SupportingWork />
        <HowMightWe />
        <ThePauseMoved />
        <FeatureOverview />
        <Decisions />
        <ScreensShowcase />
        <Boundaries />
        <DesignSystem />
        <NextTest />
        <CarryForward />
        <Thanks />
      </main>
      <Footer />
      <BackToTop />
      <SectionNav />
      <SmoothScroll />
    </div>
  );
}
