# Dots Soul Alchemy — Design QA

- source visual truth path: `/Users/gd-npc-863/.codex/generated_images/01a01999-23e5-7532-a212-3f7433ce18f3/exec-0704a424-4eb6-41e4-b9a2-3ecf29d3b584.png`
- implementation screenshot path: `/Users/gd-npc-863/Documents/Codex/2026-08-19/zhe/work/qa/implementation-desktop.png`
- mobile screenshot path: `/Users/gd-npc-863/Documents/Codex/2026-08-19/zhe/work/qa/implementation-mobile.png`
- full-view comparison evidence: `/Users/gd-npc-863/Documents/Codex/2026-08-19/zhe/work/qa/reference-vs-implementation-final.png`
- focused comparison evidence: `/Users/gd-npc-863/Documents/Codex/2026-08-19/zhe/work/qa/reference-vs-implementation-focus.png`
- viewport: desktop 1440 × 1024 CSS px; mobile 390 × 844 CSS px
- source pixels: 1487 × 1058
- implementation pixels: 1440 × 1024 desktop and 390 × 844 mobile
- density normalization: browser screenshots were captured at device scale factor 1. The full comparison preserves each image's aspect ratio inside equal-width panels. The focused comparison uses equal 884 × 1000 crops of the center ritual flow.
- state: default ritual / empty mutation state, with model connection unavailable in the local preview

## Findings

No actionable P0, P1, or P2 differences remain.

- [P3] The generated implementation organism is slightly sharper and more saturated than the softer reference organism.
  - Location: center soul hero.
  - Evidence: focused comparison shows matching subject, scale, palette, and crop, with stronger edge contrast in the implementation asset.
  - Impact: minor art-direction drift only; hierarchy and product meaning remain intact.
  - Follow-up: soften contrast by 2–4% if a future polish pass needs even closer material fidelity.

- [P3] Recipe labels and supporting copy are marginally smaller than the reference at 1440 px.
  - Location: ingredient controls and recipe chip row.
  - Evidence: the focused comparison shows the same structure and spacing, with slightly lighter supporting typography in the implementation.
  - Impact: no readability or task-completion issue at the tested viewport.
  - Follow-up: consider a 1 px increase for chip labels after real media names are tested.

## Required Fidelity Surfaces

- Fonts and typography: passed. Geist with Chinese system fallbacks preserves the reference's compact sans hierarchy; Songti is reserved for soul whispers. Heading, body, label, and metadata weights remain readable without clipping.
- Spacing and layout rhythm: passed. Sidebar, center ritual stage, observer rail, hero scale, four material controls, recipe row, and coral action align with the reference at 1440 × 1024. Mobile collapses the sidebar and keeps the full primary path usable.
- Colors and visual tokens: passed. Warm ivory, charcoal, coral, muted gray, green status, borders, and low-elevation surfaces map closely to the source.
- Image quality and asset fidelity: passed. The hero and all sidebar/recipe visuals use generated raster assets in one consistent translucent biomorphic art direction; there are no CSS-art or placeholder substitutes.
- Copy and content: passed. The interface consistently uses the soul-alchemy framing and avoids falling back to generic chat language.
- Icons: passed. All functional icons use the Phosphor icon family with consistent stroke weight and optical alignment.
- Accessibility and responsiveness: passed. Semantic buttons and dialogs, explicit form labels, focus-visible rings, reduced-motion handling, meaningful hero alt text, and 390 px responsive behavior were checked.

## Comparison History

1. Initial pass
   - Earlier finding [P1]: the opaque hero-image matte darkened the center and visually covered the material-control contents.
   - Fix: removed blend-mode compositing, matched the page background, and raised the interactive control layer.
   - Post-fix evidence: `implementation-desktop.png` shows a seamless hero and fully visible controls.

2. Density and responsive pass
   - Earlier finding [P2]: the center ritual was vertically compressed compared with the reference, and the mobile subtitle left a one-character orphan line.
   - Fix: recalibrated hero width/height, image scale, material-control width, action width, and shortened the subtitle copy.
   - Post-fix evidence: `reference-vs-implementation-final.png` and `implementation-mobile.png`.

3. Final pass
   - The full-view and equal-crop focused comparisons show no remaining actionable P0/P1/P2 mismatch.

## Primary Interactions Tested

- Image material opens the URL dialog and closes correctly.
- Memory material accepts text, saves it, and creates a removable recipe chip.
- New soul clears the active recipe without cancelling other conversation controllers.
- Start mutation without a configured key opens the connection dialog instead of failing silently.
- Mobile sidebar opens at 390 px.
- Browser console checked: no errors.

## Residual Test Gap

The local preview had no Dots API key, so an external model response was not transmitted or consumed during browser QA. The existing server route and streaming client path compile successfully, and the no-key state was verified.

final result: passed
