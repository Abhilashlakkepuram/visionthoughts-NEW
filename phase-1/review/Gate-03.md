# Vision Thoughts • Homepage art direction and motion

Review desktop.png and mobile.png for overall rhythm. Use mobile-detail.png from Services onward, superseding the small process row and misdirected callout in mobile.png. Use states.png for alternate work chapters, project controls and the selected service description. assembly.png is a sequence study. These are painted design frames. Do not ship as pages or map screenshots onto moving planes.

## Shot specification

Build one local-Z assembly in Blender, millimetres, origin at the ceramic carrier. Front view 128 × 72, corner radius 7, 0.8 bevel with weighted normals, 8-wide rim. Four recessed M3 heads at ±56, ±28 on the rim. Aperture 112 × 56. Front to rear thicknesses in mm are bezel 4, lens 2, optical spacer 2, PCB carrier 4, diffuser 2, rear chassis 6. Six parts total 20 closed with flush mating faces. Seat a faceted 26 × 10 × 4 amber insert within the carrier cutout. Use a removable 0.2 clearance along the pocket walls. Center the insert and traces on the same axis. Explode by adding 38 mm per gap relative to closed transforms. Front draft outlines are duplicates of edge curves, with no additional physical mass. The six service illustrations are alternate surface graphics on the exploded layers.

Brushed cobalt shell metalness 1, roughness .26, shallow longitudinal grain. Lens IOR 1.46, roughness .07, pale blue bevel. Satin ceramic roughness .48, baked trace normals. Tangerine emission confined to the insert, amber reflection on adjacent faces only. Large overhead left softbox, cool rear strip one stop lower, frontal bounce two stops lower. Use a pale blue cyclorama, elongated right shadow and contact occlusion. Keep lettering outside specular streaks.

Start with a 55 mm full-frame equivalent camera, 48° off the plate normal, 12° elevation, roll for a 14° ascending projected axis. Target carrier. During closure arc to 24° and 8°, ease roll to 6°, move in up to 15% and recenter on bezel. Frame by projected bounds, keeping 6% edge safety. Mobile uses 65 mm and fits width, no pointer motion. Values are look-development starting points. Generate dimension leaders from the model or omit them. The generic 26.5° in the concept is unverified.

## Scroll and interaction cue sheet

|Cue|Trigger and duration|Picture and action|Exit and accessible state|
|---|---|---|---|
|Navigation|First paint, 180 ms feedback|Wordmark and real links present. Underline grows toward arrow. Mobile Menu opens a vertical sheet over 250 ms.|Escape closes and returns focus. Keep Start a project first in menu.|
|Draft 01|First 0–300 ms when ready|Keep the mixed-material poster visible. Trace only the front edge paths as in the blueprint study. Heading rises 12 px inside a line mask once.|Skip motion if late load or user already scrolling. No full-screen intro.|
|Explode 02|0–25% hero travel|Hold full separation. Reveal remaining lens edges and leader dots. Pointer tilt capped at 2°. Orange axis remains steady.|Stop tilt on exit. Freeze here for reduced motion.|
|Align 03|25–75%|Dissolve outlines into physical faces. Ramp gaps from 38 to 10 mm. Start camera arc. Engage rear layers first, stagger 4% per gap.|Clamp each gap at zero. Reverse by scroll position without queued tweens.|
|Lock 04|75–95%|Close final 10 mm with smooth deceleration. Seat bezel. Highlight crosses once, then settles. Shadow tightens.|No shake, flash or forced pause.|
|Work entry|95–100% into next section|Draft line follows the first ivory curve. Fabric fills from lower left over 740 ms. Heading stays visible.|Native scroll, no wheel interception. Mobile removes camera travel and pinning.|
|Work 01–03|Previous, Next or horizontal swipe, 740 ms|0–160 ms fade caption, 100–600 ms wipe along fabric fold, wall reveal or horizon, 480–740 ms settle new title and index. Reverse mask for Previous.|Stable focus on control. Announce index and title once. No autoplay. Title and View project go to the case.|
|Case transition|Follow link, 420 ms|Expand shared screen bounds to case cover while environment fades. Back restores slide, scroll and focus.|Plain link when motion unavailable. Never delay routing for an asset.|
|Services entry|First 40% of section visibility|Reopen chassis into six parallel annotated faces. Hold carrier center steady. Default to development.|Avoid animation when deep-linked to a service.|
|Select service|Click, tap or keyboard, 480 ms|0–120 ms retract previous leader. 80–360 ms lift new plate 12 mm toward camera, dim neighbors. 240–480 ms reveal matching copy and underline. Interrupt from current pose.|Separate explore link. No navigation on hover. Use native buttons with pressed state and visible focus.|
|Studio|Section enters, 600 ms|Connect five nodes at 120 ms intervals. Vertical on narrow screens. Each step opens its explanation in place.|Use disclosures with expanded state. Keep studio link independent.|
|Close|Footer enters, 500 ms|Line lands on blue field. Reveal heading together. CTA arrow moves 3 px on hover or focus.|Start a project opens /contact. No magnetic hit target.|
 
Disable masks, parallax and scroll effects for reduced motion. Show final content immediately. Maintain equivalent HTML links, service summaries and project list without scripts. Pause rendering outside view. Use one canvas with two camera presets and an opaque poster if the context fails.

## Copy and destinations

One H1 “Ideas take shape.” Intro as shown in both hero designs. Explore our work jumps to Selected work, with a separate /work link. Keep a short sentence above the controls in the deployed composition. Use both arrows and View project from states.png on all slides.

- Sharadha Collections — “A digital showcase for traditional sarees sold through live sessions.” /work/sharadha-collections
- Kiran Interiors — “Explore residential and commercial interiors.” /work/kiran-interiors
- GAL WAR CC — “A landing page introducing a battle royale game to players.” /work/gal-war-cc

Under “Every detail, engineered.” reserve three lines for the selected explanation and link. Keep all six descriptions available in source. In compact mode replace the desktop strategy tagline with this detail.

|Surface|Label and sentence|Path under /services/|
|---|---|---|
|Blueprint|Web design — Plan the pages customers need to find their way around.|web-design|
|Code|Web development — Custom websites, content management and integrations.|web-development|
|Product grid|E-commerce — Connect product discovery, payment and order handling.|ecommerce-development|
|Device|Mobile apps — Decide which customer tasks belong on a phone.|mobile-app-development|
|Signal|Digital marketing — Connect search and campaigns to calls and enquiries.|digital-marketing|
|Rack|Hosting — Clarify who manages updates, backups and recovery.|web-hosting|

Studio disclosures answer in order: What should visitors do? Which screens support that task? How will information move? What needs checking across devices? Who takes over after release? Show “From our studio in Hyderabad” and /studio. Use mobile-detail closing question and contact CTA across widths. Include /work, /services, /studio, /privacy and /terms below, plus verified contact details only. Additional captions, legal links and disclosure text are handoff requirements beyond the overview renders.

## Design checks and remaining tests

Reference 1 anchors the dark headline opposite the cobalt rear frame. Reference 2 establishes alternating blue and ivory fields. Retain the diagonal, continuous measurement line and textile foreground. Differentiate through the closed lens, architecture and gaming transitions and editorial process timeline. Avoid repeated panels and decorative process pills. The hero and Sharadha framing remain particularly close to the supplied examples.

- At 1440 the 1024-wide study implies about 80 px outer margins. Keep 72–84 px. Give a 340 px measure to the lower-right intro. At 768 move the intro below the object, use 32 px gutters, two columns for services and vertical process steps. Below 768 use 16–24 px gutters and independent artwork crops.
- The 724-wide detail at 390 implies about 25 px margins and 48 px service rows. At 320 those rows would shrink to 40 px. Enforce 48 px minimum and change to one column below 380 or whenever text wraps. At 390 two 165 px columns fit within 350 px with a 20 px gap. Allow longer labels to wrap. Keep 44 px controls around small arrow art on both layouts.
- Overview mobile hero copy is roughly 15 px at 390. Increase to 17/24 px. Body minimum 16, service titles 28–34, H1 64–70 at 390. Relax tracking if letters touch. Use actual Manrope 800/500 and IBM Plex Mono 400 proofs before sign-off. Artwork lettering is approximate.
- Palette checks from tokens.json give ink/ice 16.99, blue/sky 6.02, ivory/royal 7.53. Keep text on opaque safe areas. Add an ivory caption backing on photography and ink backing on gaming scenes. Avoid white on orange (2.71). Test focus, zoom, screen readers, real font wrapping, GPU performance and keyboard behavior in a future authorized prototype. Raster review cannot certify those.
 
## Production inventory and release dependencies

1. Author the editable model, named pivots and camera rig. Check orthographic alignment, self-intersections and bolt continuity. Export compressed desktop and mobile GLBs, texture atlases and separate poster renders. Target 2 MB and 800 KB respectively. Compare frame 02 to the first reference on both devices.
2. Replace generated laptop and project screens with authorized captures. Obtain textile and model releases, interiors photography credits, and licensed game key art. The pictured Hyderabad Residency, game environment, controls and space-strategy description are invented visual stand-ins. Do not publish. Verify all service capabilities and project roles.
3. Draw six consistent SVG surface masks in the order above. Replace generated code with a syntax glyph. Reuse the approved path wordmark, self-host licensed fonts, draw responsive leader paths and prepare individual image crops. Avoid embedding text in the backgrounds.
4. Before release inspect 320, 390, 768, 1024, 1440 and 1920, 200% zoom and disabled motion/WebGL. Verify server HTML, heading order, every route and enquiry path. Gate 03 is for visual direction and choreography. Production and client release remain separate decisions.
