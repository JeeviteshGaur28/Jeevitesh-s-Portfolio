import { Caveat, Instrument_Serif } from "next/font/google";

// Loaded per route, not in the root layout: only the case studies and the
// status bar (components/StatusBar.tsx, ShipTurtle) use Instrument Serif.
// Bricolage Grotesque and Lato are already loaded globally (app/layout.tsx)
// and are reused through --font-bricolage / --font-lato.
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// The handwritten "Portfolio" after the name (Figma 2676:1230: Caveat
// Regular, the same 25px size as the Instrument Serif name next to it).
// Used by the status bar, the home hero's two handwritten lines and the
// home footer.
export const caveat = Caveat({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caveat",
  display: "swap",
});

// The landing header's "PORTFOLIO" (Figma 3247:12185: Caveat Bold, 25px,
// all caps). Its own instance so pages that only use Regular don't preload
// the Bold file.
export const caveatBold = Caveat({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-caveat-bold",
  display: "swap",
});
