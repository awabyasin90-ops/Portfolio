# EmailJS setup — GitHub Pages and Python preview

Selected on 28 December 2026 to send an owner notification and an English thank-you without a VM or polling job. The Gmail service has been added in the user's EmailJS dashboard. Both templates were saved and their link verified in the EmailJS dashboard. Main template: `template_gumdvam`; linked thank-you: `template_ksmerjh`. The portfolio now selects EmailJS using the primary Gmail service and browser-safe public key. Formspree `xpprbarq` is retained as an inactive configuration. Real delivery still needs an authorized test; no test emails have been sent.

## 1. Main template: Portfolio contact

Create a Contact Us template in Email Templates. Use:

| Field | Value |
| --- | --- |
| To Email | `awab.yasin.eng@gmail.com` (fixed) |
| From Name | `Awab Portfolio` |
| From Email | Enable the default email address |
| Reply To | `{{email}}` |
| Subject | `New message from your portfolio` |

Content:

```text
Name: {{name}}
Email: {{email}}

Message:
{{message}}
```

Keep CC/BCC empty. Save and record its Template ID. The site sends only `name`, `email`, and `message`. If using HTML, use escaped double-brace variables rather than raw triple-brace interpolation.

## 2. Thank-you template: Portfolio thank you

Create a second, plain template; remove any prebuilt paid branding or attachments.

| Field | Value |
| --- | --- |
| To Email | `{{email}}` |
| From Name | `Awab Yasin` |
| From Email | Enable the default email address |
| Reply To | `awab.yasin.eng@gmail.com` |
| Subject | `I got your message` |

Content:

```text
Hi,

Thank you for contacting me through my portfolio. I received your message and will reply personally as soon as I can.

Awab Yasin
```

Keep the thank-you body, subject and sender fixed. Do not insert visitor-provided text in them. Save. In the MAIN contact template's Auto-Reply / Linked Template setting, select this thank-you template and save again. Do not link the templates in both directions. The browser calls only the main template; EmailJS performs the linked send.

## 3. Connect the portfolio

Get the **Public Key** from EmailJS account settings. This is a browser-visible identifier, not a Gmail app password or EmailJS private key. Never put private credentials in the profile.

The portfolio admin Profile supports:

- `emailjs_service_id`: the Gmail service ID, or blank to use EmailJS's primary service.
- `emailjs_template_id`: the MAIN contact template ID, not the thank-you ID.
- `emailjs_public_key`: the account Public Key.

Both main template ID and public key must be supplied together. After saving and publishing, complete EmailJS configuration takes priority over Formspree on preview and Pages. Leave both blank to retain Formspree. No automatic provider fallback occurs after a failed/uncertain send, to avoid duplicate notifications. Restart Python after server changes so its connection policy permits the EmailJS API.

EmailJS submissions are visible in Gmail and EmailJS delivery history; they are not copied into the Python `/admin` inbox. Gmail app-password settings in `.local` are separate and unused by this route. UI success means the service accepted the request, not proof both emails reached an inbox.

## 4. Verify before public activation

Check the linked template, fixed owner recipient and fixed thank-you content in the dashboard. Configure supported spam protection before public rollout; a client honeypot alone is insufficient. EmailJS supports reCAPTCHA on the main template, but enabling it also requires adding the widget/token to this site's form (not implemented yet). Do not enable a required token without that integration.

Use an explicitly authorized test submission and a recipient the owner controls. Check owner notification, visitor receipt, Reply-To, spam folders and BOTH EmailJS history records. Mocked repository tests do not send emails or prove dashboard linkage or real delivery.

Current free allowance: 200 requests/month and two templates. A main email plus linked reply consumes two requests, allowing at most 100 complete pairs before tests or other usage. Gmail limits also apply. No scheduled checking is needed, and delivery within five seconds is not guaranteed.

Sources: [API send](https://www.emailjs.com/docs/rest-api/send/), [templates](https://www.emailjs.com/docs/tutorial/creating-email-template/), [linked reply](https://www.emailjs.com/docs/user-guide/auto-reply/), [pricing](https://www.emailjs.com/pricing/), [CAPTCHA](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/).
