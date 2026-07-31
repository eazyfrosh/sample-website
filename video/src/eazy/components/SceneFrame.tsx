/**
 * Shared chrome + layout for the six service scenes.
 *
 * Every service scene renders <SceneFrame> and passes its bespoke visual as
 * children. That keeps the six scene files small and focused on their own
 * artwork, while the branding, type layout, entrance choreography and parallax
 * stay identical across all of them.
 *
 * This component is also the one place that knows about aspect ratio. In 16:9
 * the text and visual sit side by side; in 9:16 they stack, the type scale
 * grows, and everything is kept inside TikTok's safe area. The scenes
 * themselves stay format-agnostic.
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop } from "./Backdrop";
import { LogoMark } from "./LogoMark";
import { AnimatedText } from "./AnimatedText";
import { BRAND, TOTAL_SERVICES } from "../brand";
import { alpha, COLORS, FONTS } from "../theme";
import { useLayout } from "../layout";
import { SPRING, useEnter, useProgress, useRamp } from "../anim";

export const SceneFrame: React.FC<{
  accent: string;
  index: string;
  eyebrow: string;
  headline: readonly [string, string];
  description: string;
  duration: number;
  /**
   * 16:9 — flips text and visual sides.
   * 9:16 — puts the visual above the text instead of below.
   * Either way it stops six scenes reading as one slide repeated.
   */
  mirrored?: boolean;
  children: React.ReactNode;
}> = ({
  accent,
  index,
  eyebrow,
  headline,
  description,
  duration,
  mirrored = false,
  children,
}) => {
  const L = useLayout();
  const p = useProgress(duration);

  // Chrome fades in fast and stays.
  const chrome = useEnter(2, SPRING.smooth);
  // Accent rule draws down beside the headline.
  const rule = useRamp(8, 34);
  // Progress bar tracks the scene.
  const bar = useRamp(0, duration);

  // Slow push-in on the whole content block: the camera-move that stops static
  // compositions from feeling dead.
  const push = 1 + p * 0.035;
  const drift = p * 26;

  const visualEnter = useEnter(10, SPRING.snappy);
  const eyebrowIn = useEnter(4, SPRING.smooth);
  const dash = useRamp(4, 26);

  /* ---------------------------------------------------------------- text -- */

  const textBlock = (
    <div
      style={{
        display: "flex",
        gap: L.isVertical ? 26 : 30,
        // Vertical stacks, so the drift reads better on Y than on X.
        transform: L.isVertical
          ? `translateY(${-drift * 0.3}px)`
          : `translateX(${(mirrored ? 1 : -1) * -drift * 0.5}px)`,
        ...(L.isVertical ? {} : { flex: "0 0 44%" }),
      }}
    >
      {/* Accent rule */}
      <div
        style={{
          width: 5,
          borderRadius: 3,
          marginTop: 12,
          alignSelf: "stretch",
          background: `linear-gradient(180deg, ${accent} 0%, ${alpha(accent, 0)} 100%)`,
          transform: `scaleY(${rule})`,
          transformOrigin: "top",
        }}
      />

      <div style={{ flex: 1 }}>
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: L.isVertical ? 20 : 26,
            opacity: eyebrowIn,
          }}
        >
          <div style={{ width: 46 * dash, height: 3, background: accent, borderRadius: 2 }} />
          <span
            style={{
              fontSize: L.type.eyebrow,
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: accent,
            }}
          >
            {eyebrow}
          </span>
        </div>

        {/*
          Headline — two lines, second in accent.

          Each AnimatedText renders an inline-block, so two of them sit side by
          side whenever the column is wide enough to fit both. In 16:9 the
          narrow text column forced the wrap by accident; in 9:16 it does not,
          and "SHARP TOOLS" ran together on one line. Each line therefore gets
          its own block wrapper rather than relying on available width.
        */}
        <div style={{ marginBottom: L.isVertical ? 26 : 34 }}>
          {([
            { text: headline[0], delay: 8, color: COLORS.white },
            { text: headline[1], delay: 16, color: accent },
          ] as const).map((line) => (
            <div key={line.text} style={{ display: "block" }}>
              <AnimatedText
                text={line.text}
                delay={line.delay}
                stagger={2}
                style={{
                  fontFamily: FONTS.display,
                  fontSize: L.type.headline,
                  lineHeight: 0.92,
                  letterSpacing: -3,
                  color: line.color,
                }}
              />
            </div>
          ))}
        </div>

        {/* One-line description — word split, no tilt, calmer than the headline */}
        <AnimatedText
          text={description}
          split="word"
          delay={30}
          stagger={1.6}
          tilt={false}
          config={SPRING.smooth}
          style={{
            fontSize: L.type.body,
            lineHeight: 1.45,
            fontWeight: 500,
            color: COLORS.mist,
            maxWidth: L.isVertical ? 900 : 620,
          }}
        />
      </div>
    </div>
  );

  /* -------------------------------------------------------------- visual -- */

  const visualBlock = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // The text column is left-aligned in vertical, but the visual must be
        // centred — it is scaled from its centre, so a left-aligned one pushes
        // its own left edge off-canvas.
        ...(L.isVertical ? { alignSelf: "center" } : { flex: 1 }),
        transform: L.isVertical
          ? `translateY(${(1 - visualEnter) * 70}px) scale(${(0.9 + visualEnter * 0.1) * L.visualScale})`
          : `translateX(${(mirrored ? -1 : 1) * (1 - visualEnter) * 90}px) scale(${0.9 + visualEnter * 0.1})`,
        opacity: visualEnter,
      }}
    >
      {children}
    </div>
  );

  /* --------------------------------------------------------------- frame -- */

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, fontFamily: FONTS.body }}>
      <Backdrop accent={accent} duration={duration} variant={mirrored ? 1 : 0} />

      {/* Oversized ghost numeral, drifting slowest of everything on screen. */}
      <AbsoluteFill
        style={{
          alignItems: L.isVertical ? "center" : mirrored ? "flex-start" : "flex-end",
          justifyContent: "center",
          transform: L.isVertical
            ? `translateY(${drift * 1.2}px)`
            : `translateX(${(mirrored ? 1 : -1) * drift * 1.6}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: L.type.ghostNumeral,
            lineHeight: 0.8,
            color: "transparent",
            WebkitTextStroke: `2px ${alpha(accent, 0.16)}`,
            opacity: chrome,
            marginRight: L.isVertical ? 0 : mirrored ? 0 : -60,
            marginLeft: L.isVertical ? 0 : mirrored ? -60 : 0,
          }}
        >
          {index}
        </span>
      </AbsoluteFill>

      {/* Persistent brand bar */}
      <AbsoluteFill
        style={{
          padding: L.isVertical ? `${L.safeTop}px ${L.pad}px` : "62px 86px",
          opacity: chrome,
          transform: `translateY(${(1 - chrome) * -20}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <LogoMark size={L.isVertical ? 52 : 44} />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: L.type.caption,
                letterSpacing: 3,
                color: COLORS.white,
              }}
            >
              {BRAND.name} {BRAND.nameAccent}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.body,
              fontWeight: 600,
              fontSize: L.type.caption,
              letterSpacing: 4,
              color: COLORS.mist,
            }}
          >
            <span style={{ color: accent }}>{index}</span>
            {` / 0${TOTAL_SERVICES}`}
          </span>
        </div>
      </AbsoluteFill>

      {/* Content */}
      <AbsoluteFill
        style={
          L.isVertical
            ? {
                display: "flex",
                // `mirrored` lifts the visual above the type on alternating scenes.
                flexDirection: mirrored ? "column-reverse" : "column",
                alignItems: "flex-start",
                justifyContent: "center",
                gap: 86,
                padding: `${L.safeTop + 90}px ${L.pad}px ${L.safeBottom}px`,
                transform: `scale(${push})`,
              }
            : {
                display: "flex",
                flexDirection: mirrored ? "row-reverse" : "row",
                alignItems: "center",
                gap: 90,
                padding: `0 ${L.pad}px`,
                transform: `scale(${push})`,
              }
        }
      >
        {textBlock}
        {visualBlock}
      </AbsoluteFill>

      {/* Scene progress bar — sits above TikTok's UI band in vertical. */}
      <AbsoluteFill style={{ justifyContent: "flex-end" }}>
        <div
          style={{
            height: 4,
            background: COLORS.line,
            margin: L.isVertical
              ? `0 ${L.pad}px ${L.safeBottom - 60}px`
              : "0 86px 58px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${bar * 100}%`,
              background: accent,
              boxShadow: `0 0 18px ${alpha(accent, 0.8)}`,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
