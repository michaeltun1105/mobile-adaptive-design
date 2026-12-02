# Store screenshot specs (checked 2026-12-02 — re-check the store help pages before a submission)

## Apple App Store
| Target | Frame (portrait) | Notes |
|---|---|---|
| **iPhone 6.9"** (required) | **1320 × 2868** (also 1290 × 2796 accepted) | Smaller iPhones scale down from this set |
| iPhone 6.5" (fallback) | 1284 × 2778 or 1242 × 2688 | Only if the 6.9" set is missing |
| **iPhone Duo** (foldable) | **2007 × 2853** inner display | Observed on live listings ("cassatt" asset type); confirm in App Store Connect help |
| **iPad 13"** (if the app runs on iPad) | 2064 × 2752 (or landscape 2752 × 2064) | |
- Up to 10 screenshots per size; the first 3 show in search results — they carry the story.
- Must show the app in use (real UI); no prices that change, no "free" for paid features, no claims you can't prove, no Apple device frames altered with fake hardware, no other brands' logos without rights.

## Google Play
- Phone: portrait **9:16** (e.g. **1080 × 1920**, ≥ 1080 px on the short side for promotion), optional landscape **16:9** (1920 × 1080). Sides 320–3840 px, long side ≤ 2× short side.
- **Foldable (required from April 2027 for new apps/updates — minimum 2 phone + 3 foldable):**
  | Device type | Required | Suggested frame |
  |---|---|---|
  | 1:1 inner display (Pixel 11 Pro Fold, Galaxy Z Fold8 Ultra) | ≥ 1 unfolded inner at **1:1** | 2160 × 2160 |
  | 4:3 inner display (Galaxy Z Fold8) | ≥ 1 unfolded inner at **4:3** + ≥ 1 folded outer portrait **10:16**; 16:10 landscape optional | 2208 × 1656 (inner) · 1200 × 1920 (outer) · 1920 × 1200 (optional) |
  Ask which foldable family the team targets; covering both = 1:1 + 4:3 + 10:16 = the 3 foldable images.
- Tablet 7"/10" sets (optional): 16:9 or 9:16, ≥ 1080 px short side.
- Feature graphic: **1024 × 500** (shown on the store page and promos; no important text near edges).
- Source: Google Play adaptive quality standards (2026-11-18) and Play Console help "Add preview assets".

## Before export
- Every frame clips content; text and key UI inside a safe margin of ~6 % from each edge.
- Same headline text style across a set; localised variants keep the layout (test the longest language).
- Export PNG/JPG at 1×, sRGB, no alpha for App Store.
