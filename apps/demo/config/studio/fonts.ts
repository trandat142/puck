import { Momo_Trust_Sans } from "next/font/google";

/**
 * Typefaces must declare the `vietnamese` subset. Outfit (from the original
 * mock-up) only ships `latin` and `latin-ext`, so every Vietnamese diacritic
 * fell back to the system font mid-word. MoMo Trust Sans ships `vietnamese`,
 * `latin-ext` and `latin`, so the whole page stays on one typeface.
 *
 * One superfamily covers both roles: the display face and the body face are
 * the same family at different weights, which avoids two families competing
 * for the same glyphs. Weights 300–600 match what the stylesheet actually
 * uses, so no synthetic bold is ever needed.
 *
 * MoMo Trust Sans has no italic cut. The hero's accent phrase used to be a
 * real italic; it now stays upright and leans on colour instead, because a
 * synthesised slant skews Vietnamese tone marks. `font-synthesis: none` in
 * `styles.css` stops the browser faking a slant for stray `<em>` markup.
 *
 * The variable is applied on the page wrapper (not `<html>`) so it resolves
 * inside the Puck editor iframe, which renders a detached document.
 */
export const sans = Momo_Trust_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  style: "normal",
  variable: "--st-font-family",
  display: "swap",
});

export const fontVariables = sans.variable;
