/**
 * Eazy Design — promotional video.
 *
 * This file is only the running order. Every scene lives in its own file under
 * scenes/, every piece of copy lives in brand.ts, and every timing lives in
 * timeline.ts — so editing one scene never risks breaking another.
 *
 * Transitions are deliberately varied (slide / wipe / clock wipe / flip /
 * cross zoom) and spring-timed rather than linear, which is what gives the
 * scene changes their snap instead of a generic cross-fade.
 */

import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { flip } from "@remotion/transitions/flip";
import { iris } from "@remotion/transitions/iris";

import { Opening } from "./scenes/Opening";
import { PhotoEditing } from "./scenes/PhotoEditing";
import { VideoEditing } from "./scenes/VideoEditing";
import { Gifts } from "./scenes/Gifts";
import { WebDesign } from "./scenes/WebDesign";
import { Verification } from "./scenes/Verification";
import { Tools } from "./scenes/Tools";
import { Closing } from "./scenes/Closing";

import { DURATIONS, TRANSITION_FRAMES } from "./timeline";
import { COLORS } from "./theme";

/** Punchy but not floppy: a little overshoot, no long settle. */
const timing = springTiming({
  config: { damping: 200, mass: 0.9, stiffness: 110 },
  durationInFrames: TRANSITION_FRAMES,
});

export const EazyPromo: React.FC = () => {
  const { width, height } = useVideoConfig();
  const service = DURATIONS.service;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={DURATIONS.opening}>
          <Opening duration={DURATIONS.opening} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <PhotoEditing duration={service} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <VideoEditing duration={service} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width, height })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <Gifts duration={service} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <WebDesign duration={service} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <Verification duration={service} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={service}>
          <Tools duration={service} />
        </TransitionSeries.Sequence>
        {/* Iris punches a circle open onto the CTA — a strong "and here's the
            ask" beat. Note: only the geometric presentations (slide, wipe,
            clockWipe, flip, iris, fade, pushCut) are used here. The shader
            ones — crossZoom, filmBurn, dreamyZoom, linearBlur, dissolve … —
            need Chrome 148+ with the HTML-in-Canvas flag enabled, so they
            throw during a normal render. */}
        <TransitionSeries.Transition
          presentation={iris({ width, height })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={DURATIONS.closing}>
          <Closing duration={DURATIONS.closing} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
