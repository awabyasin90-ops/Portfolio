# Contact — established account and honest confirmation

Email: awab.yasin.eng@gmail.com. Location: Istanbul, Turkey.

The heading and contact details follow the old portfolio. Its existing Formspree ID, `mzezdevo`, is reused on both GitHub Pages and the Python preview. The ID is public routing information, not an API secret. The receiving account is managed in Formspree; changing the displayed email alone does not change its recipient.

The owner can edit the Formspree ID in the private Profile editor. Submissions send name, email and message directly to Formspree using JSON. The button disables while pending; errors preserve the visitor’s text. Only a successful response resets the form and draws the red, underlined “Submitted” once. The public form does not show a provider-processing note. No live test message was sent during implementation.

If the ID is removed, Python falls back to its private inbox and GitHub Pages clearly opens an email draft instead. External Formspree submissions are managed in that account, not duplicated into the local inbox. Formspree account limits, spam filtering and recipient verification still apply.

References: user-approved old portfolio Contact page; [Formspree AJAX guide](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/); [History of Software Design](https://historyofsoftware.org/) for the handwritten confirmation idea.

Implementation: app/static/contact.js, app/static/handwriting.js, app/static/app.js, app/templates/index.html. Reference screenshots are not stored as assets.

Success motion: normal-paced letter-by-letter “Submitted” plus underline, then a drawn smile with pointer-following eyes and a tap/keyboard wink. The sequence appears only after a successful service response and resets on another submission or viewport re-entry.

Messages remain required, but the 10-character minimum has been removed from the browser and Python inbox validation. Short messages such as “Hi” are accepted. The usual 5,000-character maximum is unchanged.

Confirmation emails were requested, then explicitly deferred by the owner on 28 December 2026. No autoresponse was enabled or test email sent.
