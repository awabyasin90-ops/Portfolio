# Private admin — ownership of content

Status: implemented foundation, 28 December 2026. User approvals in the conversation supersede the historical reference brief.

## Agreed design

Password-protected /admin, absent from public navigation. Edit profile, upload media, add/reorder/hide/delete projects, skills and courses, view inbox, restore saved drafts. Save draft → Preview → Publish.

## Content and behavior

HttpOnly SameSite session cookie; production Secure cookie; CSRF token and origin checks; scrypt password storage using Python standard library; upload validation and random filenames. Draft media requires authentication. Thirty saved draft revisions retained.

## References

User requirement: easy adding/deleting and no public admin entry.

Reference sites are inspiration. Their text, identity, assets and project results are not portfolio content. Screenshots are not stored as assets.

## Implementation

app/main.py; app/templates/admin.html; app/static/admin.js; app/static/admin.css

## Boundaries and next content

The admin runs in Python locally or on a Python host. It is not included in the GitHub Pages artifact. See ../../operations/README.md.
