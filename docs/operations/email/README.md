# Contact confirmations — Python + Gmail

Current direction: use [EmailJS with a linked thank-you template](./emailjs.md) for the free GitHub Pages site. EmailJS templates are saved and linked, and the website configuration now selects EmailJS. Real delivery remains untested. The Python/VM instructions below are an optional alternative, not a required next step.

Approved on 28 December 2026: **English only**, sent after a visitor's message is saved. The Python backend now queues two independent emails: a full enquiry notification to the owner and a fixed-text confirmation to the visitor. The private `/admin` inbox also keeps the enquiry. Replies to the confirmation go to **awab.yasin.eng@gmail.com**. The owner configured the sender as `awab.yasin.eng@gmail.com`; credentials stay only in the private settings file.

## What the visitor receives

Subject: **I got your message**

```text
Hi,

Thank you for contacting me through my portfolio. I received your message and will reply personally as soon as I can.

Awab Yasin
```

The visitor's name and message are never inserted into the visitor confirmation subject, body, sender or Reply-To. Only a validated, single recipient address is used. The separate owner notification has the fixed subject “New message from your portfolio”, includes the visitor's details and message as plain text, and sets Reply-To to the validated visitor address. The form's “Submitted” animation means the enquiry was saved; it does not promise email delivery.

## Local testing now

For isolated Python-backend testing, clear the EmailJS template ID and public key as well as the Formspree ID in the draft, publish locally and configure `capture` mode first. Without explicit email settings, local Python defaults to capture mode. Submit the form at `http://127.0.0.1:8770/`, then open the private Inbox at `/admin`. Choose **Refresh inbox** to see processing complete. The status says **Confirmation preview saved — no email sent**. The `.eml` file is stored under `.local/email-previews/` with owner-only permissions; open it locally to inspect the email. This folder is not publicly served, exported or committed.

Each contact is saved together with both queue entries in one database transaction. A separate worker processes the queue without delaying the visitor's response. Capture mode makes no network connection. Production defaults to `off` unless explicitly configured.

Tests use isolated temporary databases and mocked Gmail connections, never the owner's real inbox or credentials:

```sh
python3 -m unittest discover -s tests -v
npm test
```

## Connect the new Gmail account later

1. Create the separate Gmail account for the portfolio.
2. Turn on 2-Step Verification and create an app password. Google documents the requirements and account restrictions in [Sign in with app passwords](https://support.google.com/mail/answer/185833?hl=en). Use an app password, not the normal account password.
3. From the repository directory, run:

   ```sh
   python3 scripts/configure_email.py
   ```

   Enter the dedicated Gmail address and the app password at the local prompts. Password input is hidden. Do not paste it into chat, source code, frontend settings or a GitHub issue. The script stores it in ignored `.local/email.json` with owner-only permissions. It sends no email.
4. Restart the Python server. The Inbox banner should now say Gmail confirmations are enabled.
5. Send a new test enquiry using an email address you own. Check both the private Inbox and the recipient mailbox (including Spam). **Confirmation accepted by Gmail** means SMTP acceptance, not guaranteed inbox placement.

To return to local previews or disable sending, run one of these and restart:

```sh
python3 scripts/configure_email.py --mode capture
python3 scripts/configure_email.py --mode off
```

The configuration script replaces the previous settings, removing saved credentials in capture/off modes. Previously captured or disabled messages are never automatically sent when Gmail is enabled. Pending SMTP confirmations resume when SMTP mode is enabled again. Failed messages are kept for review, not automatically re-enqueued after changing credentials.

For a server deployment, inject `PORTFOLIO_EMAIL_MODE=smtp`, `GMAIL_USERNAME`, `GMAIL_APP_PASSWORD`, and optionally `PORTFOLIO_REPLY_TO` and `PORTFOLIO_OWNER_EMAIL` through the host's private environment, or place `email.json` in the persistent `PORTFOLIO_DATA` directory. Environment values override the file. No `.env` file is loaded automatically. Restart after configuration changes. The client never receives these values; admin status exposes only the delivery mode.

## Delivery behavior and limits

- Gmail SMTP uses `smtp.gmail.com:587`, STARTTLS with certificate verification before authentication, and a 15-second socket timeout. The pinned `certifi` CA bundle supplies trust roots on macOS installations where Python's system certificate path is empty; certificate and hostname checks remain enabled. Install the updated requirements before starting the server.
- Temporary failures retry after 1 minute, 5 minutes, 15 minutes and 1 hour, up to five attempts total. Authentication, recipient, certificate and permanent SMTP errors stop retries. Messages remain in the inbox regardless of email failure.
- Queue claims are transactional. After a worker crash, a claim can be recovered after five minutes. A stable Message-ID is reused. SMTP cannot guarantee exactly-once delivery: a crash or lost connection after Gmail accepts an email can lead to a duplicate on retry.
- The form retains its honeypot and four submissions per IP per hour. Visitor confirmation is limited to one per recipient per 24 hours; additional enquiries are still saved and each receives its own owner-notification job. This reduces repeated-email abuse but is not proof that a visitor owns an address. Monitor sending volume and add stronger anti-abuse controls if publicly targeted.
- Deleting an inbox message also removes its queued confirmation and local preview. Delivery already handed to the worker/Gmail cannot be recalled.
- Back up the SQLite database, including its outbox, alongside private media. Keep credentials and backups private. Use persistent storage on the future VM, HTTPS, and a single application worker. Do not enable local Git auto-push on the hosted server.

## Hosting boundary

Complete EmailJS configuration now takes priority on both hosts. With EmailJS disabled, the retained Formspree ID posts to `https://formspree.io/f/xpprbarq`. To select the Python inbox/Gmail path later, clear the Formspree ID on the Python deployment. Pages cannot run this queue, inbox or SMTP sender. The public contact email and animations are unchanged.

For the active Formspree flow, incoming notifications go to the recipient configured in Formspree. Sender thank-you emails require its Auto Response action, documented on Professional and Business plans. The local Gmail credentials do not add autoresponses to GitHub Pages or Formspree. The Python backend now stores incoming enquiries in the private inbox and queues owner notifications as well as visitor confirmations. Owner notifications default to `awab.yasin.eng@gmail.com`. This two-email flow becomes active for form visitors only after choosing the Python backend on the hosted site.

Google Cloud VM creation, domain/HTTPS setup, production Gmail delivery and scheduled backups remain deployment steps; this change does not create cloud resources or activate external email sending.

Implementation: `app/email_delivery.py`, the contact API and lifespan in `app/main.py`, `app/static/contact.js`, `app/static/admin.js`, and `scripts/configure_email.py`.

The outbox schema upgrades existing single-confirmation records without changing their IDs or status. Older messages do not generate retroactive owner emails. Owner notification and visitor-confirmation status are displayed separately in the private Inbox.
