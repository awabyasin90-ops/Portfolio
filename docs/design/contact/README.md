# Contact — established account and honest confirmation

## Current delivery: EmailJS

EmailJS now takes precedence on both hosts. The main template `template_gumdvam` sends the visitor message to Awab; its server-linked template `template_ksmerjh` sends the fixed English thank-you to the visitor. The public key is browser-safe; no Gmail password is published. Messages go to Gmail and EmailJS history, not the private Python inbox. Both templates and their link were saved in the dashboard, but real delivery remains untested. See [EmailJS setup](../../operations/email/emailjs.md).

The following records the earlier Formspree configuration, retained as an inactive alternative.

Email: awab.yasin.eng@gmail.com. Location: Istanbul, Turkey.

The heading and contact details follow the old portfolio. The replacement Formspree ID, `xpprbarq`, is used by both the local preview and GitHub Pages. The ID is public routing information, not an API secret. The receiving account there is managed in Formspree; changing the displayed email alone does not change its recipient. The configured Formspree endpoint takes priority on both hosts, so local and public testing use the same delivery path.

The owner can edit the Formspree ID in the private Profile editor. Submissions send name, email and message as JSON to the configured Formspree endpoint on both hosts. The button disables while pending; errors preserve the visitor’s text. Only a successful response resets the form and draws the red, underlined “Submitted” once. The public form does not show a provider-processing note. No external test email was sent during implementation.

If the ID is removed, GitHub Pages clearly opens an email draft instead. External Formspree submissions are managed in that account, not duplicated into the local inbox. Formspree account limits, spam filtering and recipient verification still apply. With no Formspree ID, Python uses `/api/contact` and the private inbox/Gmail queue.

References: user-approved old portfolio Contact page; [Formspree AJAX guide](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/); [History of Software Design](https://historyofsoftware.org/) for the handwritten confirmation idea.

Implementation: app/static/contact.js, app/static/handwriting.js, app/static/app.js, app/templates/index.html. Reference screenshots are not stored as assets.

Success motion: normal-paced letter-by-letter “Submitted” plus underline, then a drawn smile with pointer-following eyes and a tap/keyboard wink. The sequence appears only after a successful service response and resets on another submission or viewport re-entry.

Messages remain required, but the 10-character minimum has been removed from the browser and Python inbox validation. Short messages such as “Hi” are accepted. The usual 5,000-character maximum is unchanged.

The owner subsequently approved a Python/Gmail confirmation system in English only. Messages and queued confirmations are saved atomically. That backend remains available when the Formspree ID is cleared on Python. It is not involved in the currently selected Formspree flow, and it now saves enquiries to the admin inbox and separately queues a full owner notification and a visitor thank-you. Inbox delivery statuses distinguish previews, queued mail, Gmail acceptance and failures. See [email operations](../../operations/email/README.md) for the exact approved message, setup and remaining deployment steps.

Current expectation: Formspree sends submission notifications to the verified recipient selected in its dashboard. The sender receives an email only when an Auto Response action is configured there; it is not enabled by adding an endpoint URL. [Formspree documents autoresponses on Professional and Business plans](https://help.formspree.io/articles/plugins/sending-a-confirmation-or-response-email). The website does not promise a confirmation email based only on a successful form submission.
