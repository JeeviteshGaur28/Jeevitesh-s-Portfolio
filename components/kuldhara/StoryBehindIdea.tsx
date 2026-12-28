import type { CSSProperties } from "react";
import { HoverPhoto } from "./HoverPhoto";

// Figma "Story Behind the Idea Section" (1391:1742): y 1956, 96px under the
// divider. The text block is centred on the 374.6px gallery (it sits 71.8px
// down in Figma).
//
// The five loose photos (Figma "Story Behind- Images") sit inside the
// gallery box at their Figma spots: the frame's x minus the gallery's
// (536 = 437 text + 99 gap from the section's content edge), so the whole
// collage can scale as one picture below 1440 (data-kd-fit / data-kd-board
// in app/work/kuldhara/kuldhara-responsive.css).
const PHOTOS: { src: string; alt: string; style: CSSProperties; img?: string }[] = [
  {
    src: "/images/story/street.webp",
    alt: "Community members in Jaisalmer",
    style: { left: 72, top: 183, width: 240, height: 123 },
    img: "absolute left-[0.13%] top-[-51.13%] h-[272.43%] w-full max-w-none",
  },
  { src: "/images/story/friends.webp", alt: "Two friends by the ruins", style: { left: 343, top: 163, width: 183, height: 155 } },
  {
    src: "/images/story/desert.webp",
    alt: "Desert landscape near Jaisalmer",
    style: { left: 288, top: -18, width: 207, height: 155 },
    img: "absolute left-[-46.81%] top-0 h-full w-[143.33%] max-w-none",
  },
  { src: "/images/story/team.webp", alt: "Team discussion by a motorbike", style: { left: 559, top: -18, width: 174, height: 185 } },
  { src: "/images/story/portrait.webp", alt: "Field visit portrait", style: { left: 72, top: -18, width: 171, height: 182 } },
];

const BOARD = { "--kd-bw": "787px", "--kd-ar": "787 / 374.6" } as CSSProperties;

export function StoryBehindIdea() {
  return (
    <section id="story" data-kd-section data-kd-story className="relative mx-auto max-w-[1440px] pl-[103px] pr-[14px] pt-[96px]">
      <div data-kd-story-row className="flex items-center gap-[99px]">
        <div data-kd-story-text className="w-[437px] shrink-0 text-right">
          <h2
            data-kd-title
            className="font-fraunces text-[40px] leading-[42px]"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            <span className="font-semibold italic text-[#5c4632]">Story</span>{" "}
            <span className="italic text-[#5c4632]/60">behind the idea ?</span>
          </h2>
          <div className="mt-[30px] flex flex-col gap-0 text-[18px] leading-[26px] text-[#3a2c21]">
            <p data-kd-body className="font-lato italic">&quot;That&apos;s what tourism says. Go and see for yourself.&quot;</p>
            <p data-kd-body className="mt-[3px] font-lato">
              I heard about Kuldhara from Manganiyar musicians during a community immersion in Jaisalmer,
              not as a ghost story, but as a complaint. The haunted village is what tourism sells. The
              villages around it are lived in, ordinary, and left out of that story entirely.
            </p>
          </div>
        </div>

        <figure data-kd-gallery className="shrink-0">
          <div data-kd-fit style={BOARD}>
            <div data-kd-board className="relative h-[374.6px] w-[787px]">
              <div
                className="absolute rounded-[13px] bg-[#b98b4e] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
                style={{ left: 41.93, top: 13.18, width: 700.18, height: 348.23, transform: "rotate(-2.18deg) skewX(-0.06deg)" }}
              />
              <div
                className="absolute overflow-hidden rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
                style={{ left: 0, top: 18.71, width: 787, height: 337.27 }}
              >
                <p
                  data-kd-board-label
                  className="absolute z-[10] text-center font-gochi text-[20px] text-[#fff9f0]"
                  style={{ left: 378, top: 308.29, width: 390.79, transform: "rotate(-0.19deg)" }}
                >
                  MANGANIYAR COMMUNITY, KANOI,JAISALMER
                </p>
              </div>
              <div className="absolute" style={{ left: 13.89, top: 32.79, width: 760.22, height: 300.84 }}>
                {/* Figma stacks the letters upright, one per line (J A I S A L M E R),
                    9 letters in 167px */}
                <p
                  data-kd-board-label
                  className="absolute z-[10] w-[17px] font-gochi text-[20px] leading-[17px] tracking-[-1.4px] text-[#fff9f0]"
                  style={{ left: 0, top: 63, writingMode: "vertical-rl", textOrientation: "upright" }}
                >
                  JAISALMER
                </p>
                <div
                  className="absolute rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[4px_6px_4px_0px_rgba(0,0,0,0.25)]"
                  style={{ left: 27.23, top: 1.96, width: 732.35, height: 291.57, transform: "rotate(-0.21deg) skewX(-0.01deg)" }}
                />
                <HoverPhoto
                  className="absolute overflow-hidden rounded-[20px] border-[7px] border-white"
                  style={{ left: 536.1, top: 140.2, width: 183, height: 155 }}
                >
                  <img alt="Community portrait, Jaisalmer" className="h-full w-full object-cover" src="/images/story/polaroid.webp" loading="lazy" decoding="async" />
                </HoverPhoto>
              </div>

              {PHOTOS.map((p) => (
                <HoverPhoto key={p.src} className="absolute overflow-hidden rounded-[20px] border-[7px] border-white" style={p.style}>
                  <img alt={p.alt} className={p.img ?? "h-full w-full object-cover"} src={p.src} loading="lazy" decoding="async" />
                </HoverPhoto>
              ))}
            </div>
          </div>
          {/* the in-picture labels get too small to read on phones; this
              caption replaces them there */}
          <figcaption data-kd-caption className="hidden">
            Manganiyar community, Kanoi, Jaisalmer
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
