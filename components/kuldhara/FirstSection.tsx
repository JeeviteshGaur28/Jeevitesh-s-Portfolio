"use client";

// The real "1st section" node (1771:2420) in Figma: the heading+divider
// block is a static composition at the very top of the page (0,0 to
// 1440x467, ending exactly where the Hero image begins) - Figma only
// shows this resting/scroll-0 position, so it scrolls away with the page
// like everything else. Every element below is absolutely positioned
// using its real left/top within this one section.
//
// The back button and the "Available for work" bar are not part of this
// composition: they are the shared fixed chrome (components/CaseStudyChrome),
// rendered by the page.
export function FirstSection() {
  return (
    <>
      <div className="relative mx-auto h-[467px] max-w-[1440px]">
      <div className="absolute" style={{ left: 276, top: 171, width: 791 }}>
        <div className="flex flex-col gap-[15px]">
          <div className="w-[730px]">
            <p
              className="font-fraunces text-[64px] font-black leading-[105px] text-black"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              The Village{" "}
              <span className="font-black text-black">of </span>
              <span
                className="bg-clip-text italic text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(163deg, rgb(255,245,230) 3.3%, rgb(255,169,70) 45.1%, rgb(180,120,0) 96.6%)",
                }}
              >
                Kuldhara
              </span>
            </p>
            <p
              className="font-fraunces text-[28px] font-light italic leading-[43px] text-black/55"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              A Multisensory VR Experience
            </p>
          </div>
          <p className="w-[791px] font-lato text-[20px] leading-[32px] text-[#3a2c21]">
            &quot;Five thousand people are said to have vanished overnight in 1825. The census numbers say
            otherwise. I built the version the records support - where your hands aren&apos;t holding a
            controller, they are the controller, pulling rope, feeling the story instead of just reading
            it.&quot;
          </p>
        </div>
      </div>

      <img
        alt=""
        aria-hidden
        src="/images/heading-divider.svg"
        className="absolute"
        style={{ left: 248, top: 308, width: 1103.7, height: 10 }}
      />

      <p
        className="absolute w-[115px] whitespace-nowrap font-fraunces text-[24px] font-light italic text-black/55"
        style={{ left: 1202, top: 274 }}
      >
        Case Study
      </p>
      </div>
    </>
  );
}
