# Build and publishing tools

`build.mjs`: prepare local Three.js modules. `sync_public.py`: export visible published data and referenced media. `export_site.py`: build the static GitHub Pages artifact. See [operations](../docs/operations/README.md).

`configure_email.py` prompts locally for the dedicated Gmail account and hidden app password, saving owner-only settings in ignored `.local/email.json`. See [email setup](../docs/operations/email/README.md). It never sends a test email.
