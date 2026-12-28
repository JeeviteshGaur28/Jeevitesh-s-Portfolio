import type { CSSProperties } from "react";

const bricolageOptical = { fontVariationSettings: '"opsz" 14, "wdth" 100' } as const;
const frauncesOptical = { fontVariationSettings: '"SOFT" 0, "WONK" 1' } as const;

// Figma "Team members" (1874:896), rebuilt from its layers. It used to be one
// flattened 1440 x 926 PNG, so its heading, names and "thank you" line
// shrank with the picture and couldn't reflow. At 1440 every piece sits at
// its frame coordinates; below 1440 vasna-responsive.css (data-vs-tm-*)
// turns it into a centred column, the six portraits in one row (three and
// three below 600).

// The two dotted rules level with "Members" (Figma "Dotted Line" vectors,
// 1px #7A6A5F): the left one is 3.75px dashes every 5.63px, the right one
// 5.48px dashes every 8.21px. Drawn as repeating gradients so they can
// stretch below 1440 without squashing the dashes, as an SVG would.
const DASH_LEFT = "repeating-linear-gradient(to right, #7a6a5f 0 3.75px, transparent 3.75px 5.63px)";
const DASH_RIGHT = "repeating-linear-gradient(to right, #7a6a5f 0 5.48px, transparent 5.48px 8.21px)";

// Each member is a teal card with a cut-out portrait standing in it, head
// above the card's top edge. Figma geometry in frame px: the card
// (Rectangle) and the portrait (image) as [x, y, w, h]. The portrait is
// placed in % of its card, so the pair scales together at any card width.
// Photos are the Figma image fills cropped to their frames
// (public/images/vasna/team/, 3x the 1440 size).
type Box = [x: number, y: number, w: number, h: number];
const MEMBERS: { id: string; name: string; card: Box; photo: Box; self?: boolean }[] = [
  { id: "parisha", name: "Parisha", card: [338, 299.25, 107.35, 121.77], photo: [338.44, 278, 107, 143] },
  { id: "shriyans", name: "Shriyans", card: [448.36, 300.28, 107.35, 120.97], photo: [435, 267, 134, 154] },
  { id: "priyanka", name: "Priyanka", card: [565, 300.65, 107.35, 120.97], photo: [566, 264, 106, 158] },
  { id: "jeevitesh", name: "Jeevitesh", card: [768, 303.64, 104.54, 118.58], photo: [768, 266, 104, 156], self: true },
  { id: "ananya", name: "Ananya", card: [879, 300.25, 107.35, 121.77], photo: [873, 266, 117, 156] },
  { id: "simran", name: "Simran", card: [990, 300.28, 107.35, 121.77], photo: [990, 272, 107, 150] },
];

// "Photos of team" group origin in the frame
const ROW_X = 338;
const ROW_Y = 264;

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;

function Member({ id, name, card, photo, self }: (typeof MEMBERS)[number]) {
  const [cx, cy, cw, ch] = card;
  const [px, py, pw, ph] = photo;
  const photoStyle: CSSProperties = {
    left: pct((px - cx) / cw),
    bottom: pct((cy + ch - (py + ph)) / ch),
    width: pct(pw / cw),
    height: pct(ph / ch),
  };
  return (
    <li data-vs-tm-member className="absolute" style={{ left: cx - ROW_X, top: cy - ROW_Y, width: cw }}>
      <figure className="m-0">
        <div className="relative rounded-t-[10px] bg-[#1d3c3c]" style={{ aspectRatio: `${cw} / ${ch}` }}>
          <img
            src={`/images/vasna/team/${id}.webp`}
            alt=""
            width={Math.round(pw)}
            height={Math.round(ph)}
            loading="lazy"
            decoding="async"
            className="absolute max-w-none"
            style={photoStyle}
          />
        </div>
        {/* names sit about 10px under the cards (Figma text boxes start at
            y 429-433, cards end at 421-422) */}
        <figcaption
          className={`mt-[10px] whitespace-nowrap text-center font-lato text-[13px] uppercase leading-normal tracking-[0.26px] text-[#1d3c3c] ${self ? "font-bold" : ""}`}
        >
          {name}
        </figcaption>
      </figure>
    </li>
  );
}

export function TeamMembers() {
  return (
    // 810px = the bottom of the "thank you" line (770) plus 40px. The Figma frame
    // runs on to 926 to make room for the old photo footer; the new footer
    // (Footer.tsx) adds its own 40px on top, as Kuldhara's does.
    <section id="team" data-vs-tm className="relative h-[810px] w-full bg-[#f3f0eb]">
      <div data-vs-tm-head>
        <span
          data-vs-tm-line="left"
          aria-hidden
          className="absolute left-[132px] top-[179px] h-px w-[381px]"
          style={{ backgroundImage: DASH_LEFT }}
        />

        {/* right-aligned block, its right edge on Priyanka's card (x 673) */}
        <div data-vs-tm-headblock className="absolute left-[132px] top-[110px] flex w-[541px] flex-col items-end gap-[18px] text-right">
          <h2 data-vs-tm-title className="w-[153px] font-bricolage text-[32px] font-bold text-[#7a6a5f]" style={bricolageOptical}>
            {/* Figma's 41 / 37px text boxes with a 50px line height; the
                text is "Team " with a trailing space, so it sits 8px in */}
            <span className="block h-[41px] pr-[0.25em] leading-[50px]">Team</span>
            <span className="block h-[37px] leading-[50px]">Members</span>
          </h2>
          <p data-vs-tm-text className="font-lato text-[16px] leading-normal tracking-[0.16px] text-black">
            This Project was made possible only through the collaborative efforts of all the team members
            mentioned below
          </p>
        </div>

        <span
          data-vs-tm-line="right"
          aria-hidden
          className="absolute left-[777px] top-[179px] h-px w-[556px]"
          style={{ backgroundImage: DASH_RIGHT }}
        />
      </div>

      <ul data-vs-tm-photos className="absolute left-[338px] top-[264px] m-0 h-[189px] w-[760px] list-none p-0">
        {MEMBERS.map((m) => (
          <Member key={m.id} {...m} />
        ))}
      </ul>

      {/* Figma "Circles 3": five 6px dots, 38px apart, #9D4738 (the same
          column as the "the outcome" divider) */}
      <div data-vs-tm-dots aria-hidden className="absolute left-[717px] top-[532px] flex w-[6px] flex-col gap-[32px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="h-[6px] w-[6px] rounded-full bg-[#9d4738]" />
        ))}
      </div>

      {/* Figma "Divider 3" + its text: end dots 6px (#D9D9D9, 1px #B9B9B9
          ring), 349px rules, gaps 13 / 24 / 14 / 38 as drawn */}
      <div data-vs-tm-thanks className="absolute left-[174px] top-[745px] flex h-[25px] w-[1091px] items-start">
        <span data-vs-tm-thanks-dot aria-hidden className="mt-[12px] box-border h-[6px] w-[6px] shrink-0 rounded-full border border-[#b9b9b9] bg-[#d9d9d9]" />
        <span data-vs-tm-thanks-line aria-hidden className="ml-[13px] mt-[14px] h-px w-[349px] shrink bg-[#b9b9b9]" />
        <p
          id="vs-thanks"
          data-vs-tm-thanks-text
          className="ml-[24px] w-[292px] shrink-0 whitespace-nowrap font-fraunces text-[20px] italic leading-[25px] text-black"
          style={frauncesOptical}
        >
          thank you for viewing till the end
        </p>
        <span data-vs-tm-thanks-line aria-hidden className="ml-[14px] mt-[14px] h-px w-[349px] shrink bg-[#b9b9b9]" />
        <span data-vs-tm-thanks-dot aria-hidden className="ml-[38px] mt-[12px] box-border h-[6px] w-[6px] shrink-0 rounded-full border border-[#b9b9b9] bg-[#d9d9d9]" />
      </div>
    </section>
  );
}
