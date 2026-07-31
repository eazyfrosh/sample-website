/**
 * Scene 03 — Sending gifts abroad.
 *
 * Visual: a wireframe globe spins up, two location pins drop, a dashed flight
 * path draws between them, and a gift box flies along that exact bezier before
 * landing with a shockwave and a "DELIVERED" stamp.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { EASE_IN_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

const COPY = SERVICES[2];
const ACCENT = ACCENTS.gifts;

// The flight path, as a quadratic bezier. The gift is positioned by evaluating
// this same curve, so the box always sits exactly on the drawn line.
const P0 = { x: 132, y: 300 };
const P1 = { x: 360, y: 40 };
const P2 = { x: 594, y: 232 };

const bezier = (t: number) => {
  const u = 1 - t;
  return {
    x: u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x,
    y: u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y,
  };
};

/** Tangent angle, so the box banks into the curve like an aircraft. */
const bezierAngle = (t: number) => {
  const u = 1 - t;
  const dx = 2 * u * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * u * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

const Pin: React.FC<{ x: number; y: number; p: number; label: string }> = ({ x, y, p, label }) => (
  <g transform={`translate(${x} ${y})`} opacity={p}>
    {/* Drop-in with a squash at the bottom of the fall */}
    <g transform={`translate(0 ${(1 - p) * -70}) scale(${0.7 + p * 0.3})`}>
      <path
        d="M0 0 C -18 -22 -26 -32 -26 -44 A 26 26 0 1 1 26 -44 C 26 -32 18 -22 0 0 Z"
        fill={ACCENT}
      />
      <circle cx="0" cy="-44" r="10" fill={COLORS.ink} />
    </g>
    <ellipse cx="0" cy="6" rx={20 * p} ry={5 * p} fill={alpha(COLORS.ink, 0.6)} />
    <text
      x="0"
      y="34"
      textAnchor="middle"
      fill={COLORS.mist}
      fontSize="17"
      fontWeight="700"
      letterSpacing="2"
      fontFamily={FONTS.body}
    >
      {label}
    </text>
  </g>
);

const GiftsVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();

  const globe = useEnter(12, SPRING.smooth);
  const pinA = useEnter(26, SPRING.bouncy);
  const pinB = useEnter(32, SPRING.bouncy);

  const draw = useRamp(38, 96, EASE_IN_OUT);
  const fly = useRamp(44, 104, EASE_IN_OUT);
  const land = useRamp(104, 138);
  const stamp = useEnter(106, SPRING.bouncy);

  const gift = bezier(fly);
  const bank = bezierAngle(fly) * 0.35;
  /** 0 -> 1 over the final stretch of the flight: the "delivered" hand-off. */
  const arrive = Math.max(0, Math.min(1, (fly - 0.9) / 0.1));

  // Globe rotation: meridian ellipses whose rx oscillates reads as a spin
  // without needing a 3D transform.
  const spin = frame * 1.6;

  return (
    <div style={{ position: "relative", width: 740, height: 540 }}>
      <svg viewBox="0 0 740 540" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Globe */}
        <g transform="translate(370 330)" opacity={globe * 0.95}>
          <circle r={158 * globe} fill={alpha(ACCENT, 0.07)} stroke={alpha(ACCENT, 0.4)} strokeWidth="2" />
          {/* Latitudes */}
          {[-96, -50, 0, 50, 96].map((y, i) => {
            const rx = Math.sqrt(Math.max(0, 158 * 158 - y * y));
            return (
              <ellipse
                key={i}
                cy={y}
                rx={rx * globe}
                ry={Math.max(6, rx * 0.22) * globe}
                fill="none"
                stroke={alpha(COLORS.white, 0.16)}
                strokeWidth="1.5"
              />
            );
          })}
          {/* Meridians — rx cycles to fake rotation */}
          {[0, 1, 2, 3].map((i) => {
            const phase = ((spin + i * 45) * Math.PI) / 180;
            const rx = Math.abs(Math.cos(phase)) * 158;
            return (
              <ellipse
                key={i}
                rx={rx * globe}
                ry={158 * globe}
                fill="none"
                stroke={alpha(COLORS.white, 0.16)}
                strokeWidth="1.5"
              />
            );
          })}
        </g>

        {/*
          Flight path. The visible stroke is permanently dashed, so it can't
          also use stroke-dash to animate its reveal. Instead a solid stroke of
          the same path acts as a mask and *that* is drawn with the
          pathLength=1 trick — giving a dashed line that draws on progressively.
        */}
        <defs>
          <mask id="pathReveal">
            <path
              d={`M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
              fill="none"
              stroke="white"
              strokeWidth="14"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - draw}
            />
          </mask>
        </defs>
        <path
          d={`M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
          fill="none"
          stroke={ACCENT}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 9"
          mask="url(#pathReveal)"
        />

        <Pin x={P0.x} y={P0.y} p={pinA} label="YOU" />
        <Pin x={P2.x} y={P2.y} p={pinB} label="THEM" />

        {/* Landing shockwave */}
        {land > 0 ? (
          <circle
            cx={P2.x}
            cy={P2.y}
            r={10 + land * 90}
            fill="none"
            stroke={alpha(ACCENT, 1 - land)}
            strokeWidth="3"
          />
        ) : null}

        {/*
          Gift box, riding the curve. The 26px lift is exactly half the box
          height, so it sits *on* the dashed line rather than centred over it.
          In the last stretch of the flight it shrinks and fades into the
          destination, handing off to the shockwave and the stamp — otherwise it
          would simply park on top of the pin and hide it.
        */}
        <g
          transform={`translate(${gift.x} ${gift.y - 26}) rotate(${bank}) scale(${(0.9 + Math.sin(fly * Math.PI) * 0.25) * (1 - arrive * 0.6)})`}
          opacity={fly > 0.001 ? 1 - arrive : 0}
        >
          <ellipse cy="34" rx="22" ry="6" fill={alpha(COLORS.ink, 0.45)} />
          <rect x="-24" y="-12" width="48" height="38" rx="5" fill={ACCENT} />
          <rect x="-28" y="-26" width="56" height="16" rx="5" fill="#FF7FB0" />
          <rect x="-6" y="-26" width="12" height="52" fill={COLORS.white} opacity="0.92" />
          <circle cx="-11" cy="-30" r="9" fill={COLORS.white} opacity="0.92" />
          <circle cx="11" cy="-30" r="9" fill={COLORS.white} opacity="0.92" />
        </g>

        {/* Trailing sparkles behind the gift */}
        {[0.06, 0.12, 0.19].map((lag, i) => {
          const t = Math.max(0, fly - lag);
          const pt = bezier(t);
          const o = fly > lag + 0.02 ? (1 - lag * 4) * 0.7 : 0;
          return (
            <circle key={i} cx={pt.x} cy={pt.y} r={5 - i} fill={alpha(ACCENT, o)} />
          );
        })}
      </svg>

      {/* DELIVERED stamp */}
      <div
        style={{
          position: "absolute",
          right: 26,
          top: 330,
          transform: `scale(${stamp}) rotate(${-8 + (1 - stamp) * 20}deg)`,
          opacity: stamp,
          padding: "10px 20px",
          borderRadius: 10,
          border: `3px solid ${ACCENT}`,
          color: ACCENT,
          fontFamily: FONTS.display,
          fontSize: 24,
          letterSpacing: 3,
          background: alpha(COLORS.ink, 0.75),
        }}
      >
        DELIVERED
      </div>

      {/* Floating hearts. Drawn rather than emoji: the emoji renders in its own
          fixed colours, which reads as muddy brown against this palette. */}
      {[0, 1, 2].map((i) => {
        const p = springAt(112 + i * 6, SPRING.smooth);
        const size = 22 + i * 7;
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="-16 -18 32 36"
            style={{
              position: "absolute",
              left: 556 + i * 40,
              top: 190 - p * (70 + i * 26),
              opacity: p * (1 - p * 0.5),
            }}
          >
            <path
              d="M0 12 C -9 2 -14 -5 -14 -10 A 7.5 7.5 0 0 1 0 -13 A 7.5 7.5 0 0 1 14 -10 C 14 -5 9 2 0 12 Z"
              fill={ACCENT}
            />
          </svg>
        );
      })}
    </div>
  );
};

export const Gifts: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
  >
    <GiftsVisual />
  </SceneFrame>
);
