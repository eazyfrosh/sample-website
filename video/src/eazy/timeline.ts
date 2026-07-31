/**
 * Timing for the whole promo, in frames at 30fps.
 *
 * Scene lengths live here so you can retime the video without touching any
 * scene component. `TOTAL_FRAMES` is fed straight into <Composition durationInFrames>
 * in Root.tsx, so it stays correct automatically when you change these numbers.
 */

export const FPS = 30;

export const DURATIONS = {
  opening: 120, // 4.0s
  service: 165, // 5.5s each — the brief asked for 5-8s per service
  closing: 150, // 5.0s
} as const;

/**
 * Frames of overlap between two scenes. Transitions *consume* time: a 20-frame
 * transition means the outgoing and incoming scenes share 20 frames, so the
 * total is shorter than the sum of the parts.
 */
export const TRANSITION_FRAMES = 20;

export const SERVICE_COUNT = 6;

/** opening + 6 services + closing = 8 scenes, so 7 joins between them. */
const TRANSITION_COUNT = SERVICE_COUNT + 1;

const RAW_FRAMES =
  DURATIONS.opening + DURATIONS.service * SERVICE_COUNT + DURATIONS.closing;

export const TOTAL_FRAMES =
  RAW_FRAMES - TRANSITION_FRAMES * TRANSITION_COUNT;

/** ~37.3s — inside the 30-45s target. Handy for logging/README. */
export const TOTAL_SECONDS = TOTAL_FRAMES / FPS;
