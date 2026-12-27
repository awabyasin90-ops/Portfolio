# Sidebar — compact, discoverable navigation

Status: implemented foundation, 28 December 2026. User approvals in the conversation supersede the historical reference brief.

## Agreed design

One scrolling page: Home → About → Projects → Skills → Courses → Contact. Compact desktop rail expands on hover or keyboard focus; Keep open pins it. Mobile has a visible menu button. Active section follows scrolling.

## Content and behavior

Portrait, name, links, theme switch. Experience, Engineering Log, CV and admin links are absent. Escape closes pinned navigation. No tilt or rotation.

## References

User’s selection from https://ashisha26.github.io/ and the old local portfolio.

Reference sites are inspiration. Their text, identity, assets and project results are not portfolio content. Screenshots are not stored as assets.

## Implementation

app/templates/index.html; app/static/style.css; app/static/app.js

## Boundaries and next content

Touch uses a button because hover is unavailable.
