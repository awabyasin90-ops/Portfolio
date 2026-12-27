# Contact — simple and honest

Status: implemented foundation, 28 December 2026. User approvals in the conversation supersede the historical reference brief.

## Agreed design

Email, LinkedIn and GitHub links, plus a short contact form. The Python deployment stores submissions in the private inbox. GitHub Pages opens a prepared email draft, with explicit wording.

## Content and behavior

Never pretend the static site sent email. The user sends the draft in their email application. Python form uses server validation, a honeypot and rate limits. Message deletion is explicit.

## References

User-approved old portfolio Contact page; R10 simple professional ending.

Reference sites are inspiration. Their text, identity, assets and project results are not portfolio content. Screenshots are not stored as assets.

## Implementation

app/main.py; app/static/app.js; app/static/admin.js

## Boundaries and next content

GitHub Pages has no Python backend. A separately hosted Python deployment can receive inbox messages.
