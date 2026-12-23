import { Bricolage_Grotesque, Onest } from "next/font/google";

// Loaded only by the Hungrish route. Onest is the app's own typeface and
// the case study's body face (designer's decision, an exception to the
// shared case-study font set; see components/hungrish/CLAUDE.md).
// Bricolage Grotesque 400-700 is already loaded globally (app/layout.tsx)
// and reused through --font-bricolage.
export const onest = Onest({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // 300 for the design-system type tile
  variable: "--font-onest",
  display: "swap",
});

// Only the faded "hungrısh" behind the hero phone uses ExtraBold (Figma
// 2982:4283); the global Bricolage load stops at 700.
export const bricolageExtraBold = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-bricolage-800",
  display: "swap",
});

// "Thanks for reading till the end!" is the page's only Bricolage Light
// (Figma 3136:483); the global Bricolage load starts at 400.
export const bricolageLight = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "300",
  variable: "--font-bricolage-300",
  display: "swap",
});
