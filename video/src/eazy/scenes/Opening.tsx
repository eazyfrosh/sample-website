/**
 * Scene 00 — logo + wordmark reveal.
 *
 * Choreography (frames):
 *   0-14  three accent bars wipe across a black frame
 *   6     logo mark springs in, over-rotating slightly, with a shockwave ring
 *   16    "EAZY" rises out of its mask, character by character
 *   24    "DESIGN" follows in cyan
 *   40    underline sweeps out from the centre
 *   46    tagline fades up, word by word
 *   100+  everything drifts up a touch as the transition takes over
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Backdrop } from "../components/Backdrop";
import { LogoMark } from "../components/LogoMark";
import { BRAND } from "../brand";
import { alpha, COLORS, FONTS } from "../theme";
import { useLayout } from "../layout";
import { EASE_OUT, SPRING, useEnter, useRamp } from "../anim";

const BARS = [COLORS.brandA, COLORS.brandB, "#FF4D8D"];

export const Opening: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const L = useLayout();

  const logo = useEnter(6, SPRING.bouncy);
  const ring = useRamp(10, 46);
  const underline = useRamp(40, 66);
  const tagline = useEnter(46, SPRING.smooth);

  // Whole-composition push-in, plus a lift on the way out.
  const push = interpolate(frame, [0, duration], [1.06, 1], {
    easing: EASE_OUT,
    extrapolateRight: "clamp",
  });
  const exitLift = interpolate(frame, [duration - 24, duration], [0, -40], {
    easing: EASE_OUT,
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, fontFamily: FONTS.body }}>
      <Backdrop accent={COLORS.brandA} duration={duration} />

      {/* Opening bar wipes */}
      <AbsoluteFill>
        {BARS.map((c, i) => {
          const inP = interpolate(frame, [i * 3, 14 + i * 3], [0, 1], {
            easing: EASE_OUT,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const outP = interpolate(frame, [18 + i * 3, 34 + i * 3], [0, 1], {
            easing: EASE_OUT,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                // Spread across whichever canvas height we're in.
                top: L.height * 0.28 + i * (L.height * 0.176),
                height: L.isVertical ? 150 : 120,
                background: c,
                // Wipe in from the left, then off to the right.
                clipPath: `inset(0 ${(1 - inP) * 100}% 0 ${outP * 100}%)`,
                opacity: 0.9,
              }}
            />
          );
        })}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${push}) translateY(${exitLift}px)`,
        }}
      >
        {/* Logo + shockwave */}
        <div style={{ position: "relative", marginBottom: 54 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              margin: "auto",
              width: 150,
              height: 150,
              borderRadius: "50%",
              border: `3px solid ${alpha(COLORS.brandB, 1 - ring)}`,
              transform: `scale(${1 + ring * 3.2})`,
            }}
          />
          <div
            style={{
              transform: `scale(${logo}) rotate(${(1 - logo) * -35}deg)`,
              transformOrigin: "center",
            }}
          >
            <LogoMark size={150} />
          </div>
        </div>

        {/* Wordmark. Side by side in 16:9; stacked in 9:16, where
            "EAZY DESIGN" on one line would not fit the 1080px width. */}
        <div
          style={{
            display: "flex",
            flexDirection: L.isVertical ? "column" : "row",
            alignItems: L.isVertical ? "center" : "baseline",
            gap: L.isVertical ? 0 : 30,
          }}
        >
          <AnimatedText
            text={BRAND.name}
            delay={16}
            stagger={2.5}
            config={SPRING.heavy}
            style={{
              fontFamily: FONTS.display,
              fontSize: L.type.wordmark,
              lineHeight: 1,
              letterSpacing: -6,
              color: COLORS.white,
            }}
          />
          <AnimatedText
            text={BRAND.nameAccent}
            delay={24}
            stagger={2.5}
            config={SPRING.heavy}
            style={{
              fontFamily: FONTS.display,
              fontSize: L.type.wordmark,
              lineHeight: 1,
              letterSpacing: -6,
              color: COLORS.brandB,
            }}
          />
        </div>

        {/* Underline sweep — grows out from the centre */}
        <div
          style={{
            width: L.isVertical ? 620 : 760,
            height: 6,
            borderRadius: 4,
            marginTop: 30,
            background: `linear-gradient(90deg, ${COLORS.brandA}, ${COLORS.brandB})`,
            transform: `scaleX(${underline})`,
            boxShadow: `0 0 26px ${alpha(COLORS.brandB, 0.7)}`,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            marginTop: 40,
            opacity: tagline,
            transform: `translateY(${(1 - tagline) * 26}px)`,
          }}
        >
          <AnimatedText
            text={BRAND.tagline.toUpperCase()}
            split="word"
            delay={48}
            stagger={2}
            tilt={false}
            config={SPRING.smooth}
            lineStyle={{ justifyContent: "center" }}
            style={{
              fontSize: L.type.eyebrow,
              fontWeight: 700,
              letterSpacing: L.isVertical ? 6 : 9,
              color: COLORS.mist,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
