// The liquid-glass distortion for the landing header's nav pill and round
// buttons, from the designer's second glass snippet (21st.dev "liquid-glass").
// HomeHeader.module.css puts it on a layer that holds the page behind each
// piece, blurred 3px (`.glass::before`: backdrop-filter blur, then
// `filter: url(#home-liquid-glass)`), so that blurred backdrop is bent.
//
// Very slow fractal noise (0.001 across, 0.005 down), softened, moves the
// backdrop by up to 100px, so it stretches into long liquid streaks rather
// than small ripples. The snippet also built a colour-mapped copy and a
// specular highlight whose results nothing used; they are left out (the
// output is pixel-identical, and the browser does less work per frame).
//
// The svg is 0 x 0 rather than display: none: some browsers ignore filters
// inside an undisplayed svg. Only Chromium applies an SVG filter to a
// backdrop reliably, so the header renders this only there; other browsers
// keep the 3px blur, tint and rim.

import { useEffect, useState } from "react";

export const GLASS_FILTER_ID = "home-liquid-glass";

// True in Chromium only: the browsers where the filter bends the blurred
// backdrop reliably. Used by the landing header and the case-study bar to
// add the filter (and render <GlassFilter />) only there.
export function useLiquidGlass() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const ua = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData;
    setOn(!!ua?.brands?.some((b) => b.brand === "Chromium"));
  }, []);
  return on;
}

export function GlassFilter() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <filter id={GLASS_FILTER_ID} x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
        <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves={1} seed={17} />
        <feGaussianBlur stdDeviation={3} result="softMap" />
        <feDisplacementMap in="SourceGraphic" in2="softMap" scale={200} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
