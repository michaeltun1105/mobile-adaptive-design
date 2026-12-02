---
name: build-store-screenshots
description: "This skill should be used when the user wants App Store or Google Play listing images — \"store screenshots\", \"ảnh App Store\", \"ảnh Google Play\", \"screenshot store\", \"store listing\", \"ảnh marketing cho app\", \"ảnh máy gập cho Play\", \"build-store-screenshots\". Researches the category, writes a storyboard with copy, proposes visual directions (optionally with Figma AI backgrounds), and builds editable screenshot sets in Figma at the stores' sizes, including Google Play foldable screenshots."
---

# Store screenshots: research → storyboard → concept → build in Figma

Marketing images for App Store / Google Play built as **editable Figma frames** (real app screens in device frames, copy on text styles, colours on variables). AI images are only backgrounds/scenery, never fake UI or text. Order: **Inputs → Research → Storyboard (approve) → Concept (approve) → Build → Check → Export**.

Reply in the person's language (mostly Vietnamese), plain words; one sentence first saying what you'll do. Act as the head of product-marketing design: opinionated, reasons in one line each. Read `references/store-specs.md` (sizes, rules) and `references/playbook.md` (set structure, hero formulas, copy and visual rules, research sources) before the storyboard.

## 1. Inputs (ask only what's missing)
- App link (App Store / Play) **or**, for an unreleased app, what it does, for whom, top 3 features.
- Targets: iPhone 6.9" (default) · iPhone Duo · iPad · Play phone · **Play foldable (required from April 2027: 2 phone + 3 foldable — 1:1 inner, 4:3 inner, 10:16 outer)**.
- Figma: target file (a saved `/design/<key>` link — a `LOCAL_…`/`design/new` link is an unsaved draft and can't be opened; offer to create a file with **figma-create-new-file**) and links to the app screens (can come later — build with placeholders).
- Brand: `scripts/load-system.js` on the product file if it has a saved system (setup-system); else ask for 1 accent colour + font, or propose.
- Languages, real proof (rating, users, awards) and any claims the team may not use.

## 2. Research (read-only, light on metered tools)
- **Own listing** (title, subtitle, rating + count, features, current screenshots) and **5–10 competitors** with their screenshots: ScreensDesign `search_market_apps` / `similar_market_apps` first (works from a description for new apps), else AppTweak `app_metadata`, else the public listing pages. View screenshots in the browser pane as a contact sheet (store image URLs often fail from the shell).
- **Reviews**: own (if any) and competitors' — complaints and praise phrases to reuse in headlines. Ask before large review pulls.
- **References by idea**: ScreensDesign `search_store_screens` (`screen_smart_search`, `sequence_role`) and/or Shots gallery; plus the person's own references (taste wins).
- Output a short read: what the category looks like, what everyone says, the gap, proof available, risks (look-alike competitors, claims, billing complaints…).

## 3. Storyboard — stop for approval
- One value proposition line. Table: # · role (hero / proof / feature / how / closing) · headline (3–6 words, highlighted phrase) · subhead · app screen · pop-out · notes. First 3 images tell the whole story.
- Proof only if verifiable (source each number); new apps → benefit-led. No prices/"free"/unsourced superlatives/other brands' logos.

## 4. Concept — stop for approval
- 2 directions described as Style · Colour · Tone · Font (playbook taxonomy), each with what it borrows from the category and how it differs; recommend one.
- **Figma AI images** (`generate_image`, costs the file plan's AI credits — ask first, say how many): backgrounds and scenery only (generic products/cars/people, no logos, no plates, no recognisable people or brands, no text). Prompt with empty space where the copy goes. Usually 2–4 images cover a set (hero scene, ambient background, one detail shot). Keep the generated frames on the page as `AI source · …`.

## 5. Build (Figma)
1. Load `figma-use` (+ `figma-generate-design`); `create_session`; inspect the page; fonts via `listAvailableFontsAsync`.
2. `scripts/store-frames.js` — edit PARAMS (product, colours from the brand, font, targets, slides with headline/highlight/subhead/screen/pop-out/background hash). Creates a `Store · <Product>` variable collection, `Store/<target>/…` text styles, one section per target, frames at store size with background, blurred scrim, copy, device placeholder, pop-out.
3. Art-direct per slide: hero without a device when the scene is the story (brand mark + pop-out on the scene); proof slide with the number huge and its source; tilt/crop/bleed devices; one pop-out per image; glows only behind devices, never over the subject.
4. Replace placeholders with real screens when linked (clone the frames from the product file into `Screen · …`; keep them editable). Foldable/tablet targets use the adaptive screens from **build-android** / **build-iphone-duo** — never a stretched phone screen.
5. No hard-coded values in new layers: colours bound to the Store collection, text on text styles; image fills are the only raw content.

## 6. Check
- Screenshot the set at thumbnail scale (~0.12): every headline readable, one focal point per image, set looks distinct from the competitors researched.
- Contrast of copy on its background (`scripts/contrast-audit.js`, 4.5:1 for subheads); nothing important within ~6 % of edges; no AI artefacts (logos, garbled text, extra wheels/fingers).
- Rules: real UI shown, proof sourced, required counts per store/target met (Play: 2 phone + 3 foldable from April 2027).

## 7. Export & report
- Export each frame at 1× PNG (App Store: no alpha). Name `<target>_<nn>_<slug>.png`. Localise by duplicating the section and swapping text (test the longest language).
- Report: file link, sets built per target, storyboard, direction and why, AI images used (count, credits), placeholders still to replace, proof sources and their date, open decisions, next step (real screens, localisation, A/B with Product Page Optimization / Play store listing experiments).
