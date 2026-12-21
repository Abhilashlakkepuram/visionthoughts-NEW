# Homepage review

Open http://localhost:3400. Restart with npm run build and npm run start -- -H 127.0.0.1 -p 3400. The site remains noindex. Only the homepage is implemented locally.

In PowerShell set $env:URL='http://127.0.0.1:3400' then run node tests/home.mjs, node tests/access.mjs and node tests/journey.mjs. Playwright uses installed Chrome with SwiftShader. The home suite captures desktop, tablet and mobile views and checks the final DOM with axe. The access suite covers no script, no WebGL, reduced motion and touch gestures. The journey suite exercises actual canvas picking, keyboard and anchor navigation. Browser emulation does not establish real mobile GPU performance.

The portfolio foregrounds are from https://visionthoughts.com/images/case-studies/ using the filenames sharadha-collections.jpg, kiran-interiors.jpg and galwarcc.jpg. The three WebP settings are original generated environments for presentation. They are not client photography. The Sharadha destination currently presents a coming-soon page. Confirm republication rights and copy before any launch. The project links, studio and policies are external. Enquiries use the published email and phone number.

The active 3D service view reuses the hero renderer, carrier and chassis. Switching sections moves the canvas. The static posters are generated from the real scene. Set POSTER=1 when running the home suite to refresh the services poster. The review folder also retains the earlier hero-only captures.
