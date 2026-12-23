import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TestimonialsAboutFooter } from "@/components/home/TestimonialsAboutFooter";
import { HomeBackToTop } from "@/components/home/HomeChrome";
import { HomeHeader } from "@/components/home/HomeHeader";
import { ScaleStage } from "@/components/ScaleStage";
import { IntroLoader } from "@/components/IntroLoader";
// Home-only responsive layer (<1440px). Imported here, not in layout.tsx,
// so the case study routes don't ship it.
import "./home-responsive.css";

export default function Home() {
  return (
    <>
      <IntroLoader />
      {/* The fixed header (navigation, links, theme) and back-to-top are
          deliberately OUTSIDE ScaleStage: a transformed ancestor becomes the
          containing block for its `position: fixed` descendants, which would
          break them. They keep their real size on wide screens. */}
      <HomeHeader />
      <ScaleStage>
        <main data-home-main className="mx-auto w-[1440px]">
          <Hero />
          <FeaturedProjects />
          <TestimonialsAboutFooter />
        </main>
      </ScaleStage>
      <HomeBackToTop />
    </>
  );
}
