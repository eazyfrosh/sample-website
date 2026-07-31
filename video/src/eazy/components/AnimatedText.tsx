/**
 * Kinetic typography.
 *
 * Text is split into characters (or words), each wrapped in an overflow-hidden
 * mask, and each springs up from behind that mask on its own delay. That
 * masked-stagger reveal is the single most "After Effects" thing in the video,
 * so it lives in one component and every scene uses it.
 */

import React, { useMemo } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING } from "../anim";

type SpringConfig = (typeof SPRING)[keyof typeof SPRING];

export type AnimatedTextProps = {
  /** Use "\n" to force a line break; lines stagger continuously. */
  text: string;
  /** Character-level reads as punchier; word-level is calmer for body copy. */
  split?: "char" | "word";
  /** Frames to wait before the first unit moves. */
  delay?: number;
  /** Frames between consecutive units. */
  stagger?: number;
  from?: "below" | "above";
  config?: SpringConfig;
  /** Adds a slight rotation to the reveal. Off for small copy. */
  tilt?: boolean;
  style?: React.CSSProperties;
  /** Applied to the flex row that holds one line — e.g. to centre it. */
  lineStyle?: React.CSSProperties;
};

/**
 * Splits a line into words, then optionally into characters.
 *
 * Word gaps are deliberately *not* rendered as their own flex items. A space
 * item can be pushed onto the start of a wrapped line, which shows up as a
 * stray indent on the second line of a description. Giving each word a right
 * margin instead puts the gap on the trailing edge, where wrapping discards it.
 */
const toUnits = (line: string, split: "char" | "word"): string[][] =>
  line
    .split(" ")
    .filter((w) => w.length > 0)
    .map((word) => (split === "char" ? Array.from(word) : [word]));

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  split = "char",
  delay = 0,
  stagger = 2.5,
  from = "below",
  config = SPRING.snappy,
  tilt = true,
  style,
  lineStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = useMemo(() => text.split("\n").map((l) => toUnits(l, split)), [text, split]);

  // Continuous counter so the stagger flows across line breaks instead of
  // restarting on every line.
  let unitIndex = 0;
  const direction = from === "below" ? 1 : -1;

  return (
    <span style={{ display: "inline-block", ...style }}>
      {lines.map((units, lineNo) => (
        <span
          key={lineNo}
          style={{
            display: "flex",
            flexWrap: "wrap",
            // Masks clip on the *box*, so give each line its own row.
            ...lineStyle,
          }}
        >
          {units.map((chars, i) => {
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  whiteSpace: "pre",
                  marginRight: i < units.length - 1 ? "0.26em" : 0,
                }}
              >
                {chars.map((ch, j) => {
                  const myIndex = unitIndex++;
                  const progress = spring({
                    frame,
                    fps,
                    delay: delay + myIndex * stagger,
                    config,
                  });
                  return (
                    <span
                      key={j}
                      style={{
                        display: "inline-block",
                        overflow: "hidden",
                        // Padding keeps descenders and italic overhang from
                        // being clipped by the mask; the margin cancels the
                        // extra space it would otherwise add to the layout.
                        paddingBottom: "0.14em",
                        marginBottom: "-0.14em",
                        verticalAlign: "bottom",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          whiteSpace: "pre",
                          transform: [
                            `translateY(${direction * (1 - progress) * 110}%)`,
                            tilt ? `rotate(${(1 - progress) * direction * -7}deg)` : "",
                          ]
                            .filter(Boolean)
                            .join(" "),
                          transformOrigin: "left bottom",
                          opacity: progress < 0.02 ? 0 : 1,
                        }}
                      >
                        {ch}
                      </span>
                    </span>
                  );
                })}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};
