# Validation — 28 December 2026

- JavaScript syntax checks passed.
- Seven backend/export integration tests passed: authentication, draft/publish isolation, hidden content, restoration, CSRF/origin/logout, private uploads, content validation, contact throttling and static packaging.
- Browser reviewed in light and dark mode; portrait aspect ratio corrected.
- Compact/mobile layout checked; closed mobile navigation removed from focus order.
- Private editor sign-in/sign-out and draft project creation/saving tested on an isolated database. A post-submit sign-in bug was fixed and retested.
- Private lab loaded its WebGL assembly. Separation slider reached 100%; manual speed control changed the simulated position.
- Source and static artifact contain no screenshot assets, passwords, sessions, inbox messages or private drafts.
- GitHub deployment requires authenticated repository write access and Pages enabled. Local tests do not establish a successful remote deployment.

Actual CAD, videos and publications were not supplied; their real project content has not been validated. The generic motion model is illustrative only.

## Contact and motion update

Seven JavaScript checks cover Formspree request construction, success-only handwriting, error preservation, honeypot filtering, theme sweep/reduced motion, scroll assembly reversal, and restored handwriting cadence. External sends are mocked: the Formspree account recipient and actual inbox delivery are not independently verified. The public form ID matches the old portfolio.

## Reference-matched theme and submission update

- Inspected the silent Theme Motion clip, including both light-to-dark and dark-to-light sweeps. New appearance enters from the left with a rounded leading edge and brief blur.
- Nine JavaScript tests and seven backend/export tests passed; syntax checks, vendor build and static export passed.
- Headless Chrome verified the real View Transition animation, both theme directions, reduced motion on load, and no horizontal overflow at 390 px width. Temporary captures were visually inspected outside the repository.
- A mocked successful Formspree response verified fast Submitted-before-smile ordering, pointer tracking, click and Enter wink behavior. No real contact message was sent.
- Home roles and footer signature retain their approved slower timing. The smile uses a native keyboard/touch-capable button with an accessible name.

## Owner recording refinement

The 28 December screen recording was inspected at 8 frames per second around 0.60–1.35 s. The 620 ms sweep now carries its rounded front beyond the viewport rather than flattening at the right edge. Headless Chrome checked native snapshots plus forced fallback in both directions, including a scrolled contact section and overlay cleanup. Temporary captures were reviewed outside the repository. The fallback also has success/interruption cleanup checks.

## Icon origin and contact refinements

Twelve JavaScript tests and seven backend tests passed. The normal handwriting cadence is restored for Submitted; the smile follows completion. Browser checks verify that the animation origin matches the actual icon center, successful submission of a mocked two-character message, hidden provider note, confirmation visibility, and the existing fallback/mobile/reduced-motion behavior. Confirmation emails remain deferred at the owner’s request.

## Always-on theme animation

The owner explicitly requested theme motion regardless of OS Reduce Motion. The theme effect now updates snapshot masks directly in JavaScript, with no reduced-motion early return and no dependency on native transition/animation APIs. Eleven JavaScript tests passed. Headless Chrome with Reduce Motion enabled verified moving intermediate masks and cleanup in both directions. The actual in-app browser also reported Reduce Motion enabled while displaying intermediate circle masks on both switches, followed by successful cleanup. No desktop screenshots were used.
