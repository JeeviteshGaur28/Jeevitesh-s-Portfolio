import type { CSSProperties, ReactNode } from "react";
import { HoverPhoto } from "./HoverPhoto";
import { DotCluster } from "./Ornaments";

/*
  Figma "Process Section" (1391:1175): a 1440 x 3154 brown band at y 3340.
  Every row is placed at its Figma position inside the band (left/top
  below are section coordinates), so the spacing can't drift:
    heading "Process"        409, 43   (underline 411,102; dot 517,98)
    dashed spine             x 521, y 108 -> 2380, dots at each step
    01 References            text 146,248  gallery 582,140
    rule                     711,559 (657 x 1)
    02 Blender               text 146,681  gallery 582,628
    03 Unity                 text 146,1496 gallery 582,1429
    04 Final Outcome         text 146,2225 video   582,2193
    note under the video     671,2969
  Tilted brown cards behind each gallery are the exact Figma "Accent BG"
  nodes (size, centre and angle), not their bounding boxes.

  Below 1440 the same pieces become a grid (grid-area names below; two
  columns with the spine from 1200, one column under that) and each
  gallery scales as one picture: data-kd-process* rules in
  app/work/kuldhara/kuldhara-responsive.css. The gridArea styles do
  nothing at 1440, where nothing here is a grid item.
*/

const LINE = "#d9d9d9";
const TEXT_COL = 146; // text column 146-506, right-aligned
const GALLERY_X = 582;

const STEP_DOTS = [98, 267, 697, 1510, 2229];

const board = (w: number, h: number) => ({ "--kd-bw": `${w}px`, "--kd-ar": `${w} / ${h}` }) as CSSProperties;

function Accent({ left, top, width, height, rotate, video }: { left: number; top: number; width: number; height: number; rotate: number; video?: boolean }) {
  return (
    <div
      data-kd-video-accent={video ? "" : undefined}
      className="absolute rounded-[13px] bg-[#5c4632] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
      style={{ left, top, width, height, transform: `rotate(${rotate}deg)` }}
      aria-hidden
    />
  );
}

// The cream card a gallery sits on, with its slightly turned inner card.
function Card({ top, height, inner, children }: { top: number; height: number; inner: CSSProperties; children?: ReactNode }) {
  return (
    <div
      className="absolute overflow-hidden rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[0px_3px_2px_1px_rgba(0,0,0,0.41)]"
      style={{ left: 0, top, width: 795, height }}
    >
      <div
        className="absolute rounded-[37px] border-2 border-white bg-[#e8cda2] shadow-[-6px_8px_4px_0px_rgba(0,0,0,0.26)]"
        style={inner}
      />
      {children}
    </div>
  );
}

function Photo({ src, alt, style, frame = "rounded-[20px] border-[6px]" }: { src: string; alt: string; style: CSSProperties; frame?: string }) {
  return (
    <HoverPhoto className={`absolute overflow-hidden border-white ${frame}`} style={style}>
      <img alt={alt} className="h-full w-full object-cover" src={src} loading="lazy" decoding="async" />
    </HoverPhoto>
  );
}

// A gallery: the fixed-size board (Figma geometry inside) in a wrapper that
// scales it to the column below 1440, plus a caption shown only on phones.
function Gallery({ area, top, width, height, caption, children }: { area: string; top: number; width: number; height: number; caption?: string; children: ReactNode }) {
  return (
    <figure data-kd-gallery style={{ gridArea: area }}>
      <div data-kd-fit style={board(width, height)}>
        <div data-kd-board className="absolute" style={{ left: GALLERY_X, top, width, height }}>
          {children}
        </div>
      </div>
      {caption && (
        <figcaption data-kd-caption className="hidden">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Step heading: title + big number, then the description 20px under the
// title row. Rows are 53px (refs, blender: title centred on the number) or
// 42px (unity, final: title on the bottom line) tall, as in Figma.
function StepText({ area, top, title, num, rowHeight, children }: { area: string; top: number; title: ReactNode; num: string; rowHeight: number; children: ReactNode }) {
  return (
    <div data-kd-step className="absolute flex w-[360px] flex-col items-end gap-[20px] text-right" style={{ left: TEXT_COL, top, gridArea: area }}>
      <div data-kd-step-head className={`flex justify-end gap-[20px] ${rowHeight > 50 ? "items-center" : "items-end"}`} style={{ height: rowHeight }}>
        <h3 className="font-fraunces text-[24px] font-bold uppercase leading-[23px] text-[#e8cda2]">{title}</h3>
        <p data-kd-step-num className="font-lato text-[64px] font-black leading-[48px] text-[#fff9f0]/55" aria-hidden>
          {num}
        </p>
      </div>
      <p data-kd-body className="font-lato text-[18px] leading-[26px] text-[#fbf6ec]">{children}</p>
    </div>
  );
}

export function ProcessSection() {
  return (
    <section id="process" data-kd-process className="relative h-[3154px] bg-[#94704f]">
      <DotCluster className="absolute left-[5px] top-[14px]" />
      <DotCluster className="absolute right-[4px] top-[14px]" />
      <DotCluster className="absolute bottom-[21px] left-[9px]" />
      <DotCluster className="absolute bottom-[21px] right-0" />

      <div data-kd-process-inner className="relative mx-auto h-full max-w-[1440px]">
        <h2
          data-kd-title
          data-kd-process-title
          className="absolute w-[143px] text-right font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#fff9f0]"
          style={{ left: 409, top: 43, fontVariationSettings: '"SOFT" 0, "WONK" 1', gridArea: "head" }}
        >
          Process
        </h2>
        <span data-kd-process-underline className="absolute h-[2px] w-[102px]" style={{ left: 411, top: 102, background: LINE }} aria-hidden />

        {/* dashed spine (1 x 7 dashes, 13px apart) from the heading's dot to the video */}
        <div
          data-kd-process-spine
          className="absolute w-px"
          style={{
            left: 521,
            top: 108,
            height: 2272,
            gridArea: "spine",
            backgroundImage: `repeating-linear-gradient(to bottom, ${LINE} 0, ${LINE} 7px, transparent 7px, transparent 13px)`,
          }}
          aria-hidden
        />
        {STEP_DOTS.map((top, i) => (
          <span
            key={top}
            data-kd-process-dot={i}
            className="absolute h-[10px] w-[10px] rounded-full"
            style={{ left: 517, top, background: LINE }}
            aria-hidden
          />
        ))}
        <span data-kd-process-rule className="absolute h-px w-[657px]" style={{ left: 711, top: 559, background: LINE }} aria-hidden />

        {/* 01 — References */}
        <StepText area="t1" top={248} title="References" num="01" rowHeight={53}>
          Every asset in the project is based on something real: a period painting, a museum piece, an old
          photo, not guesswork. Most pieces needed two or three references before they could be built.
        </StepText>
        <Gallery
          area="g1"
          top={140}
          width={795}
          height={288}
          caption="Desk from Calcuttan Studio · painting from wallace collection · Painting of Diwan from NGMA"
        >
          <Accent left={45.89} top={73.2} width={738} height={225} rotate={-2.18} />
          <Card top={92} height={196} inner={{ left: 24.43, top: 12.52, width: 754.48, height: 147.49, transform: "rotate(-0.2deg)" }}>
            <p data-kd-board-label className="absolute left-[66px] top-[168px] z-[10] font-gochi text-[16px] text-[#fff9f0] underline">
              Desk from Calcuttan Studio
            </p>
            <p data-kd-board-label className="absolute left-[290px] top-[169px] z-[10] font-gochi text-[16px] text-[#fff9f0] underline">
              painting from wallace collection
            </p>
            <p data-kd-board-label className="absolute left-[555px] top-[169px] z-[10] font-gochi text-[16px] text-[#fff9f0] underline">
              Painting of Diwan from NGMA
            </p>
          </Card>
          <Photo
            src="/images/process/ref-desk.webp"
            alt="Reference: writing desk"
            frame="rounded-[4px] border-[10px] shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_0_2px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.1)]"
            style={{ left: 46.99, top: 113.7, width: 209.05, height: 123.92, rotate: "-0.81deg" }}
          />
          <Photo
            src="/images/process/ref-painting.webp"
            alt="Reference: painting from Wallace Collection"
            frame="rounded-[4px] border-[10px] shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_0_2px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.1)]"
            style={{ left: 291, top: 76, width: 245.86, height: 160 }}
          />
          <Photo
            src="/images/process/ref-diwan.webp"
            alt="Reference: painting of Diwan, NGMA"
            frame="rounded-[3px] border-[10px] shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_0_1.5px_rgba(0,0,0,0.08),0_1.5px_4.5px_rgba(0,0,0,0.1)]"
            style={{ left: 577, top: 0, width: 179.53, height: 239 }}
          />
        </Gallery>

        {/* 02 — Blender */}
        <StepText area="t2" top={681} title={<>Modelling 3D<br />Assets- Blender</>} num="02" rowHeight={53}>
          Same objects, rebuilt in 3D and checked against every reference before they were considered done.
        </StepText>
        <Gallery area="g2" top={628} width={795} height={601}>
          <Accent left={67.97} top={27.73} width={716.79} height={576.71} rotate={-3.64} />
          <Card top={59} height={516} inner={{ left: 46.37, top: 36.02, width: 732.09, height: 422.3, transform: "rotate(-0.2deg)" }} />
          <Photo src="/images/process/blender-1.webp" alt="Blender: prop asset render" style={{ left: 372, top: 188, width: 368, height: 167 }} />
          <Photo src="/images/process/blender-2.webp" alt="Blender: screenshot detail" style={{ left: 220, top: 198, width: 126, height: 137 }} />
          {/* The door render is landscape; Figma turns the 314 x 184 frame a
              quarter turn so it stands upright (184 x 314 at 16, 0). */}
          <HoverPhoto
            className="absolute overflow-hidden rounded-[20px] border-[6px] border-white"
            style={{ left: -48.94, top: 64.94, width: 314, height: 184.12, rotate: "-90deg" }}
          >
            <img
              alt="Blender: double door gate model"
              className="absolute max-w-none"
              style={{ left: "-9.31%", top: "-6.46%", width: "118.48%", height: "113.6%" }}
              src="/images/process/blender-door.webp"
              loading="lazy"
              decoding="async"
            />
          </HoverPhoto>
          <Photo src="/images/process/blender-3.webp" alt="Blender: untitled asset" style={{ left: 257, top: 0, width: 230, height: 166 }} />
          <Photo src="/images/process/blender-4.webp" alt="Blender: screenshot detail 2" style={{ left: 524, top: 13, width: 235, height: 140 }} />
          <Photo src="/images/process/blender-5.webp" alt="Blender: scene screenshot" style={{ left: 24, top: 380, width: 217, height: 221 }} />
          <Photo src="/images/process/blender-6.webp" alt="Blender: full building render" style={{ left: 298, top: 384, width: 461, height: 217 }} />
        </Gallery>

        {/* 03 — Unity */}
        <StepText area="t3" top={1496} title="Unity" num="03" rowHeight={42}>
          All assets from Blender come together in Unity, assembled into one working village with lighting
          and interactables. This is where it stops being objects and becomes a place you can walk through.
        </StepText>
        <Gallery area="g3" top={1429} width={795} height={564}>
          <Accent left={71.75} top={21.3} width={709.37} height={564.69} rotate={-3.89} />
          <Card top={26} height={516} inner={{ left: 46.37, top: 36.02, width: 732.09, height: 422.3, transform: "rotate(-0.2deg)" }} />
          <Photo src="/images/process/unity-1.webp" alt="Unity: village scene screenshot" style={{ left: 35, top: 292, width: 347, height: 272 }} />
          <Photo src="/images/process/unity-2.webp" alt="Unity: interior scene screenshot" style={{ left: 35, top: 7, width: 331, height: 254 }} />
          <Photo src="/images/process/unity-3.webp" alt="Unity: village exterior at night" style={{ left: 395, top: 328, width: 364, height: 236 }} />
          <Photo src="/images/process/unity-4.webp" alt="Unity: door detail screenshot" style={{ left: 389, top: 0, width: 171, height: 160 }} />
          <Photo src="/images/process/unity-5.webp" alt="Unity: lit village walkway" style={{ left: 395, top: 176, width: 364, height: 136 }} />
          <Photo src="/images/process/unity-6.webp" alt="Unity: staircase and courtyard" style={{ left: 571, top: 0, width: 183, height: 161 }} />
        </Gallery>

        {/* 04 — Final Outcome: the walkthrough itself. Below 1440 this board
            is not scaled like the photo galleries (the player's controls
            would shrink); its pieces switch to percentages instead. */}
        <StepText area="t4" top={2225} title="Final Outcome" num="04" rowHeight={42}>
          Here&apos;s the village, walked through.
        </StepText>
        <div data-kd-gallery style={{ gridArea: "g4" }}>
          <div data-kd-video-board className="absolute h-[769.5px] w-[708px]" style={{ left: GALLERY_X, top: 2193 }}>
            <Accent left={31.79} top={11.76} width={632.87} height={746.01} rotate={-2.18} video />
            <video
              data-kd-video
              className="absolute rounded-[14px] border-[6px] border-white bg-[#2b2118] object-cover object-top"
              style={{ left: 0, top: 35.19, width: 708, height: 709 }}
              controls
              playsInline
              preload="none"
              poster="/images/process/walkthrough-poster.webp"
              aria-label="Walkthrough of the Kuldhara village in VR"
            >
              <source src="/video/kuldhara-walkthrough.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <p
          data-kd-process-note
          className="absolute w-[619px] font-lato text-[16px] leading-[24px] text-white"
          style={{ left: 671, top: 2969, gridArea: "note" }}
        >
          *The current video is not updated with project, will upload the latest Walkthrough soon!
        </p>
      </div>
    </section>
  );
}
