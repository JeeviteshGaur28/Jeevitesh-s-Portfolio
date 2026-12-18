import { Instrument_Serif } from "next/font/google";

// Loaded only by the ShipTurtle route. The rest of the site never uses
// Instrument Serif, so it doesn't belong in the root layout. Bricolage
// Grotesque and Lato are already loaded globally (app/layout.tsx) and are
// reused through --font-bricolage / --font-lato.
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
