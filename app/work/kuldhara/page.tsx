import type { Metadata } from "next";
import { FirstSection } from "@/components/kuldhara/FirstSection";
import { CaseStudyNav, FixedBack } from "@/components/CaseStudyChrome";
import { HeroImage } from "@/components/kuldhara/HeroImage";
import { OverviewSection } from "@/components/kuldhara/OverviewSection";
import { StoryBehindIdea } from "@/components/kuldhara/StoryBehindIdea";
import { AboutResearch } from "@/components/kuldhara/AboutResearch";
import { ProcessSection } from "@/components/kuldhara/ProcessSection";
import { TechPipeline } from "@/components/kuldhara/TechPipeline";
import { MainAct } from "@/components/kuldhara/MainAct";
import { LimitationsScaleChallenges } from "@/components/kuldhara/LimitationsScaleChallenges";
import { Footer } from "@/components/kuldhara/Footer";
import { SectionDivider } from "@/components/kuldhara/Ornaments";
import { SectionNav } from "@/components/shipturtle/SectionNav";
import dial from "@/components/kuldhara/SectionNav.module.css";
// below-1440 layer (phones, tablets, laptops), keyed on data-kd-* hooks so
// the 1440 canvas classes stay untouched, like app/home-responsive.css
import "./kuldhara-responsive.css";

export const metadata: Metadata = {
  title: "The Village of Kuldhara | Case Study",
  description: "A multisensory VR experience for Meta Quest 3.",
};

// The dial on the left (shared with ShipTurtle, Kuldhara colours from
// SectionNav.module.css). Each id sits on a section wrapper; the dial jumps
// to that section's <h2>.
const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "story", label: "The story" },
  { id: "research", label: "Research" },
  { id: "process", label: "Process" },
  { id: "pipeline", label: "Tech pipeline" },
  { id: "main-act", label: "The main act" },
  { id: "limitations", label: "Limitations" },
];

// The Figma frame's own fill (1391:1127): cream plus two soft amber glows,
// one off the top right corner and a faint one at the left by the overview.
// Positions are from the 1440 frame, kept centred on wider screens.
const PAGE_BG = [
  "radial-gradient(600px 600px at calc(50% + 610px) 53px, rgba(217,119,6,0.29), rgba(217,119,6,0) 80%)",
  "radial-gradient(518px 1216px at calc(50% - 661px) 1654px, rgba(217,119,6,0.15), rgba(217,119,6,0) 34%)",
].join(", ");

// Vertical rhythm follows the Figma frame top to bottom: each divider's
// margin is the gap to the section above it (section y values in the
// component comments).
export default function KuldharaCaseStudy() {
  return (
    <>
      {/* shared chrome (fixed): bar after 100px of scroll, back always */}
      <CaseStudyNav />
      <FixedBack pageBg="#FFF9F0" />

      <main data-kd-main className="min-w-[1440px] bg-[#FFF9F0]" style={{ backgroundImage: PAGE_BG }}>
        <FirstSection />
        <HeroImage />

        {/* no divider between the hero and the overview in Figma */}
        <OverviewSection />

        <SectionDivider className="mt-[87px]" />
        <StoryBehindIdea />

        <SectionDivider className="mt-[57px]" />
        <AboutResearch />

        <SectionDivider className="mb-[59px] mt-[58px]" data-kd-divider-process="" />
        <ProcessSection />

        <SectionDivider className="mt-[56px]" />
        <TechPipeline />

        <SectionDivider className="mt-[94px]" />
        <MainAct />

        <SectionDivider className="mt-[130px]" />
        <LimitationsScaleChallenges />

        <Footer />
      </main>

      <SectionNav
        sections={SECTIONS}
        startAnchor="kd-hero"
        showAfter="overview"
        hideAt="kd-disclaimer"
        className={dial.kuldhara}
      />
    </>
  );
}
