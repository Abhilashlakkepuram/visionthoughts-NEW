# Vision Engine • Phase 2

Local production preview at http://localhost:3200. Restart with npm run build then npm run start -- -H 127.0.0.1 -p 3200. Use npm run dev for editing. Node 26.13.1 and npm 11.20 were used. The root is static HTML with noindex for review. Other homepage sections are out of scope. Links temporarily point to the existing domain. Confirm the work anchor and legacy pages before publication.

## Chrome screenshots

|Viewport|Opening|Draft|Explode|Align|Lock|
|---|---|---|---|---|---|
|1440 × 900|[opening](desktop-opening.png)|[draft](desktop-draft.png)|[explode](desktop-explode.png)|[align](desktop-align.png)|[lock](desktop-lock.png)|
|768 × 1024|[opening](tablet-opening.png)|[draft](tablet-draft.png)|[explode](tablet-explode.png)|[align](tablet-align.png)|[lock](tablet-lock.png)|
|390 × 844|[opening](mobile-opening.png)|[draft](mobile-draft.png)|[explode](mobile-explode.png)|[align](mobile-align.png)|[lock](mobile-lock.png)|

Run $env:URL='http://127.0.0.1:3200' in PowerShell followed by npm run review. The script regenerates screenshots at 0%, 8%, 24%, 75% and 100% and exports the actual WebGL canvas as two transparent WebP posters. It uses installed Chrome and SwiftShader. It checks viewport overflow, stage markers, Escape on narrow layouts, accessibility with axe at the locked state and three poster fallbacks. Hardware frame rate and real touch devices are unverified.

## Model handoff

Edit app/model.ts in millimetres and run node tests/export.mjs to regenerate vision-engine.glb. Import into Blender as glTF. The parent scales local units to metres. Each part has its own centered pivot and the camera-facing axis is local +Z. Closed pivot Z positions in order are 8, 5, 3, 0, −3 and −7. The web renderer constructs meshes directly, so the GLB is an editing handoff without animation tracks. Browser shader detail, environment and glow do not transfer into Blender.

The visual target was a slim blue instrument with an illuminated ceramic carrier. The opening combines wireframe and metal before the four scroll states. Lock contracts the heading to reserve contrast. Unlike the offline storyboard, transmission uses transparent shading, the contact shadow is a soft procedural sprite, and the core is a rounded emissive insert. Further art tuning could add refraction, denser PCB etching and machined recesses. Do not publish generated portfolio imagery.
