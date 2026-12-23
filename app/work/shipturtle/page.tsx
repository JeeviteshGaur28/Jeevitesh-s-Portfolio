import type { Metadata } from "next";
import { Hero } from "@/components/shipturtle/Hero";
import { ProjectSnapshot } from "@/components/shipturtle/ProjectSnapshot";
import { AboutSection } from "@/components/shipturtle/AboutSection";
import { NutshellSection } from "@/components/shipturtle/NutshellSection";
import { PlaneFlight } from "@/components/shipturtle/PlaneFlight";
import { FlowSection } from "@/components/shipturtle/FlowSection";
import { AuditSection } from "@/components/shipturtle/AuditSection";
import { ProblemsSection } from "@/components/shipturtle/ProblemsSection";
import { ProcessSection } from "@/components/shipturtle/ProcessSection";
import { SolutionsSection } from "@/components/shipturtle/SolutionsSection";
import { DesignSystemSection } from "@/components/shipturtle/DesignSystemSection";
import { PerformSection } from "@/components/shipturtle/PerformSection";
import { CarryForwardSection, ThankYouFooter } from "@/components/shipturtle/ClosingSections";
import { SectionNav } from "@/components/shipturtle/SectionNav";
import { BackToTop } from "@/components/shipturtle/BackToTop";
import { CaseStudyNav, FixedBack } from "@/components/CaseStudyChrome";
import { instrumentSerif } from "@/components/shipturtle/fonts";
import styles from "@/components/shipturtle/Hero.module.css";

const TITLE = "ShipTurtle Vendor Onboarding — Case Study";
const DESCRIPTION =
  "A redesign of how ShipTurtle marketplace owners add, invite and set up sellers, so a created account is never mistaken for one that's ready to sell.";

// Link previews: a 1200 x 630 image (hero laptop on the page grey, title in
// Instrument Serif). Declared here rather than as an opengraph-image file so
// og:image:alt is emitted too. The favicon is app/icon.svg.
const OG_IMAGE = {
  url: "/images/shipturtle/og-image.png",
  width: 1200,
  height: 630,
  alt: "The redesigned ShipTurtle admin dashboard on a laptop under the title “Created isn’t the same as ready”",
};
export const metadata: Metadata = {
  metadataBase: new URL("https://jeevitesh-s-portfolio.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work/shipturtle" },
  openGraph: {
    type: "article",
    url: "/work/shipturtle",
    siteName: "Jeevitesh Gaur — Portfolio",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// Unlike the other case studies this page is fluid (no ScaleStage):
// clamp() type and spacing, grids that collapse on small screens.
export default function ShipTurtleCaseStudy() {
  return (
    <div className={`${instrumentSerif.variable} ${styles.page}`}>
      {/* shared chrome: the bar shows once the hero has scrolled away */}
      <CaseStudyNav revealAfter="st-hero" />
      <div className={styles.heroBand}>
        <Hero />
        <ProjectSnapshot />
      </div>
      <main id="content">
        <AboutSection />
        <NutshellSection />
        <PlaneFlight />
        <FlowSection />
        <AuditSection />
        <ProblemsSection />
        <ProcessSection />
        <SolutionsSection />
        <DesignSystemSection />
        <PerformSection />
        <CarryForwardSection />
      </main>
      <ThankYouFooter />
      {/* takes over from the hero's back button when it reaches the top */}
      <FixedBack pageBg="#ECECEC" dock />
      <BackToTop />
      {/* fixed section index: dial on wide screens, pill + sheet elsewhere */}
      <SectionNav />
    </div>
  );
}
