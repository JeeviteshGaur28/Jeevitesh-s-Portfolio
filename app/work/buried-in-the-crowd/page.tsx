import type { Metadata } from "next";
import { ScaleStage } from "@/components/ScaleStage";
import { BuriedInTheCrowd } from "@/components/buried-in-the-crowd/BuriedInTheCrowd";
import { CaseStudyNav, FixedBack } from "@/components/CaseStudyChrome";
import canvasStyles from "@/components/buried-in-the-crowd/CanvasFix.module.css";

export const metadata: Metadata = {
  title: "Buried in the Crowd — Case Study",
  description: "A systems-thinking investigation into stampede disasters in India.",
};

export default function BuriedInTheCrowdPage() {
  return (
    <>
      {/* shared chrome (fixed, outside ScaleStage): bar after 100px, back always */}
      <FixedBack pageBg="#E9E4D7" />
      <CaseStudyNav />
      <div className={canvasStyles.canvas}>
        <ScaleStage>
          <BuriedInTheCrowd />
        </ScaleStage>
      </div>
    </>
  );
}
