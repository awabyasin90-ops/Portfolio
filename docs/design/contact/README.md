# Contact — established account and honest confirmation

Email: awab.yasin.eng@gmail.com. Location: Istanbul, Turkey.

The heading and contact details follow the old portfolio. The replacement Formspree ID, `xpprbarq`, is used on GitHub Pages until migration to Python hosting. The ID is public routing information, not an API secret. The receiving account there is managed in Formspree; changing the displayed email alone does not change its recipient. Python always saves messages in the private inbox and queues English confirmation emails.

The owner can edit the static site's Formspree ID in the private Profile editor. Submissions send name, email and message as JSON to Formspree on Pages or `/api/contact` on Python. The button disables while pending; errors preserve the visitor’s text. Only a successful response resets the form and draws the red, underlined “Submitted” once. The public form does not show a provider-processing note. No external test email was sent during implementation.

If the ID is removed, GitHub Pages clearly opens an email draft instead. External Formspree submissions are managed in that account, not duplicated into the local inbox. Formspree account limits, spam filtering and recipient verification still apply. Python does not depend on the Formspree ID.

References: user-approved old portfolio Contact page; [Formspree AJAX guide](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/); [History of Software Design](https://historyofsoftware.org/) for the handwritten confirmation idea.

Implementation: app/static/contact.js, app/static/handwriting.js, app/static/app.js, app/templates/index.html. Reference screenshots are not stored as assets.

Success motion: normal-paced letter-by-letter “Submitted” plus underline, then a drawn smile with pointer-following eyes and a tap/keyboard wink. The sequence appears only after a successful service response and resets on another submission or viewport re-entry.

Messages remain required, but the 10-character minimum has been removed from the browser and Python inbox validation. Short messages such as “Hi” are accepted. The usual 5,000-character maximum is unchanged.

The owner subsequently approved a Python/Gmail confirmation system in English only. Messages and queued confirmations are saved atomically. Local testing captures private email previews; actual sending requires the new Gmail account and app password. Inbox delivery statuses distinguish previews, queued mail, Gmail acceptance and failures. See [email operations](../../operations/email/README.md) for the exact approved message, setup and remaining deployment steps.
