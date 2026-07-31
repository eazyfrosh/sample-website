/**
 * The layered background every scene sits on.
 *
 * Four depths, each drifting at a different rate, which is what produces the
 * parallax: grid (furthest, barely moves) -> glow blobs -> accent sweep ->
 * vignette + grain (locked to camera).
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { alpha, COLORS } from "../theme";
import { useProgress } from "../anim";

/**
 * Film grain.
 *
 * Deliberately an inline <svg> rather than a CSS background-image: Remotion
 * doesn't wait for CSS-loaded images before capturing a frame, which shows up
 * as grain flickering on and off between frames. Inline SVG is part of the DOM,
 * so it is always there when the frame is captured. The turbulence is generated
 * once into a small tile and then repeated by <pattern>, so it stays cheap.
 */
const Grain: React.FC = () => (
  <AbsoluteFill style={{ opacity: 0.035, mixBlendMode: "overlay" }}>
    <svg width="100%" height="100%">
      <defs>
        <filter id="eazy-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
        </filter>
        <pattern id="eazy-grain-tile" width="180" height="180" patternUnits="userSpaceOnUse">
          <rect width="180" height="180" filter="url(#eazy-grain)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#eazy-grain-tile)" />
    </svg>
  </AbsoluteFill>
);

export const Backdrop: React.FC<{
  accent: string;
  duration: number;
  /** Nudges the glow placement so consecutive scenes don't look identical. */
  variant?: number;
}> = ({ accent, duration, variant = 0 }) => {
  const p = useProgress(duration);

  // Each layer gets its own drift distance -> parallax.
  const gridShift = p * 40;
  const blobShift = p * 130;
  const sweepShift = p * 220;

  const flip = variant % 2 === 0 ? 1 : -1;

  return (
    <AbsoluteFill>
      {/* Base */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 120% at 50% 0%, ${COLORS.ink2} 0%, ${COLORS.ink} 60%)`,
        }}
      />

      {/* Furthest layer: technical grid */}
      <AbsoluteFill
        style={{
          transform: `translate(${-gridShift}px, ${-gridShift * 0.35}px)`,
          backgroundImage: `linear-gradient(${COLORS.line} 1px, transparent 1px),
                            linear-gradient(90deg, ${COLORS.line} 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
          opacity: 0.35,
          maskImage: "radial-gradient(90% 80% at 50% 50%, black 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(90% 80% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      {/* Mid layer: accent glow */}
      <AbsoluteFill
        style={{
          transform: `translate(${blobShift * flip}px, ${-blobShift * 0.3}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 1100,
            height: 1100,
            left: variant % 2 === 0 ? -220 : 1040,
            top: -260,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${alpha(accent, 0.5)} 0%, ${alpha(accent, 0)} 62%)`,
            filter: "blur(30px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 900,
            height: 900,
            right: variant % 2 === 0 ? -180 : 980,
            bottom: -380,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${alpha(COLORS.brandA, 0.34)} 0%, ${alpha(COLORS.brandA, 0)} 65%)`,
            filter: "blur(40px)",
          }}
        />
      </AbsoluteFill>

      {/* Near layer: a soft diagonal accent sweep */}
      <AbsoluteFill
        style={{
          transform: `translateX(${sweepShift * -flip}px) rotate(-18deg) scale(1.6)`,
          background: `linear-gradient(90deg, transparent 0%, ${alpha(accent, 0.1)} 45%, transparent 70%)`,
          opacity: 0.9,
        }}
      />

      {/* Locked to camera: vignette + grain */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(100% 100% at 50% 45%, transparent 45%, rgba(0,0,0,0.72) 100%)",
        }}
      />
      <Grain />
    </AbsoluteFill>
  );
};
