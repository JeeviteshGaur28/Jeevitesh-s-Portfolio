import type { CSSProperties } from "react";

// Figma "Frame 419" (1391:1541): x 283, y 6629 (69px under the divider);
// label column 269 wide, diagram at +353.
//
// Below 1440 the 579 x 634 diagram scales as one picture (data-kd-fit);
// below 600, where its 14-20px labels would shrink under 13px, the same
// nodes reflow into a top-to-bottom list with arrows (data-kd-pl-* rules
// in app/work/kuldhara/kuldhara-responsive.css). The DOM order is the
// pipeline's order, so that list reads right.
const BOARD = { "--kd-bw": "579px", "--kd-ar": "579 / 634" } as CSSProperties;

export function TechPipeline() {
  return (
    <section id="pipeline" data-kd-section data-kd-pipeline className="mx-auto flex max-w-[1440px] gap-[84px] pl-[283px] pt-[69px]">
      <div data-kd-pipeline-label className="flex w-[269px] shrink-0 flex-col items-end gap-[14px] text-right">
        <p data-kd-label className="font-lato text-[20px] uppercase text-black">Technical</p>
        <h2
          data-kd-title
          className="font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        >
          Pipeline
        </h2>
      </div>

      <div data-kd-fit data-kd-pl-fit className="shrink-0" style={BOARD}>
        <div data-kd-board data-kd-pl-board className="relative h-[634px] w-[579px]">
          <svg data-kd-pl-lines className="absolute inset-0 h-full w-full" viewBox="0 0 579 634" fill="none" aria-hidden>
            <defs>
              <marker id="pipeline-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#B98B4E" />
              </marker>
            </defs>
            {/* Player Trigger -> Sensor/Rotary Encoder (Figma connector 1391:1575) */}
            <path d="M190 74 C 196 42, 236 27, 288 27" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Sensor/Rotary Encoder -> Arduino board */}
            <path d="M418 35 C 450 15, 468 45, 470 74" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Arduino board -> Arduino logo */}
            <path d="M465 178 C 460 195, 440 200, 418 215" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Arduino logo -> Unity */}
            <path d="M368 262 C 340 285, 305 300, 275 315" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Blender -> Unity */}
            <path d="M100 253 C 120 285, 150 305, 175 320" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Unity -> Meta */}
            <path d="M268 384 L 268 462" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
            {/* Meta -> Player Sees Results */}
            <path d="M268 505 L 268 586" stroke="#B98B4E" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" />
          </svg>

          <p data-kd-pl-node="trigger" className="absolute left-[102px] top-[78px] w-[172px] text-right font-lato text-[20px] uppercase leading-[24px] text-black">
            Player Trigger
          </p>

          <div data-kd-pl-node="sensor" className="absolute left-[296px] top-0 w-[116px] text-center font-lato uppercase text-black">
            <p className="text-[20px] leading-[20px]">Sensor</p>
            <p className="text-[14px] normal-case leading-[18px] text-black/80">rotatory encoder</p>
          </div>

          <span data-kd-pl-node="board" className="absolute" style={{ left: 434, top: 78, width: 145, height: 97 }}>
            <img
              alt="Arduino board"
              src="/images/pipeline/arduino-board.webp"
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-[6px] object-cover"
            />
          </span>
          <span data-kd-pl-node="arduino" className="absolute" style={{ left: 335, top: 207, width: 77, height: 52 }}>
            <img alt="Arduino logo" src="/images/pipeline/arduino-logo.svg" className="h-full w-full object-contain" />
          </span>
          <span data-kd-pl-node="blender" className="absolute" style={{ left: 0, top: 204, width: 185, height: 46 }}>
            <img alt="Blender logo" src="/images/pipeline/blender-logo.svg" className="h-full w-full object-contain" />
          </span>
          <span data-kd-pl-node="unity" className="absolute" style={{ left: 178, top: 317, width: 180, height: 63 }}>
            <img alt="Unity logo" src="/images/pipeline/unity-logo.svg" className="h-full w-full object-contain" />
          </span>
          <span data-kd-pl-node="meta" className="absolute" style={{ left: 185, top: 467, width: 166, height: 34 }}>
            <img alt="Meta logo" src="/images/pipeline/meta-logo.svg" className="h-full w-full object-contain" />
          </span>
          <p data-kd-pl-node="results" className="absolute left-[164px] top-[592px] w-[208px] text-center font-lato text-[20px] uppercase leading-[24px] text-black">
            Player Sees Results
          </p>
        </div>
      </div>
    </section>
  );
}
