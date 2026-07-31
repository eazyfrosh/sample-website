/**
 * ✏️ EDIT ME FIRST.
 *
 * Every piece of real-world content in the video comes from this file: the
 * business name, the copy on each scene, and the contact details in the
 * closing card. Nothing here is animation logic — it is safe to edit freely.
 */

import { staticFile } from "remotion";

export const BRAND = {
  name: "EAZY",
  nameAccent: "DESIGN",
  tagline: "Creative services, made eazy",

  /**
   * 👉 LOGO PLACEHOLDER.
   *
   * Leave as `null` to use the built-in "E" monogram mark.
   * To use your own logo: drop the file into `public/` (e.g. `public/logo.png`,
   * transparent PNG or SVG, ideally square and at least 512x512) and set:
   *
   *     logoSrc: staticFile("logo.png"),
   *
   * `staticFile` is imported above and already wired up.
   */
  logoSrc: null as string | null,
} as const;

/** Silences the unused-import warning while `logoSrc` is still null. */
void staticFile;

/**
 * 👉 CONTACT PLACEHOLDERS — replace with your real handles before rendering.
 * The closing scene lays these out automatically; add or remove rows freely.
 */
export const CONTACT = [
  { label: "Instagram", value: "@eazydesign" },
  { label: "WhatsApp", value: "+000 000 0000" },
  { label: "Email", value: "hello@eazydesign.com" },
  { label: "Web", value: "eazydesign.com" },
] as const;

export const CTA = {
  kicker: "Ready when you are",
  headline: "Let's build\nsomething eazy",
} as const;

/**
 * Copy for the six service scenes. `id` maps to the accent colour in theme.ts
 * and to the scene component in scenes/.
 */
export const SERVICES = [
  {
    id: "photo",
    index: "01",
    eyebrow: "Service 01",
    headline: ["PHOTO", "EDITING"],
    description:
      "Retouching, colour grading and clean-ups that make every shot pop.",
  },
  {
    id: "video",
    index: "02",
    eyebrow: "Service 02",
    headline: ["VIDEO", "EDITING"],
    description:
      "Cuts, transitions and sound that hold attention from frame one.",
  },
  {
    id: "gifts",
    index: "03",
    eyebrow: "Service 03",
    headline: ["GIFTS", "DELIVERED"],
    description:
      "Send love to family and friends abroad — we handle the rest.",
  },
  {
    id: "web",
    index: "04",
    eyebrow: "Service 04",
    headline: ["WEBSITE", "DESIGN"],
    description:
      "Fast, modern sites that turn visitors into paying customers.",
  },
  {
    id: "verify",
    index: "05",
    eyebrow: "Service 05",
    headline: ["GET", "VERIFIED"],
    description:
      "Guidance and support to get your profile the badge it deserves.",
  },
  {
    id: "tools",
    index: "06",
    eyebrow: "Service 06",
    headline: ["SHARP", "TOOLS"],
    description:
      "Templates, presets and kits that make the hustle move faster.",
  },
] as const;

export const TOTAL_SERVICES = SERVICES.length;
