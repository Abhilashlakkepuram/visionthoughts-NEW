# Phase 1 • Vision Thoughts identity proposal

Gate 02 accepted with D1–D7 defaults. Owner verification and release conditions in phase-0 remain open. No client screenshots, credits, conversion statistics or client permissions are implied.

Open identity.svg as a standalone board. It shows type, color, a schematic of the assembly axis and the wordmark in context. It is a visual study, not a page layout or final 3D asset. The wordmark uses original path geometry. Other lettering falls back to Arial and Consolas when the proposed fonts are unavailable. Recheck widths and optical breaks with production fonts before layout approval.

## Brand

Keep the name as one horizontal unit. The angled T terminals echo the V. Preserve the 1000 × 78 aspect ratio and leave at least one cap height clear on every side. Blue on ice, ivory or white. White on royal or ink. Minimum recommended width 166 CSS px. At narrower widths simplify navigation before reducing the mark. White artwork has a transparent background. Do not apply shadows, outlines, individual letter motion or gradients.

## Typography

|Role|Family and weight|Mobile / desktop px|Line height|Tracking|
|---|---|---|---|---|
|Statement|Manrope 800|68 / 184|0.92|−0.065em|
|Section|Manrope 800|50 / 108|0.98|−0.055em|
|Page title|Manrope 800|46 / 96|1.02|−0.045em|
|Lead|Manrope 500|22 / 34|1.22|−0.025em|
|Body|Manrope 500|17 / 19|1.55|0|
|Action|Manrope 700|17 / 20|1.25|−0.015em|
|Technical|IBM Plex Mono 400|12 / 14|1.4|0.015em|

Interpolate from 390 to 1440 px. Reflow below 390 and at zoom. Keep headings real text and relax spacing if glyphs touch. Limit reading measure to 68 characters. No forced technical lettering in paragraphs.

## Color and interaction

Use tokens.json as the numerical reference. Ice and sky form the engineering environment. Use ivory and paper for projects, royal for closing invitations, ink for headings, slate for notes and blue for links. Keep azure to linework. Orange marks an active core, never an error or the sole indicator. Use ink on orange if needed. White/core and azure/ice fail normal-text contrast. Ratios use opaque sRGB values. Test rendered compositions independently.

Primary action uses white on blue, changing to ink background on hover. On royal reverse to ink on ivory. Text links stay underlined. Active controls gain a dot, underline and programmatic state. Focus uses a 3px blue ring on light surfaces or white on dark with a 3px offset. Use two-tone focus on images. Keep touch areas at least 44 × 44. Pair validation messages with explicit text and an icon.

## Layout

Below 768 px use four columns with 16 px margins and gutters. From 768 use eight columns with 32 px margins and 20 px gutters. From 1200 use twelve columns, 5vw margins and 28 px gutters. Limit editorial width to 1680 px. Let background materials bleed. Use spacing tokens from 4 through 160 px. Reserve pill shapes for actions. Prefer unboxed editorial compositions.

## Engine and motion

Direction runs from a fine lower-left construction drawing toward a solid upper-right frame. Keep the orange optical axis aligned across exploded components. Use brushed blue metal, thin beveled glass, ceramic traces and a soft grounding shadow. Confirm real dimensions before adding measurement labels. Shift to warm photographic materials for work. Only approved client captures may represent delivered projects.

Reveal headings by line, never pixel by pixel. Use a decelerating ease for entry and symmetric easing for layer selection. Feedback 180 ms, service selection 480 ms, image mask 740 ms and heading entry 800 ms. Reverse scroll reconstructs the layers. Keep descriptions available throughout. Reduced motion uses immediate states and a static render. No entry timer, flashing core or mandatory drag.

## Next review

Compare the board with the supplied references, confirm the wordmark and font direction, then test page compositions at 390, 768 and 1440 px with the actual typefaces. Check 320 px reflow, 200% zoom, reduced motion and focus before approval. Phase 2 covers layouts. Phase 3 covers modeling and rendering.
