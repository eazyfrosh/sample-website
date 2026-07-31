/**
 * Shared chrome + layout for the six service scenes.
 *
 * Every service scene renders <SceneFrame> and passes its bespoke visual as
 * children. That keeps the six scene files small and focused on their own
 * artwork, while the branding, type layout, entrance choreography and parallax
 * stay identical across all of them.
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop } from "./Backdrop";
import { LogoMark } from "./LogoMark";
import { AnimatedText } from "./AnimatedText";
import { BRAND, TOTAL_SERVICES } from "../brand";
import { alpha, COLORS, FONTS, TYPE } from "../theme";
import { SPRING, useEnter, useProgress, useRamp } from "../anim";

export const SceneFrame: React.FC<{
  accent: string;
  index: string;
  eyebrow: string;
  headline: readonly [string, string];
  description: string;
  duration: number;
  /** Flips text/visual sides so six scenes don't feel like one slide repeated. */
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
  const p = useProgress(duration);

  // Chrome fades in fast and stays.
  const chrome = useEnter(2, SPRING.smooth);
  // Accent rule draws down beside the headline.
  const rule = useRamp(8, 34);
  // Progress bar tracks the scene, minus the frames lost to the transition.
  const bar = useRamp(0, duration);

  // Slow push-in on the whole content block: the camera-move that stops static
  // compositions from feeling dead.
  const push = 1 + p * 0.035;
  const drift = p * 26;

  const visualEnter = useEnter(10, SPRING.snappy);
  const eyebrowIn = useEnter(4, SPRING.smooth);
  const dash = useRamp(4, 26);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, fontFamily: FONTS.body }}>
      <Backdrop accent={accent} duration={duration} variant={mirrored ? 1 : 0} />

      {/* Oversized ghost numeral, drifting slowest of everything on screen. */}
      <AbsoluteFill
        style={{
          alignItems: mirrored ? "flex-start" : "flex-end",
          justifyContent: "center",
          transform: `translateX(${(mirrored ? 1 : -1) * drift * 1.6}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 760,
            lineHeight: 0.8,
            color: "transparent",
            WebkitTextStroke: `2px ${alpha(accent, 0.16)}`,
            opacity: chrome,
            marginRight: mirrored ? 0 : -60,
            marginLeft: mirrored ? -60 : 0,
          }}
        >
          {index}
        </span>
      </AbsoluteFill>

      {/* Persistent brand bar */}
      <AbsoluteFill
        style={{
          padding: "62px 86px",
          opacity: chrome,
          transform: `translateY(${(1 - chrome) * -20}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <LogoMark size={44} />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: TYPE.caption,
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
              fontSize: TYPE.caption,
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
        style={{
          display: "flex",
          flexDirection: mirrored ? "row-reverse" : "row",
          alignItems: "center",
          gap: 90,
          padding: "0 110px",
          transform: `scale(${push})`,
        }}
      >
        {/* Text column */}
        <div
          style={{
            flex: "0 0 44%",
            display: "flex",
            gap: 30,
            transform: `translateX(${(mirrored ? 1 : -1) * -drift * 0.5}px)`,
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
                marginBottom: 26,
                opacity: eyebrowIn,
              }}
            >
              <div
                style={{
                  width: 46 * dash,
                  height: 3,
                  background: accent,
                  borderRadius: 2,
                }}
              />
              <span
                style={{
                  fontSize: TYPE.eyebrow,
                  fontWeight: 700,
                  letterSpacing: 5,
                  textTransform: "uppercase",
                  color: accent,
                }}
              >
                {eyebrow}
              </span>
            </div>

            {/* Headline — two lines, second in accent */}
            <div style={{ marginBottom: 34 }}>
              <AnimatedText
                text={headline[0]}
                delay={8}
                stagger={2}
                style={{
                  fontFamily: FONTS.display,
                  fontSize: TYPE.headline,
                  lineHeight: 0.92,
                  letterSpacing: -3,
                  color: COLORS.white,
                }}
              />
              <AnimatedText
                text={headline[1]}
                delay={16}
                stagger={2}
                style={{
                  fontFamily: FONTS.display,
                  fontSize: TYPE.headline,
                  lineHeight: 0.92,
                  letterSpacing: -3,
                  color: accent,
                }}
              />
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
                fontSize: TYPE.body,
                lineHeight: 1.45,
                fontWeight: 500,
                color: COLORS.mist,
                maxWidth: 620,
              }}
            />
          </div>
        </div>

        {/* Visual column */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateX(${(mirrored ? -1 : 1) * (1 - visualEnter) * 90}px) scale(${0.9 + visualEnter * 0.1})`,
            opacity: visualEnter,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>

      {/* Scene progress bar */}
      <AbsoluteFill style={{ justifyContent: "flex-end" }}>
        <div style={{ height: 4, background: COLORS.line, margin: "0 86px 58px" }}>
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
