"""Private email queue: owner notifications and fixed-text visitor confirmations."""
from dataclasses import dataclass, field
from email.message import EmailMessage
from email.utils import formatdate, formataddr
from pathlib import Path
import certifi
import json
import os
import re
import secrets
import smtplib
import ssl
import threading
import time

SUBJECT = 'I got your message'
BODY = ('Hi,\n\nThank you for contacting me through my portfolio. '
        'I received your message and will reply personally as soon as I can.\n\n'
        'Awab Yasin\n')
MAX_ATTEMPTS = 5
RETRY_DELAYS = (60, 300, 900, 3600)


def valid_email(value):
    # A single plain address only: no display names, lists or header injection.
    return bool(len(value) <= 254 and re.fullmatch(
        r"[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*"
        r'@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+'
        r'[A-Za-z]{2,63}', value))


@dataclass(frozen=True)
class MailSettings:
    mode: str = 'capture'
    username: str = ''
    password: str = field(default='', repr=False)
    reply_to: str = 'awab.yasin.eng@gmail.com'
    owner: str = 'awab.yasin.eng@gmail.com'

    @classmethod
    def load(cls, local, production=False):
        path = local / 'email.json'
        private = json.loads(path.read_text()) if path.exists() else {}
        settings = cls(
            mode=os.environ.get('PORTFOLIO_EMAIL_MODE', private.get('mode', 'off' if production else 'capture')),
            username=os.environ.get('GMAIL_USERNAME', private.get('username', '')),
            password=os.environ.get('GMAIL_APP_PASSWORD', private.get('password', '')).replace(' ', ''),
            reply_to=os.environ.get('PORTFOLIO_REPLY_TO', private.get('reply_to', 'awab.yasin.eng@gmail.com')),
            owner=os.environ.get('PORTFOLIO_OWNER_EMAIL', private.get('owner', 'awab.yasin.eng@gmail.com')),
        )
        if settings.mode not in ('off', 'capture', 'smtp'):
            raise RuntimeError('PORTFOLIO_EMAIL_MODE must be off, capture or smtp.')
        if not valid_email(settings.reply_to):
            raise RuntimeError('PORTFOLIO_REPLY_TO must be a single email address.')
        if not valid_email(settings.owner):
            raise RuntimeError('PORTFOLIO_OWNER_EMAIL must be a single email address.')
        if settings.mode == 'smtp' and (not valid_email(settings.username) or not settings.password):
            raise RuntimeError('Gmail email delivery requires a username and app password.')
        return settings


def initialize_queue(conn):
    conn.execute('SAVEPOINT email_queue_schema')
    try:
        _initialize_queue(conn)
    except Exception:
        conn.execute('ROLLBACK TO SAVEPOINT email_queue_schema')
        raise
    finally:
        conn.execute('RELEASE SAVEPOINT email_queue_schema')


def _initialize_queue(conn):
    existing = conn.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='email_outbox'").fetchone()
    legacy = existing and 'kind' not in {row[1] for row in conn.execute('PRAGMA table_info(email_outbox)')}
    # Preserve pending and completed confirmations when upgrading the old schema.
    # Historical messages do not receive newly generated owner notifications.
    if legacy:
        conn.execute('ALTER TABLE email_outbox RENAME TO email_outbox_legacy')
    conn.execute('''CREATE TABLE IF NOT EXISTS email_outbox (
            id TEXT PRIMARY KEY, message_id INTEGER NOT NULL,
            kind TEXT NOT NULL DEFAULT 'confirmation' CHECK(kind IN ('confirmation','owner')),
            recipient TEXT NOT NULL, mode TEXT NOT NULL, status TEXT NOT NULL,
            created REAL NOT NULL, next_attempt REAL NOT NULL,
            attempts INTEGER NOT NULL DEFAULT 0, lease_until REAL,
            sent_at REAL, error TEXT, UNIQUE(message_id,kind)
        )''')
    if legacy:
        conn.execute('''INSERT INTO email_outbox
            (id,message_id,recipient,mode,status,created,next_attempt,attempts,lease_until,sent_at,error)
            SELECT id,message_id,recipient,mode,status,created,next_attempt,attempts,lease_until,sent_at,error
            FROM email_outbox_legacy''')
        conn.execute('DROP TABLE email_outbox_legacy')
    conn.execute('CREATE INDEX IF NOT EXISTS email_outbox_due ON email_outbox(status,next_attempt)')
    conn.execute('CREATE INDEX IF NOT EXISTS email_outbox_recipient ON email_outbox(recipient,created)')


def enqueue(conn, message_id, recipient, settings, now=None, kind='confirmation'):
    """Call inside the same transaction as the inbox insert."""
    now = time.time() if now is None else now
    recipient = recipient.lower()
    status = 'disabled' if settings.mode == 'off' else 'queued'
    # Store every enquiry, but acknowledge an address at most once per day.
    # This also covers distributed form abuse and repeated visitor clicks.
    if kind == 'confirmation' and status == 'queued' and conn.execute('''SELECT 1 FROM email_outbox
            WHERE kind='confirmation' AND recipient=? AND mode=? AND created>? AND status IN
            ('queued','sending','sent','captured') LIMIT 1''',
            (recipient, settings.mode, now - 86400)).fetchone():
        status = 'suppressed'
    conn.execute('''INSERT INTO email_outbox
        (id,message_id,kind,recipient,mode,status,created,next_attempt) VALUES (?,?,?,?,?,?,?,?)''',
        (secrets.token_hex(16), message_id, kind, recipient, settings.mode, status, now, now))


def make_confirmation(row, settings):
    message = EmailMessage()
    sender = settings.username or 'preview@example.invalid'
    message['From'] = formataddr(('Awab Yasin', sender))
    message['To'] = row['recipient']
    message['Reply-To'] = settings.reply_to
    message['Subject'] = SUBJECT
    message['Date'] = formatdate(row['created'], usegmt=True)
    message['Message-ID'] = f"<portfolio-{row['id']}@{sender.split('@')[1]}>"
    message['Auto-Submitted'] = 'auto-replied'
    message['X-Auto-Response-Suppress'] = 'All'
    message.set_content(BODY)
    return message


def make_owner_notification(row, settings, submission):
    message = make_confirmation(row, settings)
    message.replace_header('Subject', 'New message from your portfolio')
    message.replace_header('Reply-To', submission['email'])
    message.replace_header('Auto-Submitted', 'auto-generated')
    message.set_content(
        'A visitor sent you a message through your portfolio.\n\n'
        f"Name: {submission['name']}\nEmail: {submission['email']}\n\n"
        f"Message:\n{submission['message']}\n\n"
        'Reply to this email to respond to the visitor.\n'
        'A copy is also saved in your private portfolio inbox.\n'
    )
    return message


def send_gmail(message, settings):
    # Credentials are used only after certificate-verified TLS has started.
    with smtplib.SMTP('smtp.gmail.com', 587, timeout=15) as smtp:
        smtp.ehlo()
        smtp.starttls(context=ssl.create_default_context(cafile=certifi.where()))
        smtp.ehlo()
        smtp.login(settings.username, settings.password)
        refused = smtp.send_message(message, from_addr=settings.username, to_addrs=[message['To']])
        if refused:
            raise smtplib.SMTPRecipientsRefused(refused)


class EmailWorker:
    def __init__(self, db, local, settings):
        self.db, self.local, self.settings = db, Path(local), settings
        self.stop_event, self.wake_event = threading.Event(), threading.Event()
        self.thread = None

    def start(self):
        if self.settings.mode != 'off':
            self.thread = threading.Thread(target=self.run, name='portfolio-email', daemon=True)
            self.thread.start()

    def stop(self):
        self.stop_event.set()
        self.wake_event.set()
        if self.thread:
            self.thread.join(timeout=20)

    def wake(self):
        self.wake_event.set()

    def run(self):
        while not self.stop_event.is_set():
            self.wake_event.clear()
            try:
                processed = self.process_one()
            except Exception:
                # Database/capture failures must not take down the website.
                # Delivery details are recorded in the inbox; no secrets in logs.
                processed = False
            if not processed:
                self.wake_event.wait(5)

    def process_one(self, now=None):
        if self.settings.mode == 'off':
            return False
        now = time.time() if now is None else now
        with self.db() as conn:
            conn.execute('BEGIN IMMEDIATE')
            conn.execute('''UPDATE email_outbox SET status='failed',error='Delivery interrupted; check the sending account before retrying.'
                WHERE status='sending' AND lease_until<? AND attempts>=?''', (now, MAX_ATTEMPTS))
            row = conn.execute('''SELECT * FROM email_outbox WHERE mode=? AND attempts<? AND
                ((status='queued' AND next_attempt<=?) OR (status='sending' AND lease_until<?))
                ORDER BY created, CASE kind WHEN 'owner' THEN 0 ELSE 1 END LIMIT 1''', (self.settings.mode, MAX_ATTEMPTS, now, now)).fetchone()
            if not row:
                return False
            row = dict(row)
            conn.execute("UPDATE email_outbox SET status='sending', attempts=attempts+1, lease_until=? WHERE id=?",
                         (now + 300, row['id']))
        try:
            if row['kind'] == 'owner':
                with self.db() as conn:
                    submission = conn.execute('SELECT name,email,message FROM messages WHERE id=?', (row['message_id'],)).fetchone()
                if submission is None:
                    # Deleted messages must not produce owner notifications.
                    with self.db() as conn:
                        conn.execute('DELETE FROM email_outbox WHERE id=?', (row['id'],))
                    return True
                message = make_owner_notification(row, self.settings, submission)
            else:
                message = make_confirmation(row, self.settings)
            if self.settings.mode == 'capture':
                directory = self.local / 'email-previews'
                directory.mkdir(mode=0o700, exist_ok=True)
                target = directory / (row['id'] + '.eml')
                fd = os.open(target, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
                with os.fdopen(fd, 'wb') as output:
                    output.write(message.as_bytes())
                state = 'captured'
            else:
                send_gmail(message, self.settings)
                state = 'sent'
        except Exception as exc:
            attempts = row['attempts'] + 1
            permanent = isinstance(exc, (smtplib.SMTPAuthenticationError, smtplib.SMTPRecipientsRefused,
                                         smtplib.SMTPNotSupportedError, ssl.SSLCertVerificationError))
            if isinstance(exc, smtplib.SMTPResponseException) and 500 <= exc.smtp_code < 600:
                permanent = True
            state = 'failed' if permanent or attempts >= MAX_ATTEMPTS else 'queued'
            error = ('Gmail sign-in failed. Check the account and app password.'
                     if isinstance(exc, smtplib.SMTPAuthenticationError)
                     else 'Email could not be delivered. Check email configuration and connectivity.')
            with self.db() as conn:
                conn.execute('''UPDATE email_outbox SET status=?,error=?,lease_until=NULL,next_attempt=? WHERE id=?''',
                    (state, error, now + RETRY_DELAYS[min(attempts - 1, len(RETRY_DELAYS) - 1)], row['id']))
        else:
            with self.db() as conn:
                conn.execute('''UPDATE email_outbox SET status=?,sent_at=?,error=NULL,lease_until=NULL WHERE id=?''',
                    (state, time.time() if state == 'sent' else None, row['id']))
        return True
