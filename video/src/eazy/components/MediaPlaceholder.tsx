/**
 * A drop-in slot for real client photography.
 *
 * Until you supply a `src` it draws a labelled placeholder tile, so the video
 * renders end-to-end with nothing missing. To use a real image, put the file in
 * `public/` and pass `staticFile("your-photo.jpg")`.
 */

import React from "react";
import { Img } from "remotion";
import { alpha, COLORS, FONTS } from "../theme";

export const MediaPlaceholder: React.FC<{
  /** 👉 e.g. staticFile("before.jpg") — null shows the placeholder. */
  src?: string | null;
  label?: string;
  accent: string;
  width: number | string;
  height: number | string;
  radius?: number;
  /** Tints the placeholder so stacked tiles read as different images. */
  seed?: number;
  /** Off for tiles sitting behind others, where the dashed edge reads as a stray line. */
  dashed?: boolean;
  style?: React.CSSProperties;
}> = ({
  src = null,
  label = "YOUR PHOTO",
  accent,
  width,
  height,
  radius = 22,
  seed = 0,
  dashed = true,
  style,
}) => {
  const base: React.CSSProperties = {
    width,
    height,
    borderRadius: radius,
    overflow: "hidden",
    ...style,
  };

  if (src) {
    return (
      <div style={base}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }

  const hue = 210 + seed * 34;

  return (
    <div
      style={{
        ...base,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(140deg, hsl(${hue} 30% 22%) 0%, hsl(${hue + 30} 26% 13%) 100%)`,
        border: dashed ? `2px dashed ${alpha(accent, 0.55)}` : `1px solid ${alpha(accent, 0.2)}`,
      }}
    >
      {/* Mountains-and-sun glyph so the tile reads as "image" at a glance */}
      <svg viewBox="0 0 100 70" style={{ width: "42%", opacity: 0.5 }}>
        <circle cx="72" cy="20" r="8" fill={accent} />
        <path
          d="M6 60 L34 26 L54 50 L66 38 L94 60 Z"
          fill={COLORS.white}
          opacity={0.55}
        />
      </svg>
      <span
        style={{
          position: "absolute",
          bottom: 14,
          fontFamily: FONTS.body,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 2.5,
          color: alpha(COLORS.white, 0.62),
        }}
      >
        {label}
      </span>
    </div>
  );
};
