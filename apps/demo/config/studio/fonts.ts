import { Be_Vietnam_Pro } from "next/font/google";

/**
 * Typefaces must declare the `vietnamese` subset. Outfit (from the original
 * mock-up) only ships `latin` and `latin-ext`, so every Vietnamese diacritic
 * fell back to the system font mid-word.
 *
 * One superfamily covers both roles: Be Vietnam Pro is drawn for Vietnamese
 * and its 300–600 weights carry the page, while 400–500 keeps body copy
 * legible. Using a single loader also avoids two families competing for the
 * same glyphs.
 *
 * Italic is loaded explicitly because the hero uses `<em>` for its accent
 * phrase: a synthesised slant distorts Vietnamese tone marks.
 *
 * The variable is applied on the page wrapper (not `<html>`) so it resolves
 * inside the Puck editor iframe, which renders a detached document.
 */
export const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--st-font-family",
  display: "swap",
});

export const fontVariables = sans.variable;
