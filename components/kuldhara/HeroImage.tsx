import { HeroPhoto } from "./HeroPhoto";

// Figma "Hero Image" (1391:1780): 1440x719 at y 468 with a soft drop
// shadow under it (0 8 4, 25% black); the glass card sits 119px from the
// right edge and 299px down (1005, 767 in the frame).
// Below 1440 the photo keeps its 1440:719 shape and the card moves to the
// bottom right, then under the photo below 960 (data-kd-* rules in
// app/work/kuldhara/kuldhara-responsive.css).
const FACTS = [
  { label: "Role", value: "Interaction + Spatial Designer" },
  { label: "Duration", value: "5 Weeks" },
  { label: "Tools", value: "Unity · Arduino · Blender · Meta Quest 3" },
  { label: "Context", value: "VR Experience Design, 3D Game World Building" },
];

export function HeroImage() {
  return (
    <div id="kd-hero" data-kd-hero className="relative w-full">
      <div
        data-kd-hero-frame
        className="relative h-[719px] w-full overflow-hidden rounded-t-[36px] bg-[#EADFCB] shadow-[0_8px_4px_rgba(0,0,0,0.25)]"
      >
        <HeroPhoto />
      </div>

      <div
        data-kd-hero-card
        className="absolute right-[119px] top-[299px] w-[316px] rounded-[24px] border border-white/10 bg-white/5 p-[24px] backdrop-blur-md"
      >
        <div data-kd-hero-facts className="flex flex-col gap-[4px]">
          {FACTS.map((f, i) => (
            <div key={f.label} className={i ? "pt-[30px]" : undefined}>
              <p data-kd-hero-label className="font-mono text-[11px] uppercase leading-[14px] tracking-[1.35px] text-white/65">
                {f.label}
              </p>
              <p data-kd-hero-value className="max-w-[212px] pt-[4px] font-outfit text-[16px] leading-[18px] text-white/80">
                {f.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
