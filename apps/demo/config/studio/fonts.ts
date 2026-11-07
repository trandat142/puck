import localFont from "next/font/local";

/**
 * MoMo Trust Sans, self-hosted.
 *
 * Typefaces must carry the `vietnamese` subset. Outfit (from the original
 * mock-up) only ships `latin` and `latin-ext`, so every Vietnamese diacritic
 * fell back to the system font mid-word. These three files are Google's own
 * MoMo Trust Sans subsets, so the whole page stays on one typeface.
 *
 * The files are hosted here rather than pulled from `next/font/google` for two
 * reasons:
 *
 * - `next/font/google` derives its fallback metrics from a precalculated
 *   table that predates this typeface, so it cannot generate a
 *   metric-matched fallback and the page shifts when the webfont swaps in.
 *   `next/font/local` measures the actual file and gets it right.
 * - Self-hosting removes a third-party request on the critical path, which
 *   matters for a studio whose visitors are mostly in Vietnam.
 *
 * All three files are the same variable font covering weights 200–800, so the
 * stylesheet's 300–600 range is served from one file per subset. The browser
 * composes the family and falls through to the next file for glyphs a subset
 * does not carry — that is how the Vietnamese tone marks resolve.
 *
 * MoMo Trust Sans has no italic cut. The hero's accent phrase used to be a
 * real italic; it now stays upright and leans on colour instead, because a
 * synthesised slant skews Vietnamese tone marks. `font-synthesis: none` in
 * `styles.css` stops the browser faking a slant for stray `<em>` markup.
 *
 * The variable is applied on the page wrapper (not `<html>`) so it resolves
 * inside the Puck editor iframe, which renders a detached document.
 */
export const momoTrustSans = localFont({
  src: [
    {
      path: "./fonts/momo-trust-sans-latin.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/momo-trust-sans-latin-ext.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/momo-trust-sans-vietnamese.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
  variable: "--st-font-family",
  display: "swap",
});

/**
 * MoMo Trust Display, for headings. Google Fonts publishes only the Regular
 * (400) cut, so every heading renders at 400: the browser will not fake a
 * bolder weight because `font-synthesis: none` is set on the page.
 */
export const momoTrustDisplay = localFont({
  src: [
    {
      path: "./fonts/momo-trust-display-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/momo-trust-display-latin-ext.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/momo-trust-display-vietnamese.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
  variable: "--st-font-display-family",
  display: "swap",
});

export const fontVariables = `${momoTrustSans.variable} ${momoTrustDisplay.variable}`;
