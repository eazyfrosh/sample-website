# Eazy Design — promotional video

A 37-second motion-graphics promo built with [Remotion](https://remotion.dev):
animated logo reveal, one scene per service, and a closing call-to-action.

```bash
npm install
npm run dev              # opens Remotion Studio for live editing
npm run render           # 16:9  → out/eazy-design-promo.mp4
npm run render:tiktok    # 9:16  → out/eazy-design-tiktok.mp4
```

Two cuts, same 37.3s / 30fps / H.264 content:

| Composition | Size | For |
| --- | --- | --- |
| `EazyDesignPromo` | 1920×1080 | YouTube, website hero, landing pages |
| `EazyDesignPromoTikTok` | 1080×1920 | TikTok, Reels, Shorts |

Both are driven by the **same scene files**. `src/eazy/layout.ts` reports the
aspect ratio and `SceneFrame` restacks accordingly: 16:9 puts text and visual
side by side, 9:16 stacks them, grows the type scale, and keeps everything
inside TikTok's safe area — roughly 150px at the top (For You / Following tabs)
and 310px at the bottom (caption, username, action buttons). A copy edit or an
animation tweak lands in both cuts at once.

---

## Change the words, not the code

Almost everything you'll want to edit lives in **`src/eazy/brand.ts`**:

| What | Where |
| --- | --- |
| Business name and tagline | `BRAND` |
| Your logo file | `BRAND.logoSrc` |
| Headline + description for each service | `SERVICES` |
| Contact details / social handles | `CONTACT` |
| Closing call-to-action wording | `CTA` |

Scene lengths are in `src/eazy/timeline.ts`; colours and fonts are in
`src/eazy/theme.ts`. The composition's total length is computed from the scene
durations, so retiming a scene never desyncs the render.

---

## Placeholders to replace

Each is marked with a 👉 comment in the source.

**1. Logo** — drop a square, transparent PNG or SVG (512×512 or larger) into
`public/`, then in `brand.ts`:

```ts
logoSrc: staticFile("logo.png"),
```

Leave it `null` and the built-in gradient "E" monogram is used instead. The mark
appears in the opening, in the corner of all six service scenes, and in the
closing card — one change updates all of them.

**2. Photos** — every image slot is a `<MediaPlaceholder>` that currently draws a
labelled dashed tile. Put your file in `public/` and pass it a `src`:

```tsx
<MediaPlaceholder src={staticFile("before.jpg")} … />
```

The slots are: the three stacked tiles in Photo Editing (the front one is the
before/after pair), the preview monitor in Video Editing, the hero image and
phone screen in Website Design, and the avatar in Get Verified.

**3. Contact details** — the closing scene builds its row from the `CONTACT`
array. Add or remove entries freely; the layout adapts.

**4. Domain** — the browser mock in Website Design shows `yourbrand.com`
(`src/eazy/scenes/WebDesign.tsx`).

---

## How it's put together

```
src/eazy/
  brand.ts          all copy + placeholders          ← edit this
  theme.ts          colours, fonts, type scale
  timeline.ts       scene durations, total length
  layout.ts         per-aspect-ratio type scale, padding, safe areas
  anim.ts           spring presets + easing helpers
  EazyPromo.tsx     running order and transitions
  components/
    AnimatedText.tsx    kinetic typography engine
    SceneFrame.tsx      shared layout/chrome for the six service scenes
    Backdrop.tsx        parallax background layers
    LogoMark.tsx        logo, real or fallback monogram
    MediaPlaceholder.tsx
  scenes/           one file per scene
```

Each scene is registered as its own composition in the studio, in both aspect
ratios (**Scenes-16x9** and **Scenes-9x16** folders), so you can iterate on
scene 5 without scrubbing through the first 30 seconds to reach it.

### The animation system

- **Springs for arrivals.** Anything that enters uses `spring()` via the presets
  in `anim.ts` (`snappy`, `smooth`, `bouncy`, `heavy`), so entrances overshoot
  very slightly instead of easing flatly to a stop.
- **Eased `interpolate()` for sweeps.** Wipes, path draws, progress bars and
  parallax use `interpolate()` with an ease-out bezier, where an overshoot would
  look like a bug.
- **Staggered masked reveals.** `AnimatedText` splits a line into characters or
  words, wraps each in an overflow-hidden mask, and springs them up on
  individual delays. That's the recurring "kinetic type" move.
- **Parallax.** `Backdrop` moves four layers at different rates, and each scene
  adds a slow push-in, so nothing on screen is ever perfectly static.

### Design system

Deep near-black base (`#07070C`) with a violet→cyan brand gradient, plus one
accent hue per service so the six scenes have variety without breaking the
system: orange, violet, pink, teal, blue, lime.

Type is **Archivo Black** for display and **Inter** for body copy. Both are
vendored into `public/fonts/` and loaded from disk rather than fetched from
Google Fonts, which keeps renders deterministic, offline-capable, and avoids
~120 network requests per render. Inter is the variable cut, so one 48KB file
covers weights 400–900. To swap the pairing, see the comment at the top of
`theme.ts` — it suggests alternatives in the same register.

### Transitions

Scene changes use varied geometric presentations — slide, wipe, clock wipe,
flip, iris — all on `springTiming` rather than linear, which is what gives them
their snap.

> **Note:** Remotion's shader-based transitions (`crossZoom`, `filmBurn`,
> `dreamyZoom`, `linearBlur`, `dissolve`, `ripple`, `zoomBlur`, `bookFlip`,
> `swap`, `crosswarp`, `zoomInOut`) require Chrome 148+ with the HTML-in-Canvas
> flag enabled and **throw during a normal render**. Stick to the portable set:
> `slide`, `wipe`, `clockWipe`, `flip`, `iris`, `fade`, `pushCut`, `none`.

---

## Rendering variants

```bash
# A single scene
npx remotion render src/index.ts 04-Gifts out/gifts.mp4

# A still frame (thumbnails, social posts)
npx remotion still src/index.ts EazyDesignPromo out/thumb.png --frame=300

# Faster draft render
npx remotion render src/index.ts EazyDesignPromo out/draft.mp4 --scale=0.5
```

### Adding another aspect ratio

Register a `<Composition>` with the new dimensions in `Root.tsx` and add a
branch to `useLayout()` in `src/eazy/layout.ts` for its type scale and padding.
Anything that reads `L.isVertical` in `SceneFrame`, `Opening` or `Closing` is
where the layout decisions live — the six service scenes are format-agnostic
and need no changes.

One gotcha worth knowing: each `<AnimatedText>` renders an `inline-block`, so
two of them will sit side by side if the column is wide enough. Headline lines
are wrapped in explicit block elements for exactly this reason — don't rely on
the container width to force a line break.
