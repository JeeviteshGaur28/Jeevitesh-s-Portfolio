// Figma "Heading and Overview" + "Overview and Brief" + "Kuldhara Map"
// (1391:1775 / 1763 / 1770): starts 69px under the hero (y 1256). Title
// column 263-548 right-aligned, map 281-541 from y 1379, text column at 634;
// "The Brief" at y 1561 (Figma's overview text box is 150 tall, 5 lines).
// The orange dot column that used to sit in the left margin is gone: the
// section dial took its place (and its colour).
export function OverviewSection() {
  return (
    <section id="overview" data-kd-section data-kd-overview className="relative mx-auto max-w-[1440px] pl-[263px] pt-[69px]">
      <div data-kd-overview-row className="flex gap-[86px]">
        <div data-kd-overview-side className="flex w-[285px] shrink-0 flex-col items-end gap-[39px] text-right">
          <h2
            data-kd-title
            className="font-fraunces text-[40px] leading-[42px]"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            <span className="italic text-[#5c4632]/60">The Village Of</span>{" "}
            <span className="font-bold italic text-[#5c4632]">Kuldhara</span>
          </h2>

          {/* exact Figma stack: two tilted cards under the map print */}
          <div data-kd-overview-map className="relative mr-[7px] h-[341px] w-[260px]">
            <div
              className="absolute rounded-sm border-2 border-white bg-[#d9be93]"
              style={{ left: 23.59, top: 16.35, width: 215.82, height: 308.71, transform: "rotate(-3.41deg)" }}
            />
            <div
              className="absolute rounded-sm border border-white bg-[#d9be93]"
              style={{ left: 33.51, top: 25.92, width: 195.19, height: 290.29, transform: "rotate(-3.38deg)" }}
            />
            <div
              className="absolute overflow-hidden bg-white outline outline-1 outline-[#d9be93]"
              style={{ left: 26, top: 21, width: 208.49, height: 299.09 }}
            >
              <img
                alt="Kuldhara survey map"
                className="h-full w-full object-cover"
                src="/images/kuldhara-map.webp"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div data-kd-overview-text className="flex flex-col pt-[4px]">
          <p data-kd-label className="font-lato text-[20px] leading-[42px] text-[#5c4632]">OVERVIEW</p>
          <p data-kd-body className="mt-[2px] max-w-[671px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
            A multisensory VR experience for Meta Quest 3. Kuldhara is a Rajasthan village that Rajasthan Tourism
            and the ASI sell as haunted (five thousand people said to vanish overnight in 1825), but the
            records don&apos;t agree. I built one evening of the village record-keeper&apos;s job, one
            scene from a larger narrative, modelled in Blender, assembled in Unity, and experienced
            hands-on.
          </p>

          <div data-kd-overview-brief className="mt-[127px] flex max-w-[650px] flex-col gap-[15px]">
            <p
              data-kd-title
              className="font-fraunces text-[40px] leading-[42px]"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              <span className="italic text-[#5c4632]/60">The</span>{" "}
              <span className="font-bold italic text-[#5c4632]">Brief</span>
            </p>
            <p data-kd-body className="font-lato text-[18px] leading-[26px] text-[#3a2c21]">
              Document a space or practice that survives mainly in communal memory, not conventional VR.
              Move away from entertainment, toward preservation and speculation. The studio kept asking one
              question: whose narratives get represented in virtual worlds, and whose get left out.
            </p>
            <p data-kd-body className="font-lato text-[18px] italic leading-[26px] text-[#3a2c21]">
              I already had a site where that question had an answer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
