// Figma "About/- Research" (1391:1160): x 280, y 2485 (87px under the
// divider). Title column 269 wide, text at +358, rows 130px apart.
export function AboutResearch() {
  return (
    <section id="research" data-kd-section data-kd-research className="mx-auto flex max-w-[1440px] flex-col gap-[130px] pl-[280px] pt-[87px]">
      <div data-kd-research-row className="flex items-start gap-[89px]">
        <div data-kd-research-label className="flex w-[269px] shrink-0 flex-col items-end justify-center text-right">
          <h2
            data-kd-title
            className="w-full font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            About Project
          </h2>
        </div>
        <p data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
          A single-player VR experience for Meta Quest 3, set at the heritage site, told through Munshi,
          the village record-keeper. One night, on his usual rounds, he checks the well and finds it dry. A
          rope, tracked by a rotary encoder wired to Arduino, controls the bucket in real time, so the
          discovery happens in your hands, not on a screen.
        </p>
      </div>

      <div data-kd-research-row className="flex items-start gap-[89px]">
        <div data-kd-research-label className="flex w-[269px] shrink-0 flex-col items-end gap-[6px] text-right">
          <h2
            data-kd-title
            className="font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            The Research
          </h2>
          <p data-kd-label className="font-lato text-[20px] uppercase text-black">Desk Research</p>
        </div>
        <div data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
          <ul className="list-disc space-y-0 pl-[27px]">
            <li>
              800 people counted in 1815, ten years before the &quot;overnight&quot; exodus. Only 37
              remained by 1890.
            </li>
            <li>Most wells had dried by 1815, collapsing the farming economy taxes still demanded from.</li>
            <li>A 2017 geological survey found earthquake damage in the ruins, not a single dramatic exit.</li>
            <li>
              Salim Singh, the &quot;curse&quot; ruler, is documented holding families hostage. People
              were already trying to leave, slowly.
            </li>
          </ul>
          <p>The water left first. The people followed, over decades.</p>
        </div>
      </div>

      <div data-kd-research-row className="flex items-start gap-[89px]">
        <div data-kd-research-label className="flex w-[269px] shrink-0 flex-col items-end gap-[6px] text-right">
          <h2
            data-kd-title
            className="font-fraunces text-[40px] font-semibold italic leading-[42px] text-[#5c4632]"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            Why Munshi ?
          </h2>
          <p data-kd-label className="font-lato text-[20px] uppercase text-black">Player Decision</p>
        </div>
        <p data-kd-body className="max-w-[652px] font-lato text-[18px] leading-[26px] text-[#3a2c21]">
          A munshi kept the village&apos;s records: water levels, harvests for the ruler. The only person
          who is equally close to diwan and the villagers . His ledger is the only place decline is visible
          before it&apos;s a crisis. The profession is gone. This project recreates one night of his work.
        </p>
      </div>
    </section>
  );
}
