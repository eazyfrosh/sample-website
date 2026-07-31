/**
 * The Eazy Design mark.
 *
 * Renders your real logo if `BRAND.logoSrc` is set in brand.ts, and otherwise
 * falls back to a built-in gradient "E" monogram so the video is complete and
 * renderable before you have artwork. Animation is left to the caller — this
 * component only draws.
 */

import React from "react";
import { Img } from "remotion";
import { BRAND } from "../brand";
import { COLORS } from "../theme";

export const LogoMark: React.FC<{ size: number; radius?: number }> = ({
  size,
  radius,
}) => {
  const r = radius ?? size * 0.26;

  // 👉 When BRAND.logoSrc is set, your file is drawn here instead of the monogram.
  if (BRAND.logoSrc) {
    return (
      <Img
        src={BRAND.logoSrc}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: r,
        background: `linear-gradient(135deg, ${COLORS.brandA} 0%, ${COLORS.brandB} 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        boxShadow: `0 ${size * 0.08}px ${size * 0.3}px rgba(124,92,255,0.45)`,
      }}
    >
      {/* Gloss */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 55%)",
        }}
      />
      <svg
        width={size * 0.54}
        height={size * 0.54}
        viewBox="0 0 100 100"
        style={{ position: "relative" }}
      >
        {/* Monogram "E" built from three bars — reads cleanly at any size. */}
        <rect x="18" y="16" width="64" height="16" rx="6" fill={COLORS.white} />
        <rect x="18" y="42" width="46" height="16" rx="6" fill={COLORS.white} />
        <rect x="18" y="68" width="64" height="16" rx="6" fill={COLORS.white} />
      </svg>
    </div>
  );
};
