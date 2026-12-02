# Google Play adaptive quality standards (announced 2026-11-18)

Source [PLAYAQ]: https://developer.android.com/blog/posts/google-play-adaptive-quality-standards · detailed checklist [AQG]: Android adaptive app quality guidelines (developer.android.com/docs/quality-guidelines/adaptive-app-quality). Re-read both when a rule is questioned — the blog lists no requirement IDs.

## Timeline
| When | What |
|---|---|
| Now (Nov 2026) | Foldable screenshots can be uploaded (Play Console › Grow › Store presence › Store listings). Tier 2/1 apps can apply for the **Large Screen Badge** + enhanced merchandising |
| **April 2027** | Standard apps must meet **Tier 3** or they **can't publish or update** (and may lose visibility); un-updated apps stay downloadable. **Foldable screenshots required** for new apps and updates. Play will later expand the bar to Tier 2 and Tier 1 (foldables, tablets, Googlebooks, Android XR) |
| **August 2027** | New apps/updates must target **API 37 (Android 17)** — no opt-out of orientation/resizability on large screens: never design portrait-locked or fixed-size screens |
Games have separate large-screen rules (companion post).

## Tiers — what the design must show
**Tier 3 · Adaptive Ready (mandatory)**
- Fills the whole window at every size — no letterbox, no compatibility mode, no phone layout floating in the middle.
- Keeps state through rotation, fold/unfold and resize: scroll position, typed text, selection, media playback (design: same screen and content in every size of a flow; note it in handoff).
- Works in split screen / multi-window (design a narrow Compact window and a Medium half-screen; nothing essential lost).

**Tier 2 · Adaptive Optimized (badge-eligible)**
- Responsive **multi-pane** layouts at Medium/Expanded (list-detail, supporting pane, feed) — `references/layout.md`.
- **No stretched UI** (buttons, inputs, cards, text lines > 60 characters, images).
- Basic **keyboard, mouse/trackpad, stylus**: visible focus states, hover states on clickable items, keyboard shortcuts for main actions (handoff list), right-click/long-press menus, text fields accept stylus handwriting.

**Tier 1 · Adaptive Differentiated (badge-eligible)**
- **Tabletop** (half-open, hinge horizontal: content top, controls bottom) and **book** (hinge vertical: two pages/panes) postures — `POS` source.
- **Camera continuity** across fold/unfold.
- **Interactive picture-in-picture** (media/video/calls).
- **Multi-instance** (open two windows of the app) for media, video, reading, multitasking apps.

## Store listing (Play) — from April 2027
- Minimum **2 phone + 3 foldable** screenshots.
- Foldable with **1:1 inner** display (e.g. Pixel 11 Pro Fold, Galaxy Z Fold8 Ultra): ≥ 1 unfolded inner screenshot at **1:1**.
- Foldable with **4:3 inner** display (e.g. Galaxy Z Fold8): ≥ 1 unfolded inner at **4:3** and ≥ 1 folded **outer portrait at 10:16**; 16:10 landscape optional.
- Phone landscape **16:9** optional, besides portrait 9:16. Emulator captures of the 1:1 and 4:3 foldables are compliant.
- These are store-listing images (marketing), separate from this skill's screens — reuse the Medium/Expanded designs as their source.
