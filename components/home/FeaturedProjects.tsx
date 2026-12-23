"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Loadout } from "./Loadout";
import { usePageTransition } from "../PageTransition";
import { INTRO_BACKGROUND } from "../shipturtle/intro";
import home from "./HomeChrome.module.css";
// The case studies' buttons live in ShipTurtle's Project Snapshot (no
// shared component); reused from there, not copied.
import caseStudy from "../shipturtle/ProjectSnapshot.module.css";

// Scroll-in treatment matches the hero's own entrance (scale 92%->100% +
// fade), but triggered per-row via whileInView instead of on page load -
// this section isn't visible until scrolled to. Broken into per-row
// reveals (skills / each card row / loadout) rather than one single
// block: at ~2366px tall, a single trigger for the whole section would
// either fire while most of it is still off-screen, or not fire until
// you've already scrolled past half of it - per-row reads far better for
// content this long.
const revealVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
};
const revealTransition = { duration: 0.5, ease: [0.65, 0, 0.35, 1] as const };
const revealViewport = { once: true, amount: 0.2 };

function PlusDivider() {
  return (
    <div data-plus-divider className="relative h-[153px] w-full overflow-hidden border-x-[0.8px] border-[#c3c4c8]">
      <img
        src="/images/plus-grid.png"
        alt=""
        className="absolute left-0 top-0 h-full w-[112.5%] object-cover opacity-20 dark:hidden"
      />
      <img
        src="/images/plus-grid-dark.png"
        alt=""
        className="absolute left-0 top-0 hidden h-full w-[112.5%] object-cover dark:block"
      />
    </div>
  );
}

function HeadingRow() {
  return (
    <div data-section-heading-row className="border-[0.8px] border-[#c3c4c8] pb-[40px] pl-[27px] pt-[105px]">
      <div className="flex items-end gap-[10px]">
        <h2
          data-home-section-title
          className="whitespace-nowrap font-bricolage text-[52px] leading-[52.275px] tracking-[-1.792px] text-[#0C0C0C] dark:text-[#EFF0F1]"
          style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
        >
          Featured Projects
        </h2>
        <span className="mb-[9px] h-[8px] w-[8px] shrink-0 bg-[#FE5B2A] opacity-80" />
      </div>
    </div>
  );
}

const SKILLS = [
  "AR/VR design",
  "UI/UX design",
  "Systems Design",
  "User research",
  "Game Design",
  "wireframing & prototyping",
] as const;
type Skill = (typeof SKILLS)[number];

// The skill tiles filter the cards. With none picked the grid shows the
// first four PROJECTS (Buried in the Crowd only appears through its skills).
// Clicking the picked tile again clears the filter.
function SkillsRow({ active, onPick }: { active: Skill | null; onPick: (skill: Skill) => void }) {
  return (
    <motion.div
      data-skills-row
      className="border-b-[0.8px] border-l-[0.8px] border-r-[0.8px] border-[#c3c4c8] py-[33px] pl-[27px] pr-[23px]"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={revealTransition}
    >
      <div data-skills-content className="flex items-center gap-[20px]">
        <div data-skills-label className="flex shrink-0 items-center justify-center rounded-[98px] bg-[#EFF0F1] px-[28px] py-[16px] shadow-[10px_10px_20px_0px_rgba(24,25,27,0.18),-10px_-10px_20px_0px_rgba(255,255,255,0.95)] dark:bg-[#18191B] dark:shadow-[5px_5px_10px_0px_rgba(0,0,0,0.7),-5px_-5px_10px_0px_rgba(82,87,94,0.55)]">
          <p className="whitespace-nowrap font-bricolage text-[15px] font-medium text-[#18191B] dark:text-[#EFF0F1]">SKILLS</p>
        </div>
        <div data-skill-tags className="flex flex-wrap items-center gap-[8px]">
          {SKILLS.map((skill) => {
            const on = active === skill;
            return (
              <button
                key={skill}
                type="button"
                aria-pressed={on}
                aria-controls="featured-project-grid"
                onClick={() => onPick(skill)}
                className={`flex shrink-0 items-center justify-center rounded-[20px] border-[0.8px] px-[14px] py-[10px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE5B2A] ${
                  on
                    ? "border-[#18191B] bg-[#18191B] dark:border-[#EFF0F1] dark:bg-[#EFF0F1]"
                    : "border-black bg-[#FDFDFD] hover:bg-[#EFF0F1] dark:border-[#EFF0F1] dark:bg-[#18191B] dark:hover:bg-[#26272A]"
                }`}
              >
                <p
                  className={`whitespace-nowrap font-outfit text-[14px] capitalize tracking-[0.2px] ${
                    on ? "text-[#EFF0F1] dark:text-[#18191B]" : "text-[#050505] dark:text-[#EFF0F1]"
                  }`}
                >
                  {skill}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function TeamIcon({ team }: { team: "solo" | "group" }) {
  return (
    <>
      <img
        src={team === "solo" ? "/images/projects/team-solo.svg" : "/images/projects/team-group.svg"}
        alt=""
        className="h-[14px] w-[25px] shrink-0 dark:hidden"
      />
      <img
        src={team === "solo" ? "/images/projects/team-solo-dark.svg" : "/images/projects/team-group-dark.svg"}
        alt=""
        className="hidden h-[14px] w-[25px] shrink-0 dark:block"
      />
    </>
  );
}

function TagPill({ children }: { children: string }) {
  return (
    <div className="flex shrink-0 items-center justify-center rounded-[4px] bg-[rgba(0,89,255,0.11)] px-[6px] py-[4px]">
      <p className="whitespace-nowrap font-bricolage text-[12px] font-medium capitalize tracking-[-0.2px] text-[#0059FF]">
        {children}
      </p>
    </div>
  );
}

// The card's "Read" link, hover-revealed on desktop (always shown on touch)
// and styled as the case studies' primary button. A real <a href> to the
// case study, so it can be opened in a new tab, copied or read out as a
// link; a plain click runs the slip-up page transition instead: "leaving"
// is home's own current bg (light/dark aware), "arriving" is that case
// study's real page background, so the reveal on the other side is
// seamless rather than a flat brand-orange cut.
//
// A case study that opens on its own intro screen (ShipTurtle) gets the
// panel in that intro's colours instead, so the slip-up IS the intro's
// first frame and the intro plays on straight from it.
function ReadLink({ project }: { project: Project }) {
  const { navigate } = usePageTransition();
  const { resolvedTheme } = useTheme();
  const homeColor = resolvedTheme === "dark" ? "#18191B" : "#EFF0F1";

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // new tab / window / download: leave it to the browser
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(project.href, homeColor, project.bgColor, project.introBackground);
  };

  return (
    <a
      href={project.href}
      aria-label={`Read ${/^the /i.test(project.title) ? "" : "the "}${project.title} case study`}
      onClick={onClick}
      className={`${caseStudy.ctaPrimary} ${home.cta}`}
    >
      <span>Read</span>
      <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={caseStudy.ctaArrow} />
    </a>
  );
}

// Real project images, pulled directly from each card's own Figma node
// (1582:2115 / 1582:2177 for the original cards, 2790:458 for ShipTurtle) -
// exact same absolute positions/crops as the source, not simplified to one
// full-bleed photo, since Vasna and Buried in the Crowd are genuine collages
// there, not a single image.

// ShipTurtle: one full-bleed photo (the dashboard laptop on an orange
// plinth, the designer's Thumbnail.png), object-cover. The 1536x1024 source
// is close to the 570x375 slot, so the crop is slight.
function ShipTurtleImage() {
  return (
    <img
      src="/images/projects/shipturtle-thumbnail.jpg"
      alt=""
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    />
  );
}

// Hungrish: one full-bleed photo (the splash and "This week" phones on a
// lilac plinth, the designer's Thumbnail.png), object-cover. The 1536x1024
// source is close to the 570x375 slot, so the crop is slight.
function HungrishImage() {
  return (
    <img
      src="/images/projects/hungrish-thumbnail.jpg"
      alt=""
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    />
  );
}

// Kuldhara: a single full-bleed photo, object-position bottom (matches the
// source exactly).
function KuldharaImage() {
  return (
    <img
      src="/images/projects/kuldhara-photo.png"
      alt=""
      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
    />
  );
}

// Vasna: a rotated decorative polygon peeking in from the top-right,
// behind the board-game photo sitting directly on the grey background -
// no card/shadow wrapper around the photo itself. (Figma also has a small
// ellipse+arrow decoration on this node, but it sits at local y=623 inside
// a 375px-tall, overflow-clipped frame - entirely below the visible area
// in the source itself, so it's omitted here too: including it would
// either stay invisible or introduce something the design never actually
// shows.)
function VasnaImage() {
  return (
    <>
      <div
        data-vasna-art="polygon"
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ left: 336, top: -57, width: 286.661, height: 264.414 }}
      >
        <div style={{ transform: "rotate(-15.21deg)" }}>
          <div className="relative" style={{ width: 240.335, height: 208.673 }}>
            <div className="absolute left-[6.7%] right-[6.7%] top-0" style={{ bottom: "25%" }}>
              <img src="/images/projects/vasna-polygon.svg" alt="" className="block h-full w-full max-w-none" />
            </div>
          </div>
        </div>
      </div>
      <div data-vasna-art="board" className="pointer-events-none absolute" style={{ left: 100.97, top: 13, width: 341, height: 350 }}>
        <img
          src="/images/projects/vasna-board-photo.png"
          alt=""
          className="absolute inset-0 h-full w-full object-contain object-bottom"
        />
      </div>
    </>
  );
}

// Buried in the Crowd: three separately-cropped images (title graphic, the large
// crowd-reaching sketch, and the small reaching-arm sketch) - each crop
// window (the oversized image + overflow-hidden window it sits in) copied
// exactly from Figma's own percentages rather than approximated with
// object-fit, since these aren't simple centered crops.
function BuriedImage() {
  return (
    <>
      <div data-buried-art="title" className="pointer-events-none absolute overflow-hidden" style={{ left: 21.2, top: 34, width: 327, height: 108 }}>
        <img
          src="/images/projects/buried-title.png"
          alt=""
          className="absolute max-w-none"
          style={{ height: "234.73%", left: "-23.1%", top: "0.34%", width: "138.5%" }}
        />
      </div>
      <div data-buried-art="large" className="pointer-events-none absolute overflow-hidden" style={{ left: 0.2, top: 177, width: 441, height: 198 }}>
        <img
          src="/images/projects/buried-illustration-large.png"
          alt=""
          className="absolute max-w-none"
          style={{ height: "173.9%", left: 0, top: "-73.9%", width: "117.08%" }}
        />
      </div>
      <div
        data-buried-art="small"
        className="pointer-events-none absolute overflow-hidden rounded-[32px]"
        style={{ left: 391.2, top: 0, width: 178, height: 164 }}
      >
        <img
          src="/images/projects/buried-illustration-small.png"
          alt=""
          className="absolute max-w-none"
          style={{ height: "173.9%", left: "-124.61%", top: 0, width: "240.74%" }}
        />
      </div>
    </>
  );
}

export type Project = {
  id: "hungrish" | "shipturtle" | "kuldhara" | "vasna" | "buried";
  title: string;
  description: string;
  tags: string[];
  team: "solo" | "group";
  cta: "read";
  href: string;
  // That case study's own real page background - used so the page
  // transition's reveal color matches exactly what's actually there.
  bgColor: string;
  // CSS background of the case study's own full-screen intro, if it has one.
  introBackground?: string;
  // The skill tiles this project shows up under.
  skills: Skill[];
};

// Order = order on the page (rows of two), and also the "View other
// projects" chain on each case study (NextProject links to the next one).
// With no skill picked, only the first four show.
export const PROJECTS: Project[] = [
  {
    id: "hungrish",
    title: "Hungrish",
    description: "A card inside delivery apps, after 10 PM, that asks \u2018Hungry, or something else?\u2019",
    tags: ["Mobile app", "UI/UX", "Interaction design"],
    team: "solo",
    cta: "read",
    href: "/work/hungrish",
    // The page's own --hg-bg (components/hungrish/tokens.module.css).
    bgColor: "#FFFFFF",
    skills: ["UI/UX design", "User research", "wireframing & prototyping"],
  },
  {
    id: "shipturtle",
    title: "ShipTurtle Vendor Onboarding",
    description:
      "Redesigning how marketplace owners add, invite and set up sellers, so a created account is never mistaken for one that's ready to sell.",
    tags: ["UX Audit", "Information Architecture", "UI Design", "Design System"],
    team: "solo",
    cta: "read",
    href: "/work/shipturtle",
    // The page's own --st-bg (components/shipturtle/Hero.module.css).
    bgColor: "#ECECEC",
    introBackground: INTRO_BACKGROUND,
    skills: ["UI/UX design", "wireframing & prototyping"],
  },
  {
    id: "vasna",
    title: "Hop and Shop in Vasna",
    description: "Ethnographic research at Vasna's market, turned into a playable tabletop board game.",
    tags: ["Ethnographic Research", "Game Design", "UX Case Study"],
    team: "group",
    cta: "read",
    href: "/work/vasna",
    bgColor: "#193C3C",
    skills: ["Game Design", "User research"],
  },
  {
    id: "kuldhara",
    title: "The Village of Kuldhara (VR)",
    description:
      "Pull a real rope inside a VR experience set in Kuldhara to unravel what actually happened, witnessed through Munshi, the village's record-keeper.",
    tags: ["Multisensory Design", "VR Experience Design", "Narrative Design", "3D World-Building"],
    team: "solo",
    cta: "read",
    href: "/work/kuldhara",
    bgColor: "#FFF9F0",
    skills: ["AR/VR design"],
  },
  {
    id: "buried",
    title: "Buried in the Crowd",
    description:
      "A systems-level investigation into stampedes in India, mapping leverage points toward solutions that could prevent the next one.",
    tags: ["Systems Thinking", "Systems Design", "Research", "Leverage Points"],
    team: "group",
    cta: "read",
    href: "/work/buried-in-the-crowd",
    bgColor: "#E9E4D7",
    skills: ["Systems Design", "User research"],
  },
];

// Each card's real image/collage from Figma, inserted BEFORE the
// hover-reveal pill below so the pill's own DOM position (and therefore its
// stacking + hover target) is unchanged.
function ProjectImage({ id }: { id: Project["id"] }) {
  if (id === "hungrish") return <HungrishImage />;
  if (id === "shipturtle") return <ShipTurtleImage />;
  if (id === "kuldhara") return <KuldharaImage />;
  if (id === "vasna") return <VasnaImage />;
  if (id === "buried") return <BuriedImage />;
  return null;
}

function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <div data-project-card className={`flex flex-col gap-[28px] bg-[#EFF0F1] px-[27px] py-[39px] dark:bg-[#18191B] ${className ?? ""}`}>
      <div data-project-image className="group/image relative h-[375px] w-full overflow-hidden bg-[#D9D9D9]">
        <ProjectImage id={project.id} />
        {/* Shown on hover, and on keyboard focus so a tabbed-to link is never invisible. */}
        <div
          data-project-cta
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-90 opacity-0 transition-[opacity,transform] duration-300 ease-out group-focus-within/image:scale-100 group-focus-within/image:opacity-100 group-hover/image:scale-100 group-hover/image:opacity-100 motion-reduce:transition-none"
        >
          <ReadLink project={project} />
        </div>
      </div>

      <div className="flex w-full flex-col gap-[20px]">
        <div className="flex flex-col gap-[6px]">
          <div data-project-title-row className="flex items-center justify-between gap-[12px]">
            <h3
              data-project-title
              className="whitespace-nowrap font-bricolage text-[22px] font-medium capitalize tracking-[-0.2px] text-[#121212] dark:text-[#EFF0F1]"
              style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
            >
              {project.title}
            </h3>
            <TeamIcon team={project.team} />
          </div>
          <p className="font-outfit text-[16px] leading-[20.8px] text-[#121212] dark:text-[#EFF0F1]">{project.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
          {project.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>
      </div>
    </div>
  );
}

// A row of two; a filter that leaves an odd count gets an empty second cell
// (hidden below 1024, where the cards stack).
function ProjectRow({ projects }: { projects: Project[] }) {
  return (
    <motion.div
      data-project-row
      className="grid grid-cols-2 bg-[rgba(70,67,67,0.12)]"
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={revealTransition}
    >
      <ProjectCard project={projects[0]} className="border-[0.8px] border-[#c3c4c8]" />
      {projects[1] ? (
        <ProjectCard project={projects[1]} className="border-b-[0.8px] border-r-[0.8px] border-t-[0.8px] border-[#c3c4c8]" />
      ) : (
        <div data-project-empty aria-hidden className="border-b-[0.8px] border-r-[0.8px] border-t-[0.8px] border-[#c3c4c8] bg-[#EFF0F1] dark:bg-[#18191B]" />
      )}
    </motion.div>
  );
}

export function FeaturedProjects() {
  // The Read links are plain <a>s (their click runs the page transition),
  // so Next doesn't prefetch the case studies on its own. Do it here, so
  // after a "Read" click the page is already loaded by the time the
  // transition panel has covered the screen.
  const router = useRouter();
  useEffect(() => {
    PROJECTS.forEach((p) => router.prefetch(p.href));
  }, [router]);

  const [skill, setSkill] = useState<Skill | null>(null);
  const shown = skill ? PROJECTS.filter((p) => p.skills.includes(skill)) : PROJECTS.slice(0, 4);
  const rows: Project[][] = [];
  for (let i = 0; i < shown.length; i += 2) rows.push(shown.slice(i, i + 2));

  return (
    <section id="featured-projects" className="relative bg-[#EFF0F1] dark:bg-[#18191B]">
      <div data-home-frame className="relative mx-auto max-w-[1440px] px-[96px]">
        <HeadingRow />
        <SkillsRow active={skill} onPick={(s) => setSkill((cur) => (cur === s ? null : s))} />
        <PlusDivider />
        <div id="featured-project-grid" aria-live="polite">
          {rows.map((row) => (
            <div key={`${skill ?? "all"}-${row.map((p) => p.id).join("-")}`}>
              <ProjectRow projects={row} />
              <PlusDivider />
            </div>
          ))}
        </div>
        <Loadout />
      </div>
    </section>
  );
}
