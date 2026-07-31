/**
 * Aspect-ratio-aware layout.
 *
 * The same scene files render both the 16:9 cut and the 9:16 TikTok cut. Rather
 * than forking the scenes, each one asks `useLayout()` what shape it is being
 * rendered into and adjusts. That means a copy edit or an animation tweak lands
 * in both versions at once.
 */

import { useVideoConfig } from "remotion";

export type Layout = {
  isVertical: boolean;
  width: number;
  height: number;
  /** Horizontal page margin. */
  pad: number;
  /**
   * Vertical space to keep clear of TikTok's own interface. The bottom strip
   * holds the caption, username and action buttons; the top holds the
   * For You / Following tabs. Content inside these bands gets covered on a
   * real phone, so the layout keeps its type and visuals out of them.
   */
  safeTop: number;
  safeBottom: number;
  type: {
    eyebrow: number;
    headline: number;
    body: number;
    caption: number;
    wordmark: number;
    ctaHeadline: number;
    ghostNumeral: number;
  };
  /** Scene visuals are authored at ~740x540; this nudges them per format. */
  visualScale: number;
};

export const useLayout = (): Layout => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  if (isVertical) {
    return {
      isVertical,
      width,
      height,
      pad: 64,
      safeTop: 150,
      safeBottom: 310,
      type: {
        eyebrow: 30,
        headline: 124,
        body: 40,
        caption: 26,
        wordmark: 168,
        ctaHeadline: 104,
        ghostNumeral: 560,
      },
      visualScale: 1.22,
    };
  }

  return {
    isVertical,
    width,
    height,
    pad: 110,
    safeTop: 0,
    safeBottom: 0,
    type: {
      eyebrow: 26,
      headline: 132,
      body: 34,
      caption: 22,
      wordmark: 210,
      ctaHeadline: 112,
      ghostNumeral: 760,
    },
    visualScale: 1,
  };
};
