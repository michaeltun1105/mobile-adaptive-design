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
Tier pages re-read 2026-12-14 (AQG tier pages last updated 2026-12-04).

**Tier 3 · Adaptive Ready (mandatory)**
- Fills the whole window at every size — no letterbox, no compatibility mode, no phone layout floating in the middle; content never overflows the window.
- Keeps state through rotation, fold/unfold and resize (and combinations of them): scroll position, typed text and keyboard state, selection, media playback (design: same screen and content in every size of a flow; note it in handoff).
- Works in split screen / multi-window and **multi-resume**: keeps updating (playback, new messages, download progress) when it isn't the focused app (design a narrow Compact window and a Medium half-screen; nothing essential lost).
- **Camera preview** (camera apps and in-app camera) correctly proportioned and oriented in portrait/landscape, folded/unfolded and multi-window; same for media projection.
- **Basic input support is part of Tier 3:** typing with an external keyboard (switching between physical and on-screen keyboards without relaunch); mouse/trackpad **click** on every clickable element, **select** (radios, checkboxes, text by drag or double-click), **scroll** lists and pickers vertically and horizontally; stylus can select, scroll and **write into text fields** (Android 14+, no on-screen keyboard). Design: every control reachable by click, nothing that only works with a swipe or long press.

**Tier 2 · Adaptive Optimized (badge-eligible)**
- Responsive **multi-pane** layouts at Medium/Expanded (list-detail, supporting pane, feed) — `references/layout.md`. May include: navigation rail at the leading edge that expands into a full panel on larger windows, grids whose column count follows the window, text in columns on large screens, trailing panels open by default on desktop sizes and closed on smaller ones.
- **No stretched UI**: bottom sheets have a max width (not full width on large screens), buttons and text fields don't stretch, small edit menus/modals don't cover the whole screen, images not stretched or cropped, text lines ≤ 60 characters.
- **Context menus open next to the selected item**; navigation bar → **navigation rail** on large screens; navigation drawer → **expanded navigation rail**; dialogs use the current M3 component.
- Touch targets ≥ 48dp; custom interactive drawables show a **focus state**.
- **Keyboard**: Tab and arrow-key navigation through the main flows; shortcuts for common actions (select, cut, copy, paste, undo, redo — handoff list); Space plays/pauses media; Enter sends in chat apps; **Esc** closes modals, dialogs, menus, clears search, exits full-screen/PiP, cancels editing.
- **Mouse/trackpad**: right-click opens context menus; Ctrl + scroll wheel and pinch zoom content; **hover states** on actionable elements.

**Tier 1 · Adaptive Differentiated (badge-eligible)** — now organised by experience (Desktop, Foldables, Camera & audio, Stylus, Cars, TV, XR, Games, Widgets); pick the ones that fit the app. Foldables:
- **Tabletop** (half-open, hinge horizontal: content top, controls bottom — e.g. media controls move to the horizontal half; video calls, playback) and **book** (hinge vertical: two pages/panes — long reading) postures — `POS` source.
- **Camera** preview adjusts to folded/unfolded and supports front and back screen preview.
- **Interactive picture-in-picture** with custom controls (media/video/calls), entering/exiting in both orientations and multi-window; messaging apps can open attachments in a separate window.
- **Multi-instance** (open two windows of the app) for media, video, reading, multitasking apps.

## Store listing (Play) — from April 2027
- Minimum **2 phone + 3 foldable** screenshots.
- Foldable with **1:1 inner** display (e.g. Pixel 11 Pro Fold, Galaxy Z Fold8 Ultra): ≥ 1 unfolded inner screenshot at **1:1**.
- Foldable with **4:3 inner** display (e.g. Galaxy Z Fold8): ≥ 1 unfolded inner at **4:3** and ≥ 1 folded **outer portrait at 10:16**; 16:10 landscape optional.
- Phone landscape **16:9** optional, besides portrait 9:16. Emulator captures of the 1:1 and 4:3 foldables are compliant.
- These are store-listing images (marketing), separate from this skill's screens — reuse the Medium/Expanded designs as their source.
