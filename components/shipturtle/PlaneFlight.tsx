"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MOBILE_QUERY } from "@/lib/motion";
import { motion, useAnimationFrame, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import styles from "./PlaneFlight.module.css";

// Scroll-driven paper-plane flight from the "In a nutshell" caption down to
// "Let's diggg in" (Figma: caption 2683:68, trail 2687:79, plane
// 2726:1283, text 2687:80). The big "?" (2687:568) belongs to FlowSection.
//
// Coordinates: the SVG viewBox is the Figma frame's own coordinate space
// (x 515-955, y 4455-4895), so every element sits exactly where Figma puts
// it. The trail is drawn inside a group translated to the trail node's
// origin (528.5, 4466.5).
//
// Trail: Figma's "Vector 1", unchanged except the final curve. In Figma the
// trail arrives heading straight down, but the plane points left (~177°),
// so the last segment is redrawn to sweep left into the plane's tail.
// That keeps the plane nose-first along the path all the way in.
//
// Plane: Figma's export of the plane in its landing pose (frame coords
// 587.531, 4858.92). During the flight it is positioned by its tail
// anchor at the path tip and rotated by (tangent angle now - tangent angle
// at the end), so at flight = 1 the transform is exactly the Figma pose.

const TRAIL_D =
  "M58.0145 1.38366C74.5606 12.7698 106.586 40.2549 121.619 50.6693C129.531 56.1511 139.954 54.7026 177.243 55.8464C206.503 56.7439 262.14 55.2874 292.781 54.7112C344.283 53.7428 377.275 36.4022 392.488 28.6537C403.642 22.9726 407.735 12.873 408.595 8.29795C409.024 6.01471 408.888 3.72283 401.793 2.55325C357.406 -4.76385 320.206 9.3643 304.288 15.41C293.079 19.6672 290.829 51.6755 285.635 66.708C282.612 75.457 279.925 89.5835 275.607 102.242C270.093 118.413 259.285 127.457 243.263 145.508C237.421 152.091 226.072 158.417 209.784 169.287C191.933 181.2 161.402 188.241 118.265 195.404C64.9794 204.253 28.2591 197.477 18.524 194.329C12.0204 192.227 7.01745 187.742 2.71753 179.753C-3.26108 168.645 4.09351 155.08 10.0962 147.632C18.8095 136.822 39.5421 136.711 81.3716 135.825C89.5273 135.652 91.7946 136.676 93.8156 137.82C102.465 142.715 110.129 153.842 121.61 167.309C131.76 179.215 142.258 187.106 157.411 203.677C183.257 231.944 192.137 247.855 197.598 257.34C202.497 265.849 209.337 275.374 211.943 289.426C213.981 300.42 219.107 308.638 219.975 317.823C220.259 320.128 221.119 324 221.119 329.811C221.119 397.929 150 403.37 93.03 406.62";

// Trail group origin in frame coords, plane landing origin, and the
// plane's tail anchor (where the trail meets it) in the plane's own coords.
const TRAIL_ORIGIN = { x: 528.5, y: 4466.5 };
const PLANE_LANDING = { x: 587.531 - 528.5, y: 4858.92 - 4466.5 }; // in trail-group coords
const PLANE_ANCHOR = { x: 34.0, y: 14.2 };

const PLANE_D =
  "M33.2172 14.0536C33.1813 14.5717 33.6218 15.048 34.2011 15.1174C34.7803 15.1869 35.2789 14.8232 35.3148 14.3051L34.266 14.1793L33.2172 14.0536ZM35.1163 1.88673L34.0676 1.75894L34.0675 1.76097L35.1163 1.88673ZM32.4321 1.19863L31.9785 0.31788L31.9766 0.318568L32.4321 1.19863ZM2.95262 12.0406L2.49715 11.1605L2.49713 11.1605L2.95262 12.0406ZM1.66861 14.6514L1.32642 15.522L1.32791 15.5225L1.66861 14.6514ZM29.7423 25.1018L30.0831 24.2307L30.083 24.2307L29.7423 25.1018ZM33.7099 23.1781L32.661 23.0547L32.6609 23.0551L33.7099 23.1781ZM33.9264 19.9155L34.9753 20.0389C34.9759 20.031 34.9763 20.0232 34.9766 20.0153L33.9264 19.9155ZM35.1063 16.6165C35.1261 16.0967 34.672 15.6307 34.092 15.5755C33.512 15.5204 33.0257 15.8971 33.0059 16.4169L34.0561 16.5167L35.1063 16.6165ZM34.3755 8.52146C33.8074 8.59136 33.4429 9.06797 33.5614 9.58599C33.6799 10.104 34.2365 10.4673 34.8046 10.3974L34.5901 9.45943L34.3755 8.52146ZM42.4806 8.48859L42.3675 7.54275C42.3335 7.54387 42.2996 7.5465 42.2661 7.55062L42.4806 8.48859ZM37.0091 13.4931L37.5313 14.3459L37.5313 14.3459L37.0091 13.4931ZM33.9674 14.175L33.9094 13.2286L33.909 13.2286L33.9674 14.175ZM23.0994 13.0736C22.5199 13.0653 22.0763 13.4822 22.1085 14.0049C22.1408 14.5275 22.6367 14.958 23.2161 14.9663L23.1577 14.0199L23.0994 13.0736ZM34.266 14.1793L35.3148 14.3051L36.1651 2.0125L35.1163 1.88673L34.0675 1.76097L33.2172 14.0536L34.266 14.1793ZM35.1163 1.88673L36.165 2.01453C36.195 1.5954 36.0674 1.1567 35.7365 0.784496L34.9348 1.34318L34.133 1.90187C34.1073 1.8729 34.0878 1.839 34.0768 1.80624C34.0663 1.77482 34.0678 1.75699 34.0676 1.75894L35.1163 1.88673ZM34.9348 1.34318L35.7365 0.784496C35.4159 0.423963 34.9827 0.212919 34.5596 0.104437L34.3399 1.01351L34.1203 1.92258C34.1641 1.93382 34.1815 1.94351 34.1804 1.9429C34.1796 1.94245 34.1739 1.93925 34.1652 1.9324C34.1563 1.92548 34.1451 1.91541 34.133 1.90187L34.9348 1.34318ZM34.3399 1.01351L34.5596 0.104437C34.1377 -0.00370464 33.691 -0.0207845 33.262 0.0208417L33.4477 0.961974L33.6335 1.90311C33.8647 1.88068 34.0276 1.89881 34.1203 1.92258L34.3399 1.01351ZM33.4477 0.961974L33.262 0.0208417C32.8289 0.0628655 32.3921 0.166678 31.9785 0.317882L32.4321 1.19863L32.8857 2.07938C33.1492 1.98304 33.4064 1.92514 33.6335 1.90311L33.4477 0.961974ZM32.4321 1.19863L31.9766 0.318568L2.49715 11.1605L2.95262 12.0406L3.40808 12.9206L32.8876 2.07869L32.4321 1.19863ZM2.95262 12.0406L2.49713 11.1605C1.43414 11.5515 0.582682 12.2201 0.206277 12.9861C0.0169704 13.3713 -0.0887756 13.8643 0.0967233 14.3755C0.295978 14.9245 0.764301 15.3119 1.32642 15.522L1.66861 14.6514L2.0108 13.7808C1.95261 13.7591 2.04693 13.7866 2.09019 13.9058C2.11969 13.9871 2.07596 13.9803 2.13838 13.8533C2.26542 13.5947 2.67627 13.1898 3.4081 12.9206L2.95262 12.0406ZM1.66861 14.6514L1.32791 15.5225L29.4016 25.973L29.7423 25.1018L30.083 24.2307L2.00931 13.7803L1.66861 14.6514ZM29.7423 25.1018L29.4016 25.973C29.9937 26.1934 30.622 26.2041 31.1688 26.1278C31.7258 26.0502 32.2764 25.8722 32.7641 25.6358C33.2509 25.3998 33.7109 25.0883 34.0665 24.7181C34.4139 24.3563 34.7211 23.8747 34.7589 23.3012L33.7099 23.1781L32.6609 23.0551C32.6582 23.0965 32.6227 23.2275 32.4355 23.4224C32.2564 23.6089 31.9898 23.7984 31.6683 23.9542C31.3477 24.1096 31.0084 24.2142 30.704 24.2566C30.3894 24.3004 30.185 24.2686 30.0831 24.2307L29.7423 25.1018ZM33.7099 23.1781L34.7589 23.3015L34.9753 20.0389L33.9264 19.9155L32.8774 19.7921L32.661 23.0547L33.7099 23.1781ZM33.9264 19.9155L34.9766 20.0153L35.1063 16.6165L34.0561 16.5167L33.0059 16.4169L32.8762 19.8156L33.9264 19.9155ZM34.5901 9.45943L34.8046 10.3974L42.6951 9.42656L42.4806 8.48859L42.2661 7.55062L34.3755 8.52146L34.5901 9.45943ZM42.4806 8.48859L42.5936 9.43444C42.9569 9.42249 43.0398 9.50038 42.9973 9.47087C42.9702 9.45201 42.9347 9.4163 42.9111 9.36832C42.8892 9.3235 42.8916 9.29686 42.8913 9.30305C42.8899 9.32685 42.8644 9.45663 42.684 9.65364C42.5113 9.8423 42.2279 10.0557 41.8124 10.2428L42.3346 11.0956L42.8568 11.9484C44.034 11.4184 44.9337 10.5375 44.9902 9.53307C45.0214 8.97812 44.7776 8.40118 44.2047 8.00309C43.677 7.63645 43.0146 7.52146 42.3675 7.54275L42.4806 8.48859ZM42.3346 11.0956L41.8124 10.2428L36.4869 12.6403L37.0091 13.4931L37.5313 14.3459L42.8568 11.9484L42.3346 11.0956ZM37.0091 13.4931L36.4869 12.6403C35.5936 13.0424 34.6653 13.2397 33.9094 13.2286L33.9674 14.175L34.0253 15.1213C35.1711 15.1381 36.4146 14.8486 37.5313 14.3459L37.0091 13.4931ZM33.9674 14.175L33.909 13.2286L23.0994 13.0736L23.1577 14.0199L23.2161 14.9663L34.0257 15.1213L33.9674 14.175Z";

const LANDED_TRANSFORM = `translate(${PLANE_LANDING.x} ${PLANE_LANDING.y})`;

// Text-variant values from the Reveal system, driven by flight instead of view.
const TEXT_EASE = [0.16, 1, 0.3, 1] as const;

type Track = { length: number; angles: Float32Array };

// Unwrapped tangent angle (degrees) sampled along the path, so rotation
// is continuous through the loops and exactly 0 relative to the end.
function buildTrack(path: SVGPathElement, samples = 800): Track {
  const length = path.getTotalLength();
  const angles = new Float32Array(samples + 1);
  const d = 1.5;
  let prev = 0;
  for (let i = 0; i <= samples; i++) {
    const s = (i / samples) * length;
    const a = path.getPointAtLength(Math.max(0, s - d));
    const b = path.getPointAtLength(Math.min(length, s + d));
    let ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    if (i > 0) {
      while (ang - prev > 180) ang -= 360;
      while (ang - prev < -180) ang += 360;
    }
    angles[i] = ang;
    prev = ang;
  }
  return { length, angles };
}

function angleAt(track: Track, f: number) {
  const n = track.angles.length - 1;
  const x = Math.min(Math.max(f, 0), 1) * n;
  const i = Math.floor(x);
  const j = Math.min(i + 1, n);
  return track.angles[i] + (track.angles[j] - track.angles[i]) * (x - i);
}

// Scroll budget for the whole flight, in viewport heights (desktop / mobile),
// and where it starts: when the stage's top is 60% down the viewport.
const FLIGHT_VH = { desktop: 1.6, mobile: 1.3 };
const START_AT = 0.6;

// 0-0.40 flies the first half, 0.40-0.60 hovers, 0.60-0.95 flies the rest.
function shapeFlight(raw: number) {
  const r = Math.min(Math.max(raw, 0), 1);
  if (r <= 0.4) return (r / 0.4) * 0.5;
  if (r <= 0.6) return 0.5;
  if (r <= 0.95) return 0.5 + ((r - 0.6) / 0.35) * 0.5;
  return 1;
}

export function PlaneFlight() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const trackRef = useRef<Track | null>(null);
  // Flight range relative to the wrapper's top (px), set by measure().
  const geomRef = useRef({ startRel: 0, endRel: 1 });
  const [linked, setLinked] = useState(false); // false = static (SSR, no JS, reduced motion)
  const [landed, setLanded] = useState(true);
  const near = useInView(wrapRef, { margin: "200px 0px" });

  const { scrollY } = useScroll();
  const mapped = useTransform(scrollY, (y) => {
    const wrap = wrapRef.current;
    if (!wrap) return 1;
    const top = wrap.getBoundingClientRect().top + y;
    const { startRel, endRel } = geomRef.current;
    return shapeFlight((y - (top + startRel)) / (endRel - startRel));
  });
  const flight = useSpring(mapped, { stiffness: 120, damping: 30, restDelta: 0.0005 });

  // "Let's diggg in" shows once the flight is (almost) done: raw scroll
  // progress or the spring at >= 0.97 (the spring may settle just short of
  // 1), or the page scrolled past the end of the flight wrapper. It hides
  // again only below 0.9, so it doesn't flicker at the threshold.
  const landedRef = useRef(true);
  const updateLanded = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const p = Math.max(mapped.get(), flight.get());
    // Past the flight: scrolled beyond its end (wrapper top + endRel), or
    // the whole wrapper is above the viewport.
    const r = wrap.getBoundingClientRect();
    const past = r.top + geomRef.current.endRel <= 0 || r.bottom <= 0;
    const next = past || p >= 0.97 ? true : p < 0.9 ? false : landedRef.current;
    if (next !== landedRef.current) {
      landedRef.current = next;
      setLanded(next);
    }
  }, [mapped, flight]);

  // Size the scroll track to the stage:
  //   - the stage (caption + drawing + "Let's diggg in") is pinned centred
  //     in the viewport: top = 50vh - stageHeight / 2
  //   - the flight runs from "stage top at 60% of the viewport" for
  //     1.6 viewport heights (1.3 on mobile) and ends exactly when the pin
  //     releases, so the stage is never pinned over empty space and the
  //     next section only arrives after the landing.
  const measure = useCallback(() => {
    const wrap = wrapRef.current, stage = stageRef.current;
    if (!wrap || !stage) return;
    const vh = window.innerHeight;
    const H = stage.offsetHeight;
    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    const pinTop = Math.max(0, vh / 2 - H / 2);
    const startRel = -START_AT * vh;
    const pinStartRel = -pinTop;
    const pinLength = Math.max(0, (mobile ? FLIGHT_VH.mobile : FLIGHT_VH.desktop) * vh - (pinStartRel - startRel));
    geomRef.current = { startRel, endRel: pinStartRel + pinLength };
    wrap.dataset.flightStart = String(Math.round(startRel)); // flight range, relative to the wrapper top
    wrap.dataset.flightEnd = String(Math.round(pinStartRel + pinLength));
    stage.style.top = `${pinTop}px`;
    wrap.style.height = `${H + pinLength}px`;
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = trailRef.current;
    if (!path) return;
    trackRef.current = buildTrack(path);
    path.style.strokeDasharray = `${trackRef.current.length}`;
    measure();
    flight.jump(mapped.get()); // start from the current scroll position, no spring-in
    setLinked(true);
    updateLanded();
  }, [flight, mapped, measure, updateLanded]);

  useEffect(() => {
    if (!linked || !stageRef.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(stageRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [linked, measure]);

  useAnimationFrame((time) => {
    const track = trackRef.current;
    const path = trailRef.current;
    const plane = planeRef.current;
    if (!linked || !near || !track || !path || !plane) return;

    const f = flight.get();
    path.style.strokeDashoffset = `${track.length * (1 - f)}`;

    const p = path.getPointAtLength(track.length * f);
    const rot = angleAt(track, f) - angleAt(track, 1);
    // Hover bob while parked at the halfway point.
    const bobAmp = Math.max(0, 1 - Math.abs(f - 0.5) / 0.015);
    const bob = bobAmp * 2.5 * Math.sin((time / 1000) * ((2 * Math.PI) / 1.6));
    plane.setAttribute(
      "transform",
      `translate(${p.x} ${p.y + bob}) rotate(${rot}) translate(${-PLANE_ANCHOR.x} ${-PLANE_ANCHOR.y})`
    );

    updateLanded();
  });

  // Scroll events drive it too: the frame loop above only runs while the
  // flight is near the viewport, so a fast scroll straight past it would
  // otherwise never show the caption.
  useMotionValueEvent(scrollY, "change", () => updateLanded());

  return (
    <div ref={wrapRef} className={`${styles.wrapper} ${linked ? styles.linked : ""}`} data-flight="">
      <div ref={stageRef} className={styles.stage}>
        {/* The "In a nutshell" caption is part of the pinned stage: the trail
            starts right under it (Figma result 2683:68). */}
        <p className={styles.caption}>
          <Reveal as="span" variant="body" delay={0} className={styles.captionLead}>
            Which turned a cluttered and confusing screen into
          </Reveal>
          <Reveal as="span" variant="ink" delay={0.2} className={styles.captionAccent}>
            one that shows what needs attention.
          </Reveal>
        </p>

        <div className={styles.canvas}>
          <svg className={styles.drawing} viewBox="515 4455 440 440" aria-hidden="true" focusable="false">
            <g transform={`translate(${TRAIL_ORIGIN.x} ${TRAIL_ORIGIN.y})`}>
              <path
                ref={trailRef}
                d={TRAIL_D}
                fill="none"
                stroke="#C9C9C9"
                strokeWidth={1.25}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g ref={planeRef} transform={LANDED_TRANSFORM}>
                <path d={PLANE_D} fill="#BFBFBF" />
              </g>
            </g>
          </svg>

          <motion.p
            className={styles.dig}
            initial={false}
            animate={!linked || landed ? "shown" : "hidden"}
            variants={{
              hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
              shown: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.6, ease: TEXT_EASE }}
          >
            Let&apos;s diggg in
          </motion.p>
        </div>
      </div>
    </div>
  );
}
