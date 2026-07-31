/**
 * Scene 05 — Verification badge assistance.
 *
 * Visual: a profile card assembles, follower stats tick upward, then the
 * verified badge lands with a shockwave and its checkmark draws on. Sparkles
 * and a "VERIFIED" chip land last.
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { EASE_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

const COPY = SERVICES[4];
const ACCENT = ACCENTS.verify;

/**
 * The classic scalloped badge: three rounded squares at 0/30/60 degrees union
 * into a twelve-lobed rosette. Far cleaner than hand-writing the arc path.
 */
const BadgeRosette: React.FC<{ r: number; fill: string }> = ({ r, fill }) => (
  <g>
    {[0, 30, 60].map((a) => (
      <rect
        key={a}
        x={-r}
        y={-r}
        width={r * 2}
        height={r * 2}
        rx={r * 0.42}
        fill={fill}
        transform={`rotate(${a})`}
      />
    ))}
  </g>
);

const STATS = [
  { label: "FOLLOWERS", to: 128400 },
  { label: "POSTS", to: 842 },
  { label: "REACH", to: 2100000 },
];

const short = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(Math.round(n));
};

const VerifyVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();

  const card = useEnter(14, SPRING.snappy);
  const avatar = useEnter(22, SPRING.bouncy);
  const badge = useEnter(54, SPRING.bouncy);
  const wave = useRamp(58, 104);
  const check = useRamp(66, 94);
  const chip = useEnter(98, SPRING.bouncy);

  const count = interpolate(frame, [38, 132], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", width: 700, height: 540 }}>
      {/* Profile card */}
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 90,
          width: 560,
          padding: 34,
          borderRadius: 26,
          background: alpha(COLORS.surface, 0.94),
          border: `1px solid ${COLORS.lineHi}`,
          boxShadow: "0 44px 100px rgba(0,0,0,0.6)",
          opacity: card,
          transform: `translateY(${(1 - card) * 44}px) scale(${0.92 + card * 0.08})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* Avatar */}
          <div style={{ transform: `scale(${avatar})`, flexShrink: 0 }}>
            <MediaPlaceholder
              accent={ACCENT}
              width={112}
              height={112}
              radius={999}
              seed={2}
              label=""
              style={{ border: `3px solid ${alpha(ACCENT, 0.7)}` }}
            />
          </div>

          <div style={{ flex: 1 }}>
            {/* Name + inline badge slot */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div
                style={{
                  height: 20,
                  width: 190 * springAt(28, SPRING.snappy),
                  borderRadius: 6,
                  background: COLORS.white,
                  opacity: 0.92,
                }}
              />
              <svg width="30" height="30" viewBox="-24 -24 48 48" style={{ opacity: badge }}>
                <g transform={`scale(${badge})`}>
                  <BadgeRosette r={20} fill={ACCENT} />
                  <path
                    d="M-9 1 L-3 7 L9 -6"
                    fill="none"
                    stroke={COLORS.white}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - check}
                  />
                </g>
              </svg>
            </div>
            {/* Handle */}
            <div
              style={{
                height: 12,
                width: 130 * springAt(32, SPRING.snappy),
                borderRadius: 5,
                background: COLORS.lineHi,
              }}
            />
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
          {STATS.map((s, i) => {
            const p = springAt(38 + i * 5, SPRING.snappy);
            return (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  padding: "14px 16px",
                  borderRadius: 14,
                  background: COLORS.surfaceHi,
                  border: `1px solid ${COLORS.line}`,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 24}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 30,
                    color: COLORS.white,
                    lineHeight: 1.1,
                  }}
                >
                  {short(s.to * count)}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: COLORS.mist,
                    marginTop: 4,
                  }}
                >
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hero badge — the payoff */}
      <div
        style={{
          position: "absolute",
          right: 8,
          top: 6,
          width: 210,
          height: 210,
        }}
      >
        <svg viewBox="-110 -110 220 220" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {/* Shockwave */}
          {wave > 0 && wave < 1 ? (
            <circle r={60 + wave * 110} fill="none" stroke={alpha(ACCENT, 1 - wave)} strokeWidth="4" />
          ) : null}
          <g transform={`scale(${badge}) rotate(${(1 - badge) * -50})`}>
            <BadgeRosette r={86} fill={ACCENT} />
            <BadgeRosette r={74} fill={alpha(COLORS.white, 0.14)} />
            <path
              d="M-36 4 L-12 28 L38 -26"
              fill="none"
              stroke={COLORS.white}
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - check}
            />
          </g>
        </svg>
      </div>

      {/* Sparkles around the badge */}
      {[
        { x: 470, y: 40, d: 96 },
        { x: 660, y: 150, d: 102 },
        { x: 508, y: 196, d: 108 },
      ].map((s, i) => {
        const p = springAt(s.d, SPRING.bouncy);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              fontSize: 26 + i * 4,
              opacity: p * (1 - Math.max(0, (frame - 140) / 20)),
              transform: `scale(${p}) rotate(${(1 - p) * 90}deg)`,
            }}
          >
            {"✦"}
          </div>
        );
      })}

      {/* VERIFIED chip */}
      <div
        style={{
          position: "absolute",
          left: 30,
          bottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 22px",
          borderRadius: 999,
          background: alpha(ACCENT, 0.16),
          border: `2px solid ${ACCENT}`,
          opacity: chip,
          transform: `translateY(${(1 - chip) * 26}px) scale(${0.9 + chip * 0.1})`,
        }}
      >
        <svg width="20" height="20" viewBox="-24 -24 48 48">
          <BadgeRosette r={20} fill={ACCENT} />
          <path d="M-9 1 L-3 7 L9 -6" fill="none" stroke={COLORS.white} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 20,
            letterSpacing: 3,
            color: COLORS.white,
          }}
        >
          VERIFIED
        </span>
      </div>
    </div>
  );
};

export const Verification: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
  >
    <VerifyVisual />
  </SceneFrame>
);
