/**
 * Scene 04 — Website design.
 *
 * Visual: a browser window builds itself block by block — chrome, hero, copy,
 * feature cards, CTA — then a cursor glides in and clicks, and a phone slides
 * up to show the same layout responsive.
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { EASE_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

const COPY = SERVICES[3];
const ACCENT = ACCENTS.web;

const WebVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();

  const win = useEnter(12, SPRING.snappy);
  const chrome = useEnter(20, SPRING.smooth);
  const phone = useEnter(96, SPRING.snappy);

  // Cursor glides in, then clicks the CTA. The end point is the GET STARTED
  // button, which sits ~410px down the assembled page.
  const cursorPath = useRamp(64, 96, EASE_OUT);
  const cursorX = interpolate(cursorPath, [0, 1], [470, 128]);
  const cursorY = interpolate(cursorPath, [0, 1], [500, 424]);
  const click = useRamp(98, 106);
  const clickRelease = useRamp(106, 116);
  const pressed = click - clickRelease;

  return (
    <div style={{ position: "relative", width: 740, height: 560 }}>
      {/* Browser window */}
      <div
        style={{
          width: 660,
          borderRadius: 18,
          overflow: "hidden",
          background: COLORS.surface,
          border: `1px solid ${COLORS.lineHi}`,
          boxShadow: "0 46px 100px rgba(0,0,0,0.62)",
          transform: `perspective(1400px) rotateY(${(1 - win) * 16}deg) scale(${0.9 + win * 0.1})`,
          transformOrigin: "left center",
          opacity: win,
        }}
      >
        {/* Chrome bar */}
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 16px",
            background: COLORS.surfaceHi,
            borderBottom: `1px solid ${COLORS.line}`,
            opacity: chrome,
          }}
        >
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
          ))}
          <div
            style={{
              flex: 1,
              height: 22,
              marginLeft: 12,
              borderRadius: 11,
              background: COLORS.ink2,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              fontFamily: FONTS.body,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 1,
              color: COLORS.mist,
            }}
          >
            {/* 👉 Swap for the client's real domain */}
            yourbrand.com
          </div>
        </div>

        {/* Page body */}
        <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Hero */}
          {(() => {
            const p = springAt(28, SPRING.snappy);
            return (
              <div style={{ opacity: p, transform: `translateY(${(1 - p) * 26}px)` }}>
                <MediaPlaceholder
                  accent={ACCENT}
                  width="100%"
                  height={168}
                  seed={1}
                  label="HERO IMAGE"
                  radius={12}
                />
              </div>
            );
          })()}

          {/* Headline + copy lines */}
          {[0, 1].map((i) => {
            const p = springAt(36 + i * 4, SPRING.snappy);
            return (
              <div
                key={i}
                style={{
                  height: i === 0 ? 18 : 10,
                  width: i === 0 ? "62%" : "84%",
                  borderRadius: 6,
                  background: i === 0 ? COLORS.white : COLORS.lineHi,
                  transformOrigin: "left",
                  transform: `scaleX(${p})`,
                  opacity: i === 0 ? 0.92 : 0.7,
                }}
              />
            );
          })}

          {/* Feature cards */}
          <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
            {[0, 1, 2].map((i) => {
              const p = springAt(46 + i * 5, SPRING.bouncy);
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 74,
                    borderRadius: 12,
                    background: COLORS.surfaceHi,
                    border: `1px solid ${COLORS.line}`,
                    padding: 12,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 30}px) scale(${0.92 + p * 0.08})`,
                  }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 8,
                      background: alpha(ACCENT, 0.9),
                      marginBottom: 9,
                    }}
                  />
                  <div style={{ height: 7, width: "72%", borderRadius: 4, background: COLORS.lineHi }} />
                </div>
              );
            })}
          </div>

          {/* CTA button — the thing the cursor clicks */}
          {(() => {
            const p = springAt(58, SPRING.bouncy);
            return (
              <div
                style={{
                  alignSelf: "flex-start",
                  marginTop: 6,
                  padding: "12px 26px",
                  borderRadius: 10,
                  background: ACCENT,
                  color: COLORS.ink,
                  fontFamily: FONTS.body,
                  fontWeight: 800,
                  fontSize: 15,
                  letterSpacing: 1.5,
                  opacity: p,
                  transform: `scale(${(0.9 + p * 0.1) * (1 - pressed * 0.08)})`,
                  boxShadow: `0 0 ${18 + pressed * 30}px ${alpha(ACCENT, 0.55)}`,
                }}
              >
                GET STARTED
              </div>
            );
          })()}
        </div>
      </div>

      {/* Responsive phone */}
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 6,
          width: 152,
          height: 300,
          borderRadius: 24,
          background: COLORS.surface,
          border: `3px solid ${COLORS.lineHi}`,
          boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
          padding: 10,
          opacity: phone,
          transform: `translateY(${(1 - phone) * 70}px) rotate(${(1 - phone) * 8}deg)`,
        }}
      >
        <div
          style={{
            width: 44,
            height: 5,
            borderRadius: 3,
            background: COLORS.lineHi,
            margin: "2px auto 9px",
          }}
        />
        <MediaPlaceholder accent={ACCENT} width="100%" height={92} seed={1} label="" radius={9} />
        <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 10 }}>
          {[0, 1, 2].map((i) => {
            const p = springAt(106 + i * 4, SPRING.snappy);
            return (
              <div
                key={i}
                style={{
                  height: 30,
                  borderRadius: 8,
                  background: COLORS.surfaceHi,
                  border: `1px solid ${COLORS.line}`,
                  opacity: p,
                  transform: `translateX(${(1 - p) * 20}px)`,
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            marginTop: 10,
            height: 26,
            borderRadius: 8,
            background: ACCENT,
            opacity: springAt(120, SPRING.bouncy),
          }}
        />
      </div>

      {/* Cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          opacity: frame > 62 ? 1 : 0,
          transform: `scale(${1 - pressed * 0.18})`,
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))",
        }}
      >
        <svg width="26" height="34" viewBox="0 0 26 34">
          <path d="M2 1 L2 26 L9 20 L13.5 30 L18 28 L13.5 18.5 L22 18 Z" fill={COLORS.white} stroke={COLORS.ink} strokeWidth="1.5" />
        </svg>
        {/* Click ripple */}
        {click > 0 ? (
          <div
            style={{
              position: "absolute",
              left: -14,
              top: -14,
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: `2px solid ${alpha(ACCENT, 1 - click)}`,
              transform: `scale(${0.4 + click * 1.5})`,
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

export const WebDesign: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
    mirrored
  >
    <WebVisual />
  </SceneFrame>
);
