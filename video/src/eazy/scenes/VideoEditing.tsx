/**
 * Scene 02 — Video editing.
 *
 * Visual: a preview monitor with a pulsing play button, above an edit timeline
 * whose clips slide in from the right on a stagger. A playhead then sweeps the
 * timeline and drives a live audio waveform.
 */

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneFrame } from "../components/SceneFrame";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { SERVICES } from "../brand";
import { ACCENTS, alpha, COLORS, FONTS } from "../theme";
import { EASE_IN_OUT, EASE_OUT, SPRING, useEnter, useRamp, useSpringAt } from "../anim";

const COPY = SERVICES[1];
const ACCENT = ACCENTS.video;

/** Clip widths as fractions of the track, with their own tints. */
const CLIPS = [
  { w: 0.22, tint: ACCENT },
  { w: 0.14, tint: "#22D3EE" },
  { w: 0.26, tint: ACCENT },
  { w: 0.12, tint: "#FF4D8D" },
  { w: 0.2, tint: "#22D3EE" },
];

const TRACK_W = 700;
const BAR_COUNT = 56;

/** Deterministic pseudo-noise so the waveform is stable across renders. */
const noise = (i: number) => {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

const VideoVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const springAt = useSpringAt();

  const monitor = useEnter(14, SPRING.snappy);
  const track = useEnter(40, SPRING.snappy);

  // Playhead sweeps the timeline in the back half of the scene.
  const playhead = useRamp(56, 150, EASE_IN_OUT);

  // Play button breathes.
  const pulse = 1 + Math.sin(frame / 7) * 0.045;
  const ringPulse = (frame % 30) / 30;

  return (
    <div style={{ position: "relative", width: 740, height: 560 }}>
      {/* Preview monitor */}
      <div
        style={{
          position: "relative",
          width: 700,
          height: 320,
          borderRadius: 20,
          overflow: "hidden",
          border: `1px solid ${COLORS.lineHi}`,
          boxShadow: "0 40px 90px rgba(0,0,0,0.6)",
          transform: `scale(${0.9 + monitor * 0.1})`,
          opacity: monitor,
        }}
      >
        <MediaPlaceholder
          accent={ACCENT}
          width="100%"
          height="100%"
          seed={3}
          label="YOUR FOOTAGE"
          radius={0}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(160deg, ${alpha(ACCENT, 0.22)}, transparent 55%)`,
          }}
        />

        {/* Play button + pulse ring */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 96,
              height: 96,
              borderRadius: "50%",
              border: `2px solid ${alpha(COLORS.white, 1 - ringPulse)}`,
              transform: `scale(${1 + ringPulse * 0.9})`,
            }}
          />
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              background: alpha(COLORS.white, 0.94),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${monitor * pulse})`,
              boxShadow: `0 0 40px ${alpha(COLORS.white, 0.4)}`,
            }}
          >
            <svg width="34" height="38" viewBox="0 0 34 38">
              <path d="M2 2 L32 19 L2 36 Z" fill={COLORS.ink} />
            </svg>
          </div>
        </div>

        {/* REC/timecode chrome */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 18,
            display: "flex",
            alignItems: "center",
            gap: 9,
            fontFamily: FONTS.body,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.white,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#FF4D4D",
              opacity: frame % 24 < 12 ? 1 : 0.25,
            }}
          />
          {`00:00:${String(Math.floor(playhead * 24)).padStart(2, "0")}`}
        </div>
      </div>

      {/* Timeline */}
      <div
        style={{
          position: "relative",
          marginTop: 30,
          width: TRACK_W,
          padding: 18,
          borderRadius: 18,
          background: alpha(COLORS.surface, 0.9),
          border: `1px solid ${COLORS.line}`,
          opacity: track,
          transform: `translateY(${(1 - track) * 40}px)`,
        }}
      >
        {/* Video track */}
        <div style={{ display: "flex", gap: 8, height: 62 }}>
          {CLIPS.map((clip, i) => {
            const p = springAt(46 + i * 5, SPRING.snappy);
            return (
              <div
                key={i}
                style={{
                  width: `${clip.w * 100}%`,
                  borderRadius: 10,
                  background: `linear-gradient(180deg, ${alpha(clip.tint, 0.95)}, ${alpha(clip.tint, 0.55)})`,
                  border: `1px solid ${alpha(COLORS.white, 0.22)}`,
                  transform: `translateX(${(1 - p) * 120}px)`,
                  opacity: p,
                  overflow: "hidden",
                }}
              >
                {/* Filmstrip perforations */}
                <div
                  style={{
                    height: 8,
                    margin: 5,
                    borderRadius: 3,
                    backgroundImage: `repeating-linear-gradient(90deg, ${alpha(COLORS.ink, 0.55)} 0 5px, transparent 5px 12px)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Audio track / waveform */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            height: 56,
            marginTop: 10,
            padding: "0 4px",
          }}
        >
          {new Array(BAR_COUNT).fill(0).map((_, i) => {
            const reveal = springAt(60 + i * 0.7, SPRING.snappy);
            // Bars near the playhead react; the rest sit at a resting height.
            const pos = i / BAR_COUNT;
            const near = Math.max(0, 1 - Math.abs(pos - playhead) * 7);
            const h = (0.22 + noise(i) * 0.5 + near * 0.42) * 52 * reveal;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: Math.max(3, h),
                  borderRadius: 2,
                  background: pos < playhead ? ACCENT : COLORS.lineHi,
                }}
              />
            );
          })}
        </div>

        {/* Playhead */}
        <div
          style={{
            position: "absolute",
            top: 8,
            bottom: 8,
            left: `${18 + playhead * (TRACK_W - 36)}px`,
            width: 2,
            background: COLORS.white,
            boxShadow: `0 0 14px ${alpha(COLORS.white, 0.9)}`,
            opacity: interpolate(frame, [56, 64], [0, 1], {
              easing: EASE_OUT,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -7,
              left: -6,
              width: 14,
              height: 14,
              borderRadius: 3,
              background: COLORS.white,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const VideoEditing: React.FC<{ duration: number }> = ({ duration }) => (
  <SceneFrame
    accent={ACCENT}
    index={COPY.index}
    eyebrow={COPY.eyebrow}
    headline={COPY.headline}
    description={COPY.description}
    duration={duration}
    mirrored
  >
    <VideoVisual />
  </SceneFrame>
);
