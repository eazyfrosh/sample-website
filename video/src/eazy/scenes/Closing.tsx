/**
 * Closing scene — call to action.
 *
 * All the text here comes from CTA and CONTACT in brand.ts, so this scene needs
 * no edits when you swap in real handles. Contact rows are generated from the
 * array, and the layout absorbs however many you list.
 */

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Backdrop } from "../components/Backdrop";
import { LogoMark } from "../components/LogoMark";
import { BRAND, CONTACT, CTA } from "../brand";
import { alpha, COLORS, FONTS } from "../theme";
import { useLayout } from "../layout";
import { EASE_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

export const Closing: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();
  const L = useLayout();

  const logo = useEnter(6, SPRING.bouncy);
  const kicker = useEnter(20, SPRING.smooth);
  const rule = useRamp(56, 84);
  const button = useEnter(84, SPRING.bouncy);

  // Slow settle: starts a touch large and eases down, the opposite of the
  // opening's push-in, so the video feels like it closes rather than stops.
  const settle = interpolate(frame, [0, 70], [1.05, 1], {
    easing: EASE_OUT,
    extrapolateRight: "clamp",
  });

  const glow = 0.5 + Math.sin(frame / 12) * 0.5;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, fontFamily: FONTS.body }}>
      <Backdrop accent={COLORS.brandB} duration={duration} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: L.isVertical ? `${L.safeTop}px ${L.pad}px ${L.safeBottom}px` : "0 120px",
          transform: `scale(${settle})`,
        }}
      >
        {/* Mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 34 }}>
          <div style={{ transform: `scale(${logo}) rotate(${(1 - logo) * 30}deg)` }}>
            <LogoMark size={L.isVertical ? 84 : 76} />
          </div>
          <AnimatedText
            text={`${BRAND.name} ${BRAND.nameAccent}`}
            delay={12}
            stagger={1.8}
            config={SPRING.heavy}
            style={{
              fontFamily: FONTS.display,
              fontSize: L.isVertical ? 64 : 62,
              letterSpacing: -1,
              color: COLORS.white,
            }}
          />
        </div>

        {/* Kicker */}
        <div
          style={{
            opacity: kicker,
            transform: `translateY(${(1 - kicker) * 18}px)`,
            fontSize: L.type.eyebrow,
            fontWeight: 700,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: COLORS.brandB,
            marginBottom: 22,
          }}
        >
          {CTA.kicker}
        </div>

        {/* CTA headline */}
        <AnimatedText
          text={CTA.headline}
          delay={26}
          stagger={1.8}
          config={SPRING.snappy}
          lineStyle={{ justifyContent: "center" }}
          style={{
            fontFamily: FONTS.display,
            fontSize: L.type.ctaHeadline,
            lineHeight: 0.98,
            letterSpacing: -3,
            color: COLORS.white,
            textAlign: "center",
          }}
        />

        {/* Divider */}
        <div
          style={{
            width: L.isVertical ? 560 : 620,
            height: 3,
            marginTop: 46,
            marginBottom: 40,
            background: `linear-gradient(90deg, transparent, ${COLORS.brandB}, transparent)`,
            transform: `scaleX(${rule})`,
          }}
        />

        {/* 👉 Contact rows — edit CONTACT in brand.ts.
            One row in 16:9; a two-column grid in 9:16, where four entries
            side by side would overflow the 1080px width. */}
        <div
          style={
            L.isVertical
              ? {
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "34px 20px",
                  width: "100%",
                }
              : { display: "flex", gap: 0, alignItems: "stretch" }
          }
        >
          {CONTACT.map((c, i) => {
            const p = springAt(60 + i * 5, SPRING.snappy);
            return (
              <div
                key={c.label}
                style={{
                  padding: L.isVertical ? 0 : "0 34px",
                  borderLeft:
                    L.isVertical || i === 0 ? "none" : `1px solid ${COLORS.line}`,
                  textAlign: "center",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 26}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 3,
                    color: COLORS.mist,
                    marginBottom: 9,
                  }}
                >
                  {c.label.toUpperCase()}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: L.isVertical ? 32 : 27,
                    color: COLORS.white,
                  }}
                >
                  {c.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA button */}
        <div
          style={{
            marginTop: L.isVertical ? 56 : 52,
            padding: "22px 54px",
            borderRadius: 999,
            background: `linear-gradient(120deg, ${COLORS.brandA}, ${COLORS.brandB})`,
            fontFamily: FONTS.display,
            fontSize: 28,
            letterSpacing: 3,
            color: COLORS.white,
            opacity: button,
            transform: `scale(${0.86 + button * 0.14})`,
            boxShadow: `0 0 ${30 + glow * 40}px ${alpha(COLORS.brandB, 0.55)}`,
          }}
        >
          GET IN TOUCH
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
