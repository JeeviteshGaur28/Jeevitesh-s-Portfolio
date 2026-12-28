const titleStyle = { fontVariationSettings: '"SOFT" 0, "WONK" 1' } as const;

// Figma "/Limitations-Scale-Challenges" (1391:1720): x 159, y 8814 (131px
// under the divider), rows at 0 / 228 / 462, 680 tall; the disclaimer bar
// follows 144px later. Label column 392 wide, text at +480.
export function LimitationsScaleChallenges() {
  return (
    <section id="limitations" data-kd-section data-kd-limits className="relative mx-auto max-w-[1440px] pb-[144px] pl-[159px] pt-[131px]">
      <div className="flex flex-col">
        <div data-kd-limits-row className="flex h-[228px] gap-[88px]">
          <h2
            data-kd-title
            data-kd-limits-label
            className="w-[392px] shrink-0 text-right font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
            style={titleStyle}
          >
            Limitations
          </h2>
          <div data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
            <p>This is a proof of concept, not a finished experience.</p>
            <p>
              Right now, the player doesn&apos;t know why an empty well matters. The experience ends at
              discovery. Nothing follows. The rope works, but without the story around it, it feels
              mechanical rather than heavy.
            </p>
          </div>
        </div>

        <div data-kd-limits-row className="flex h-[234px] gap-[88px]">
          <h3
            data-kd-title
            data-kd-limits-label
            className="w-[392px] shrink-0 text-right font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
            style={titleStyle}
          >
            Scale Acknowledgement
          </h3>
          <p data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
            This is one interaction from a longer experience: a test of whether physical labor can make
            historical collapse felt, not just understood. Can pulling a rope change how you understand a
            village disappearing?
          </p>
        </div>

        <div data-kd-limits-row className="flex h-[218px] gap-[88px]">
          <div data-kd-limits-label className="flex w-[392px] shrink-0 flex-col items-end gap-[14px] text-right">
            <p data-kd-label className="font-lato text-[20px] uppercase text-black">Technical</p>
            <h3 data-kd-title className="font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]" style={titleStyle}>
              Challenges
            </h3>
          </div>
          <div data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
            <p>
              Limited visual reference for 18th-century Rajasthani architecture, so most assets needed
              cross-checking across multiple sources.
            </p>
            <p>
              The rope kept breaking on export: curve modifiers, armatures and shape keys all failed in
              Blender. Solved by generating it procedurally in Unity instead.
            </p>
            <p>
              Matching the rotary encoder&apos;s pulse count to real rope distance took several rounds of
              calibration, so the pull in your hands matches the pull in VR.
            </p>
            <p>
              Managing Blender files, Unity scenes, and Arduino sketches without version control meant
              keeping everything consistent by hand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
