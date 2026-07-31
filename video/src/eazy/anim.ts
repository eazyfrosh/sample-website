/**
 * Animation primitives shared by every scene.
 *
 * The house style: springs for anything that *arrives* (they overshoot slightly,
 * which reads as "energetic"), and eased interpolate() for anything that
 * *sweeps* or *drifts* (wipes, parallax, progress bars) where an overshoot
 * would look like a mistake.
 */

import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** Spring presets. Lower damping = more bounce; higher stiffness = faster. */
export const SPRING = {
  /** Default arrival: fast, one small overshoot. */
  snappy: { damping: 16, mass: 0.6, stiffness: 120 },
  /** For big elements where bounce would feel cheap. */
  smooth: { damping: 200, mass: 1, stiffness: 100 },
  /** Playful — badges, icons, small pops. */
  bouncy: { damping: 11, mass: 0.7, stiffness: 140 },
  /** Slow, weighty reveals (wordmarks). */
  heavy: { damping: 26, mass: 1.6, stiffness: 90 },
} as const;

/** Standard "ease out" for sweeps. Matches the After Effects default-ish feel. */
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/**
 * A 0 -> 1 spring that starts `delay` frames into the current sequence.
 * This is the workhorse for entrances.
 */
export const useEnter = (
  delay = 0,
  config: (typeof SPRING)[keyof typeof SPRING] = SPRING.snappy,
  durationInFrames?: number,
): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame, fps, delay, config, durationInFrames });
};

/**
 * Returns a `spring at delay` function.
 *
 * Use this instead of `useEnter` whenever you animate a *list* — calling a hook
 * inside `.map()` breaks the rules of hooks, but calling the function this
 * returns is fine, because the hooks all ran once, here.
 */
export const useSpringAt = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    delay: number,
    config: (typeof SPRING)[keyof typeof SPRING] = SPRING.snappy,
  ): number => spring({ frame, fps, delay, config });
};

/**
 * Same idea for eased ramps inside lists.
 */
export const useRampAt = () => {
  const frame = useCurrentFrame();
  return (from: number, to: number, easing = EASE_OUT): number =>
    interpolate(frame, [from, to], [0, 1], {
      easing,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
};

/**
 * Linear 0 -> 1 across the scene, for parallax and progress bars.
 * `duration` is the scene's own length (passed down as a prop, not read from
 * the composition, so scenes stay independently previewable).
 */
export const useProgress = (duration: number): number => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

/**
 * Eased 0 -> 1 ramp between two frames. The building block for wipes, path
 * draws and anything that shouldn't overshoot.
 */
export const useRamp = (
  from: number,
  to: number,
  easing = EASE_OUT,
): number => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

/**
 * Parallax drift: layers further "back" get a smaller `depth` and move less,
 * which sells the sense of a 3D stack on a flat canvas.
 */
export const parallax = (
  progress: number,
  depth: number,
  axis: "x" | "y" = "x",
): string => {
  const shift = (progress - 0.5) * depth;
  return axis === "x" ? `translateX(${shift}px)` : `translateY(${shift}px)`;
};

/**
 * Stagger helper: the delay for item `i` in a list, with an optional base
 * offset. Keeping this in one place means every stagger in the video shares
 * the same rhythm.
 */
export const stagger = (i: number, step = 3, base = 0): number => base + i * step;
