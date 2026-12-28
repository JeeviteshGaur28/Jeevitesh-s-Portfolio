import { DotCluster, FooterDivider, VerticalDotRow } from "./Ornaments";
import { NextProject } from "./NextProject";

const BEHANCE = "https://www.behance.net/JeeviteshGaur_Design";
const LINKEDIN = "https://www.linkedin.com/in/jeevitesh-gaur-452b84331";

// The village photo (Figma 3271:806, 1440 x 402) fades out at the top so it
// dissolves into the page's cream (a mask, so the page itself shows through)
// and the name, links and button read on the faded part. A soft dark band
// along the bottom keeps the copyright line legible over the sand.
const PHOTO_MASK = "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 24%, #000 58%)";

export function Footer() {
  return (
    <>
      {/* "Disclaimer" (Figma "Footer Note" 1391:1654): 148px brown bar,
          text left-aligned between the two dot clusters */}
      <div id="kd-disclaimer" className="bg-[#5c4632] py-[30px]">
        <div data-kd-disclaimer-row className="mx-auto flex max-w-[1431px] items-center justify-between px-[5px]">
          <DotCluster data-kd-disclaimer-dots />
          <p data-kd-body data-kd-disclaimer-text className="w-[693px] font-lato text-[18px] italic leading-[26px] text-[#fff9f0]">
            Kuldhara is a protected heritage site. This project doesn&apos;t claim to have solved what
            happened there. It proposes a version that fits the evidence better than a curse does, and
            argues the difference is worth feeling, not just reading.
          </p>
          <DotCluster data-kd-disclaimer-dots />
        </div>
      </div>

      {/* dot column 24px under the bar, "thank you" 31px under the dots */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center pt-[24px]">
        <VerticalDotRow />
        <div className="mt-[31px] w-full">
          <FooterDivider>
            <p data-kd-thanks className="whitespace-nowrap px-[16px] font-fraunces text-[18px] italic leading-[26px] text-[#3a2c21]">
              thank you for viewing till the end
            </p>
          </FooterDivider>
        </div>
      </div>

      {/* Footer: same details as the Hungrish footer (Figma 3137:7706),
          content edges on the "thank you" lines (148 / 1291) */}
      <footer data-kd-footer className="relative mt-[40px] h-[560px] text-[#3a2c21]">
        <img
          src="/images/kuldhara/footer-village.webp"
          alt=""
          data-kd-footer-photo
          className="absolute bottom-0 left-0 h-[402px] w-full object-cover"
          style={{ maskImage: PHOTO_MASK, WebkitMaskImage: PHOTO_MASK }}
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[rgba(36,26,18,0.62)] to-transparent"
          aria-hidden
        />

        <div data-kd-footer-inner className="relative mx-auto h-full max-w-[1440px] px-[149px]">
          <div data-kd-footer-row className="flex items-end justify-between pt-[40px]">
            <div>
              <p data-kd-footer-name className="font-bricolage text-[48px] font-medium leading-[58px]">Jeevitesh Gaur</p>
              <p className="mt-[3px] font-lato text-[16px] leading-[20px]">
                Interaction Designer · UI/UX Product Designer
              </p>
              <p className="mt-[44px] font-lato text-[14px] leading-[24px] tracking-[0.3px]">
                Currently based in Ahmedabad, India&rsquo;s Heritage City.
                <br />
                Always happy to connect!
              </p>
              <ul data-kd-footer-links className="mt-[10px] flex gap-[39px] font-lato text-[16px] leading-[20px]">
                <li>
                  <a className="-my-[12px] inline-flex min-h-[44px] items-center hover:underline hover:underline-offset-[3px]" href="mailto:jeeviteshgaur28@gmail.com">
                    Email
                  </a>
                </li>
                <li>
                  <a className="-my-[12px] inline-flex min-h-[44px] items-center hover:underline hover:underline-offset-[3px]" href={BEHANCE} target="_blank" rel="noopener noreferrer">
                    Behance
                  </a>
                </li>
                <li>
                  <a className="-my-[12px] inline-flex min-h-[44px] items-center hover:underline hover:underline-offset-[3px]" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            {/* level with the location lines, like the Hungrish footer */}
            <div data-kd-footer-next className="mb-[38px]">
              <NextProject />
            </div>
          </div>

          {/* copyright row along the bottom edge (placement from the Hungrish
              footer in Figma) */}
          <div data-kd-footer-legal className="absolute inset-x-[149px] bottom-[20px] flex items-center justify-between font-lato text-[14px] leading-[18px] text-[#fff9f0]">
            <p className="tracking-[0.24px]">© Jeevitesh Gaur@2026</p>
            <p className="tracking-[-0.1px]">Designed through iterations, late nights and caffeine</p>
          </div>
        </div>
      </footer>
    </>
  );
}
