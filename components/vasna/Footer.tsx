import { NextProject } from "./NextProject";

const BEHANCE = "https://www.behance.net/JeeviteshGaur_Design";
const LINKEDIN = "https://www.linkedin.com/in/jeevitesh-gaur-452b84331";

const linkClass = "-my-[12px] inline-flex min-h-[44px] items-center hover:underline hover:underline-offset-[3px]";

// The page's last screen: the grayscale market collage (Figma "/footer
// images" 1874:451, 1440 x 484, a transparent cut-out) is the footer, with
// the same details as the Kuldhara and Hungrish footers written on the
// cream above the vendors and a "View next project" pill. It replaces the
// old teal contact block. The copy keeps 149px sides (the page's column
// edges) and at 1440 the photo tucks 32px up under it (the cut-out's top is
// empty sky, the heads stay clear of the links), so the two read as one
// piece; below 1440 it starts just under the links (vasna-responsive.css).
// A soft dark band along the photo's bottom keeps the copyright line
// legible over the stalls.
export function Footer() {
  return (
    <footer data-vs-footer className="relative bg-[#f3f0eb] pt-[40px] text-[#2e2117]">
      <div data-vs-footer-inner className="relative z-[1] mx-auto max-w-[1440px] px-[149px]">
        <div data-vs-footer-row className="flex items-end justify-between">
          <div>
            <p data-vs-footer-name className="font-bricolage text-[48px] font-medium leading-[58px]">
              Jeevitesh Gaur
            </p>
            <p className="mt-[3px] font-lato text-[16px] leading-[20px]">Interaction Designer · UI/UX Product Designer</p>
            <p className="mt-[44px] font-lato text-[14px] leading-[24px] tracking-[0.3px]">
              Currently based in Ahmedabad, India&rsquo;s Heritage City.
              <br />
              Always happy to connect!
            </p>
            <ul data-vs-footer-links className="mt-[10px] flex gap-[39px] font-lato text-[16px] leading-[20px]">
              <li>
                <a className={linkClass} href="mailto:jeeviteshgaur28@gmail.com">
                  Email
                </a>
              </li>
              <li>
                <a className={linkClass} href={BEHANCE} target="_blank" rel="noopener noreferrer">
                  Behance
                </a>
              </li>
              <li>
                <a className={linkClass} href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          {/* level with the location lines, like the Kuldhara footer */}
          <div data-vs-footer-next className="mb-[38px]">
            <NextProject />
          </div>
        </div>
      </div>

      <div data-vs-footer-photo className="relative -mt-[32px]">
        <img
          src="/images/vasna/footer-collage.webp"
          alt="Vendors at Vasna Market: two boys and a woman at her scales, a man behind his stall and an older woman among her brooms"
          width={1439}
          height={484}
          loading="lazy"
          decoding="async"
          className="block h-[484px] w-full"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[rgba(15,32,32,0.72)] to-transparent"
          aria-hidden
        />

        {/* copyright row along the bottom edge, as on the Kuldhara footer */}
        <div
          data-vs-footer-legal
          className="absolute inset-x-[149px] bottom-[20px] flex items-center justify-between font-lato text-[14px] leading-[18px] text-[#f6eedd]"
        >
          <p className="tracking-[0.24px]">© Jeevitesh Gaur@2026</p>
          <p className="tracking-[-0.1px]">Designed through iterations, late nights and caffeine</p>
        </div>
      </div>
    </footer>
  );
}
