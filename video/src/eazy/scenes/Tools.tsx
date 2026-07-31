/**
 * Scene 06 — Sharp tools for hustlers.
 *
 * Visual: a central power hub pulses, then six tool nodes snap into orbit
 * around it, each linked by a connector line that draws outward from the hub.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { SPRING, useEnter, useRampAt, useSpringAt } from "../anim";

const COPY = SERVICES[5];
const ACCENT = ACCENTS.tools;

const CX = 366;
const CY = 264;
const ORBIT = 198;
const TILE = 120;

/** Compact geometric glyphs, all drawn in a -24..24 box so they share a scale. */
const ICONS: Record<string, React.ReactNode> = {
  gear: (
    <>
      <circle r="9" fill="none" stroke="currentColor" strokeWidth="4" />
      {[0, 45, 90, 135].map((a) => (
        <rect key={a} x="-2.5" y="-19" width="5" height="8" rx="2" fill="currentColor" transform={`rotate(${a})`} />
      ))}
      {[180, 225, 270, 315].map((a) => (
        <rect key={a} x="-2.5" y="-19" width="5" height="8" rx="2" fill="currentColor" transform={`rotate(${a})`} />
      ))}
    </>
  ),
  bolt: <path d="M4 -20 L-11 3 L-1 3 L-4 20 L11 -3 L1 -3 Z" fill="currentColor" />,
  chart: (
    <>
      <rect x="-17" y="0" width="8" height="18" rx="3" fill="currentColor" />
      <rect x="-4" y="-9" width="8" height="27" rx="3" fill="currentColor" />
      <rect x="9" y="-18" width="8" height="36" rx="3" fill="currentColor" />
    </>
  ),
  clock: (
    <>
      <circle r="17" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M0 -9 L0 1 L8 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  brush: (
    <>
      <rect x="-5" y="-19" width="10" height="24" rx="3" fill="currentColor" transform="rotate(-20)" />
      <path d="M-7 8 L7 8 L2 20 L-2 20 Z" fill="currentColor" transform="rotate(-20)" />
    </>
  ),
  rocket: (
    <>
      <path d="M0 -20 C8 -10 10 2 8 12 L-8 12 C-10 2 -8 -10 0 -20 Z" fill="currentColor" />
      <path d="M-8 4 L-16 14 L-8 12 Z M8 4 L16 14 L8 12 Z" fill="currentColor" />
      <circle cy="-6" r="4" fill={COLORS.ink} />
    </>
  ),
};

const NODES = [
  { icon: "brush", label: "PRESETS", angle: -90 },
  { icon: "gear", label: "TEMPLATES", angle: -30 },
  { icon: "chart", label: "ANALYTICS", angle: 30 },
  { icon: "rocket", label: "AUTOMATIONS", angle: 90 },
  { icon: "clock", label: "TIME SAVED", angle: 150 },
  { icon: "bolt", label: "BRAND KITS", angle: 210 },
] as const;

const ToolsVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();
  const rampAt = useRampAt();

  const hub = useEnter(12, SPRING.bouncy);
  const ringPulse = (frame % 36) / 36;

  return (
    <div style={{ position: "relative", width: 740, height: 540 }}>
      {/* Connector lines, drawn under the tiles */}
      <svg viewBox="0 0 740 540" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {NODES.map((n, i) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = CX + Math.cos(rad) * ORBIT;
          const y = CY + Math.sin(rad) * ORBIT;
          const p = rampAt(26 + i * 4, 50 + i * 4);
          return (
            <line
              key={n.label}
              x1={CX}
              y1={CY}
              x2={x}
              y2={y}
              stroke={alpha(ACCENT, 0.45)}
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p}
            />
          );
        })}
      </svg>

      {/* Hub */}
      <div
        style={{
          position: "absolute",
          left: CX - 82,
          top: CY - 82,
          width: 164,
          height: 164,
          borderRadius: "50%",
          background: `linear-gradient(140deg, ${ACCENT} 0%, #6FBF1F 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${hub}) rotate(${(1 - hub) * -40}deg)`,
          boxShadow: `0 0 70px ${alpha(ACCENT, 0.5)}`,
          color: COLORS.ink,
        }}
      >
        <svg width="76" height="76" viewBox="-24 -24 48 48">
          {ICONS.bolt}
        </svg>
      </div>

      {/* Hub pulse ring */}
      <div
        style={{
          position: "absolute",
          left: CX - 82,
          top: CY - 82,
          width: 164,
          height: 164,
          borderRadius: "50%",
          border: `2px solid ${alpha(ACCENT, (1 - ringPulse) * hub)}`,
          transform: `scale(${1 + ringPulse * 0.7})`,
        }}
      />

      {/* Tool nodes */}
      {NODES.map((n, i) => {
        const rad = (n.angle * Math.PI) / 180;
        const x = CX + Math.cos(rad) * ORBIT;
        const y = CY + Math.sin(rad) * ORBIT;
        const p = springAt(34 + i * 6, SPRING.bouncy);
        // Nodes fly outward from the hub as they appear.
        const ease = 0.55 + p * 0.45;
        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: CX + (x - CX) * ease - TILE / 2,
              top: CY + (y - CY) * ease - TILE / 2,
              width: TILE,
              height: TILE,
              borderRadius: 26,
              background: alpha(COLORS.surface, 0.95),
              border: `1px solid ${COLORS.lineHi}`,
              boxShadow: "0 22px 48px rgba(0,0,0,0.55)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: p,
              transform: `scale(${0.6 + p * 0.4}) rotate(${(1 - p) * -18}deg)`,
              color: ACCENT,
            }}
          >
            <svg width="42" height="42" viewBox="-24 -24 48 48">
              {ICONS[n.icon]}
            </svg>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: COLORS.mist,
              }}
            >
              {n.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const Tools: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
    mirrored
  >
    <ToolsVisual />
  </SceneFrame>
);
