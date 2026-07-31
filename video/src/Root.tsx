import "./index.css";
import { Composition, Folder } from "remotion";

import { EazyPromo } from "./eazy/EazyPromo";
import { DURATIONS, FPS, TOTAL_FRAMES } from "./eazy/timeline";

import { Opening } from "./eazy/scenes/Opening";
import { PhotoEditing } from "./eazy/scenes/PhotoEditing";
import { VideoEditing } from "./eazy/scenes/VideoEditing";
import { Gifts } from "./eazy/scenes/Gifts";
import { WebDesign } from "./eazy/scenes/WebDesign";
import { Verification } from "./eazy/scenes/Verification";
import { Tools } from "./eazy/scenes/Tools";
import { Closing } from "./eazy/scenes/Closing";

/** 16:9 — YouTube, website hero, landing pages. */
const CANVAS = { fps: FPS, width: 1920, height: 1080 } as const;

/** 9:16 — TikTok, Reels, Shorts. Same scenes; SceneFrame restacks the layout. */
const CANVAS_VERTICAL = { fps: FPS, width: 1080, height: 1920 } as const;

/**
 * Every scene is also registered on its own, so you can iterate on one scene in
 * the studio without scrubbing through the whole 37 seconds to reach it.
 */
const SCENES = [
  { id: "01-Opening", component: Opening, duration: DURATIONS.opening },
  { id: "02-PhotoEditing", component: PhotoEditing, duration: DURATIONS.service },
  { id: "03-VideoEditing", component: VideoEditing, duration: DURATIONS.service },
  { id: "04-Gifts", component: Gifts, duration: DURATIONS.service },
  { id: "05-WebDesign", component: WebDesign, duration: DURATIONS.service },
  { id: "06-Verification", component: Verification, duration: DURATIONS.service },
  { id: "07-Tools", component: Tools, duration: DURATIONS.service },
  { id: "08-Closing", component: Closing, duration: DURATIONS.closing },
] as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* npx remotion render EazyDesignPromo out/eazy-design-promo.mp4 */}
      <Composition
        id="EazyDesignPromo"
        component={EazyPromo}
        durationInFrames={TOTAL_FRAMES}
        {...CANVAS}
      />

      {/* npx remotion render EazyDesignPromoTikTok out/eazy-design-tiktok.mp4 */}
      <Composition
        id="EazyDesignPromoTikTok"
        component={EazyPromo}
        durationInFrames={TOTAL_FRAMES}
        {...CANVAS_VERTICAL}
      />

      <Folder name="Scenes-16x9">
        {SCENES.map((s) => (
          <Composition
            key={s.id}
            id={s.id}
            component={s.component}
            durationInFrames={s.duration}
            defaultProps={{ duration: s.duration }}
            {...CANVAS}
          />
        ))}
      </Folder>

      <Folder name="Scenes-9x16">
        {SCENES.map((s) => (
          <Composition
            key={s.id}
            id={`${s.id}-Vertical`}
            component={s.component}
            durationInFrames={s.duration}
            defaultProps={{ duration: s.duration }}
            {...CANVAS_VERTICAL}
          />
        ))}
      </Folder>
    </>
  );
};
