# Validation

Integration tests cover authentication, CSRF/origin checks, draft/publish separation, hidden projects, revision recovery, upload privacy, contact validation and static export. Tests use temporary data and mock publication side effects. Run `python -m unittest discover -s tests -v`.

Email tests verify atomic contact/outbox writes, private capture mode, recipient validation, repeat-recipient suppression, SMTP TLS ordering, restart/retry recovery, concurrent queue claims, sanitized failures and mode isolation. SMTP is mocked: no real credentials or external delivery. JavaScript tests verify consistent Formspree routing on the preview and public site, plus Python inbox fallback when no Formspree ID is configured; run `npm test`.

The two-email backend is tested for owner content and Reply-To, fixed visitor text, independent recipient limits, legacy outbox migration, and background processing through the running application lifespan.
