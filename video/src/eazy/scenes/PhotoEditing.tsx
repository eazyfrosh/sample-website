/**
 * Scene 01 — Photo editing.
 *
 * Visual: three photo tiles fan out of a stack, then a before/after divider
 * sweeps across the front tile (left side flat and desaturated, right side
 * graded), while an adjustment panel fills its sliders.
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { EASE_IN_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

const COPY = SERVICES[0];
const ACCENT = ACCENTS.photo;

const SLIDERS: { label: string; value: number }[] = [
  { label: "EXPOSURE", value: 0.72 },
  { label: "CONTRAST", value: 0.54 },
  { label: "VIBRANCE", value: 0.86 },
];

const PhotoVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();

  // Tiles fan out of the stack back-to-front.
  const t3 = springAt(16, SPRING.snappy);
  const t2 = springAt(21, SPRING.snappy);
  const t1 = springAt(26, SPRING.bouncy);

  // Before/after sweep. Eased in *and* out so it settles rather than slams.
  const wipe = useRamp(52, 104, EASE_IN_OUT);
  const panel = useEnter(60, SPRING.snappy);

  const CARD_W = 560;
  const CARD_H = 400;

  return (
    <div style={{ position: "relative", width: 720, height: 520 }}>
      {/* Back tiles — rotated and offset, revealed first */}
      {[
        { p: t3, rot: -13, x: -70, y: -34, seed: 2 },
        { p: t2, rot: 7, x: 46, y: -16, seed: 1 },
      ].map((tile, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 80,
            top: 60,
            transform: `translate(${tile.x * tile.p}px, ${tile.y * tile.p}px) rotate(${tile.rot * tile.p}deg) scale(${0.86 + tile.p * 0.14})`,
            opacity: tile.p,
            filter: "brightness(0.65)",
          }}
        >
          <MediaPlaceholder
            accent={ACCENT}
            width={CARD_W}
            height={CARD_H}
            seed={tile.seed}
            label=""
            dashed={false}
            style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}
          />
        </div>
      ))}

      {/* Front tile with the before/after treatment */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          width: CARD_W,
          height: CARD_H,
          borderRadius: 22,
          overflow: "hidden",
          transform: `scale(${0.86 + t1 * 0.14})`,
          opacity: t1,
          boxShadow: "0 40px 90px rgba(0,0,0,0.62)",
        }}
      >
        {/* BEFORE — flat, cool, low contrast */}
        <MediaPlaceholder
          accent={ACCENT}
          width="100%"
          height="100%"
          seed={0}
          label=""
          style={{ position: "absolute", inset: 0, filter: "saturate(0.12) brightness(0.6)" }}
        />
        {/* AFTER — graded. Clipped from the right, so the graded version is
            what the divider *reveals* as it travels left to right. */}
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)` }}>
          <MediaPlaceholder
            accent={ACCENT}
            width="100%"
            height="100%"
            seed={0}
            label=""
            style={{
              position: "absolute",
              inset: 0,
              filter: "saturate(1.8) contrast(1.2) brightness(1.18)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(120deg, ${alpha(ACCENT, 0.28)}, transparent 60%)`,
            }}
          />
        </div>
        {/* Corner labels. Both sit along the top edge: the bottom-right corner
            of the tile is covered by the adjustments panel. Each shows only
            while its side of the sweep is actually visible. */}
        {[
          { text: "AFTER", side: "left" as const, on: wipe > 0.2 },
          { text: "BEFORE", side: "right" as const, on: wipe < 0.92 },
        ].map((l) => (
          <div
            key={l.text}
            style={{
              position: "absolute",
              top: 16,
              [l.side]: 16,
              padding: "6px 12px",
              borderRadius: 7,
              background: alpha(COLORS.ink, 0.7),
              fontFamily: FONTS.body,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: l.text === "AFTER" ? ACCENT : COLORS.mist,
              opacity: l.on ? 1 : 0,
            }}
          >
            {l.text}
          </div>
        ))}

        {/* Divider handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${wipe * 100}%`,
            width: 3,
            background: COLORS.white,
            boxShadow: `0 0 20px ${alpha(COLORS.white, 0.9)}`,
            opacity: wipe > 0.001 && wipe < 0.999 ? 1 : 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              color: COLORS.ink,
              fontWeight: 900,
              fontFamily: FONTS.body,
            }}
          >
            {"↔"}
          </div>
        </div>
      </div>

      {/* Adjustment panel */}
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: 300,
          padding: "24px 26px",
          borderRadius: 20,
          background: alpha(COLORS.surface, 0.92),
          border: `1px solid ${COLORS.line}`,
          backdropFilter: "blur(10px)",
          boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
          opacity: panel,
          transform: `translateY(${(1 - panel) * 40}px)`,
        }}
      >
        {SLIDERS.map((s, i) => {
          const fill = springAt(70 + i * 7, SPRING.smooth) * s.value;
          return (
            <div key={s.label} style={{ marginBottom: i === SLIDERS.length - 1 ? 0 : 18 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONTS.body,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: COLORS.mist,
                  marginBottom: 8,
                }}
              >
                <span>{s.label}</span>
                <span style={{ color: ACCENT }}>{`+${Math.round(fill * 100)}`}</span>
              </div>
              <div style={{ height: 6, borderRadius: 4, background: COLORS.lineHi }}>
                <div
                  style={{
                    height: "100%",
                    borderRadius: 4,
                    width: `${fill * 100}%`,
                    background: ACCENT,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Sparkle that pops as the sweep completes */}
      {(() => {
        const pop = Math.max(0, Math.min(1, (frame - 96) / 10));
        return (
          <svg
            width="66"
            height="66"
            viewBox="-18 -18 36 36"
            style={{
              position: "absolute",
              left: 34,
              top: 16,
              opacity: pop,
              transform: `scale(${pop}) rotate(${(1 - pop) * -90}deg)`,
            }}
          >
            <path
              d="M0 -16 Q2.5 -2.5 16 0 Q2.5 2.5 0 16 Q-2.5 2.5 -16 0 Q-2.5 -2.5 0 -16 Z"
              fill={ACCENT}
            />
          </svg>
        );
      })()}
    </div>
  );
};

export const PhotoEditing: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
  >
    <PhotoVisual />
  </SceneFrame>
);
