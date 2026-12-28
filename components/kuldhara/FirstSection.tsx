// The real "1st section" node (1771:2420) in Figma: the heading+divider
// block is a static composition at the very top of the page (0,0 to
// 1440x468, ending exactly where the Hero image begins at y 468) - Figma only
// shows this resting/scroll-0 position, so it scrolls away with the page
// like everything else. Every element below is absolutely positioned
// using its real left/top within this one section.
//
// Below 1440 the pieces leave their absolute spots and become a grid
// (title, subtitle + "Case Study", divider, quote): see the data-kd-intro*
// rules in app/work/kuldhara/kuldhara-responsive.css.
//
// The back button and the "Available for work" bar are not part of this
// composition: they are the shared fixed chrome (components/CaseStudyChrome),
// rendered by the page.
export function FirstSection() {
  return (
    <div data-kd-intro className="relative mx-auto h-[468px] max-w-[1440px]">
      {/* Figma "Main Heading" sits at y 171, but its title frame starts 15px
          above that (Frame 41 at y -15), so the block starts at 156 */}
      <div data-kd-intro-block className="absolute" style={{ left: 276, top: 156, width: 791 }}>
        <div data-kd-intro-stack className="flex flex-col gap-[15px]">
          <div data-kd-intro-titles className="w-[730px]">
            <h1
              data-kd-intro-title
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
            </h1>
            <p
              data-kd-intro-sub
              className="font-fraunces text-[28px] font-light italic leading-[43px] text-black/55"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              A Multisensory VR Experience
            </p>
          </div>
          <p data-kd-intro-quote className="w-[791px] font-lato text-[20px] leading-[32px] text-[#3a2c21]">
            &quot;Five thousand people are said to have vanished overnight in 1825. The census numbers say
            otherwise. I built the version the records support, one where your hands aren&apos;t holding a
            controller. They are the controller, pulling rope, feeling the story instead of just reading
            it.&quot;
          </p>
        </div>
      </div>

      <img
        alt=""
        aria-hidden
        data-kd-intro-rule
        src="/images/heading-divider.svg"
        className="absolute"
        style={{ left: 248, top: 308, width: 1103.7, height: 10 }}
      />
      {/* the same divider drawn in CSS for narrower screens, where the SVG
          would squash its end dots */}
      <span data-kd-intro-rule-fluid className="hidden" aria-hidden />

      <p
        data-kd-intro-tag
        className="absolute w-[115px] whitespace-nowrap font-fraunces text-[24px] font-light italic text-black/55"
        style={{ left: 1202, top: 274 }}
      >
        Case Study
      </p>
    </div>
  );
}
