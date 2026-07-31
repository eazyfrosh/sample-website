/**
 * Eazy Design — visual design system.
 *
 * Everything visual is driven from this file. Change a colour or a font here
 * and it propagates through every scene.
 */

import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/**
 * FONT PAIRING — "Archivo Black + Inter".
 *
 * Archivo Black is a heavy geometric grotesque: it holds up at huge sizes and
 * reads as confident rather than shouty, which is what you want for a wordmark
 * and headline cards. Inter carries the small copy, where its tall x-height and
 * open apertures keep one-line descriptions legible even at 1/8th the headline
 * size.
 *
 * The files are vendored into `public/fonts/` and loaded from disk rather than
 * fetched from Google Fonts at render time. That keeps renders deterministic
 * and offline-capable, and avoids the ~120 network requests per render that
 * the webfont route costs. Inter is the variable cut, so one 48KB file covers
 * every weight from 400 to 900.
 *
 * 👉 To swap the pairing: drop the new .woff2 into public/fonts/, change the
 *    two loadFont() calls and the family names below. Alternatives in the same
 *    "bold + professional" register:
 *      - Anton + Inter          (tighter, louder, more sports/hype)
 *      - Poppins 800 + Inter    (rounder, friendlier, more startup)
 *      - Bebas Neue + Inter     (condensed, editorial, very tall stacks)
 */
const DISPLAY_FAMILY = "Archivo Black";
const BODY_FAMILY = "Inter";

// loadFont() registers its own delayRender(), so the renderer waits for these
// before capturing frame 0 — no flash of fallback type in the output.
loadFont({
  family: DISPLAY_FAMILY,
  url: staticFile("fonts/ArchivoBlack-Regular-latin.woff2"),
  weight: "400",
});

loadFont({
  family: BODY_FAMILY,
  url: staticFile("fonts/Inter-Variable-latin.woff2"),
  weight: "400 900",
});

export const FONTS = {
  display: `"${DISPLAY_FAMILY}", system-ui, sans-serif`,
  body: `"${BODY_FAMILY}", system-ui, sans-serif`,
} as const;

export const COLORS = {
  /** Page-black. Slightly blue so accents feel like they glow off it. */
  ink: "#07070C",
  ink2: "#0E0E18",
  surface: "#161624",
  surfaceHi: "#1F1F31",
  line: "rgba(255,255,255,0.10)",
  lineHi: "rgba(255,255,255,0.22)",

  white: "#FFFFFF",
  /** Muted copy colour — passes comfortably on the ink background. */
  mist: "#9E9EB8",

  /** Signature brand gradient, used by the logo mark and the CTA. */
  brandA: "#7C5CFF",
  brandB: "#22D3EE",
} as const;

/**
 * Per-scene accent colours. Each service owns one hue so the video has variety
 * while the black/white/type system stays constant. Ordered to avoid two
 * neighbouring scenes sharing a family.
 */
export const ACCENTS = {
  photo: "#FF7A45",
  video: "#7C5CFF",
  gifts: "#FF4D8D",
  web: "#2DD4BF",
  verify: "#4DA3FF",
  tools: "#A3E635",
} as const;

export type Accent = (typeof ACCENTS)[keyof typeof ACCENTS];

/** Adds an alpha channel to a #rrggbb hex string. */
export const alpha = (hex: string, a: number): string => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/** Shared type scale, in px against a 1920x1080 canvas. */
export const TYPE = {
  eyebrow: 26,
  headline: 132,
  headlineSm: 104,
  body: 34,
  caption: 22,
  wordmark: 210,
} as const;
