import type { CSSProperties } from "react";
import { HoverPhoto } from "./HoverPhoto";

// Figma "Main Act Photo Gallery" (1391:1639) at 639, 7462 — 95px under the
// divider — with the text column (111, 7523) 61px lower. Each photo is the
// Figma node's own size, centre and angle (not its bounding box), relative
// to the gallery's top left. Then the tilted "Video- Aceent BG" card
// (1391:1653): 263 x 460, turned 2.99deg, centred at 794.5, 8313.5.
// Below 1440 the gallery scales as one picture (data-kd-fit / data-kd-board
// in app/work/kuldhara/kuldhara-responsive.css).
const PHOTOS: { src: string; alt: string; style: CSSProperties }[] = [
  { src: "/images/mainact/doc-1.webp", alt: "Player pulling the rope, VR headset on", style: { left: 68.35, top: -3.97, width: 196, height: 257, rotate: "2.43deg" } },
  { src: "/images/mainact/doc-2.webp", alt: "Close-up of the rope rig", style: { left: 312.53, top: 1.63, width: 186, height: 247, rotate: "-1.65deg" } },
  { src: "/images/mainact/doc-3.webp", alt: "Player interacting with the well rig", style: { left: 527.94, top: 1.96, width: 190, height: 254, rotate: "5.11deg" } },
  { src: "/images/mainact/doc-6.webp", alt: "Player pulling the rope, wide shot", style: { left: 65.46, top: 265.84, width: 210, height: 280, rotate: "-1.02deg" } },
  { src: "/images/mainact/doc-4.webp", alt: "Team gathered around a laptop", style: { left: 300.49, top: 277.13, width: 248, height: 257, rotate: "4.4deg" } },
  { src: "/images/mainact/doc-5.webp", alt: "Player reaching toward the rig", style: { left: 573.35, top: 276.75, width: 194, height: 259, rotate: "-2.12deg" } },
];

const BOARD = { "--kd-bw": "787px", "--kd-ar": "787 / 568.5" } as CSSProperties;

export function MainAct() {
  return (
    <section id="main-act" data-kd-section data-kd-mainact className="relative mx-auto max-w-[1440px] pt-[95px]">
      <div data-kd-mainact-row className="flex items-start gap-[87px] pl-[111px]">
        <div data-kd-mainact-text className="mt-[61px] flex w-[441px] shrink-0 flex-col items-end gap-[30px] text-right">
          <div data-kd-mainact-heading className="flex flex-col items-end gap-[6px]">
            <h2
              data-kd-title
              className="font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              The Main Act
            </h2>
            <p data-kd-label className="font-lato text-[20px] uppercase text-black">Inside The Well</p>
          </div>
          <p data-kd-body className="font-lato text-[18px] leading-[26px] text-[#3a2c21]">
            When you walk toward the well in VR, you&apos;re actually walking toward a physical well set up
            in the same spot. The space is mapped so you end up exactly where the real rig is. You can see
            the rope in front of you.
            <br />
            <br />
            To find out how much water is left, you have to pull a real rope running through a
            pulley system. Each turn of the pulley is tracked by a rotary encoder, so your pull moves the
            bucket in VR in real time.
            <br />
            <br />
            That physical act of pulling becomes the turning point: the moment Munshi realizes the well is
            dry, and the village can&apos;t survive.
          </p>
        </div>

        <figure data-kd-gallery className="shrink-0">
          <div data-kd-fit style={BOARD}>
            <div data-kd-board className="relative h-[568.5px] w-[787px]">
              <div
                className="absolute rounded-[13px] bg-[#b98b4e] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
                style={{ left: 42.1, top: 18.9, width: 700.7, height: 530.72, transform: "rotate(-3.11deg) skewX(-1.62deg)" }}
                aria-hidden
              />
              {/* Figma's "PLAYERS EXPERIENCING THE BUILT" caption sits outside
                  this card's clip there, so it isn't shown here either */}
              <div
                className="absolute rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
                style={{ left: 0, top: 27, width: 787, height: 507 }}
                aria-hidden
              />
              <div
                className="absolute rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[4px_6px_4px_0px_rgba(0,0,0,0.25)]"
                style={{ left: 41.35, top: 27.78, width: 729.8, height: 459.86, transform: "rotate(-0.21deg)" }}
                aria-hidden
              />
              {/* stacked upright like Figma: 13 letters in 274px */}
              <p
                data-kd-board-label
                className="absolute z-[10] w-[17px] font-gochi text-[20px] leading-[17px] tracking-[1px] text-[#fff9f0]"
                style={{ left: 14.07, top: 74.05, writingMode: "vertical-rl", textOrientation: "upright" }}
              >
                DOCUMENTATION
              </p>

              {PHOTOS.map((p) => (
                <HoverPhoto key={p.src} className="absolute overflow-hidden rounded-[20px] border-[6px] border-white" style={p.style}>
                  <img alt={p.alt} className="h-full w-full object-cover" src={p.src} loading="lazy" decoding="async" />
                </HoverPhoto>
              ))}
            </div>
          </div>
          <figcaption data-kd-caption className="hidden">
            Documentation
          </figcaption>
        </figure>
      </div>

      <div data-kd-mainact-card-wrap className="relative mt-[53px] h-[460px]" aria-hidden>
        <div
          data-kd-mainact-card
          className="absolute rounded-[13px] bg-[#b98b4e] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
          style={{ left: 662.59, top: 0, width: 263.42, height: 459.84, transform: "rotate(-2.99deg)" }}
        />
      </div>
    </section>
  );
}
