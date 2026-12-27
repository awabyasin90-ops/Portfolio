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

Seven JavaScript checks cover Formspree request construction, success-only handwriting, error preservation, honeypot filtering, theme origin/reduced motion, scroll assembly reversal, and restored handwriting cadence. External sends are mocked: the Formspree account recipient and actual inbox delivery are not independently verified. The public form ID matches the old portfolio.
