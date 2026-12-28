# Light / dark appearance

## Approved behavior

Neutral grayscale base. Light paper #f7f7f5, surface #ffffff, ink #242424, red #d72d43. Dark paper #1e1e1e, surface #272727, ink #f1f1ed, red #ff626f. A 620 ms rounded reveal grows from the center of the appearance icon. The origin is measured before changing theme, so both the collapsed icon and expanded “Change appearance” button start at the icon, rather than at the label or screen edge. Its radius covers every viewport corner; the incoming content briefly softens, then sharpens. Both theme directions use the same origin. The icon turns with the change. Temporary inert snapshots are revealed by direct requestAnimationFrame updates to clip-path and blur, without CSS animations or the Web Animations / View Transition APIs; the owner explicitly requested this theme animation to run even when OS Reduce Motion is enabled. Persist choice locally. No purple/lavender palette.

## Source files

app/static/style.css; app/static/app.js

## Review

Open the private /lab after signing in. No screenshots retained. Use the shared component when adding project content; do not duplicate motion code.

Reference: [Rauno — Theme Motion](https://rauno.me/craft). Original implementation adapted to this portfolio’s grayscale palette.

Reference inspection: the silent [Theme Motion clip](https://cdn.rauno.me/theme-motion.mp4), especially 1.25–1.75 s and 2.55–3.15 s. Inspected as video frames; no reference media is shipped with the site.

Latest timing/shape reference: the owner’s 6.7-second screen recording (28 December 2026), especially 0.60–1.23 seconds. Both modes enter from the left; the rounded front exits beyond the viewport. The recording is reference evidence only and is not shipped.

Latest owner clarification overrides the earlier fixed left-edge wave: the motion must originate at the clicked appearance icon. Mobile and scrolled layouts use viewport coordinates from the icon’s current bounding box.

Verified in the actual Codex in-app preview with Reduce Motion enabled: intermediate circle masks were visible for both directions, the control stayed busy during the sweep, and snapshots were removed afterward. Other site effects keep their existing motion preferences.
