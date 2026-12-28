from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from email import policy
from email.parser import BytesParser
from pathlib import Path
from unittest.mock import MagicMock, patch
import json
import os
import smtplib
import sqlite3
import ssl
import tempfile
import unittest

from app.email_delivery import (BODY, SUBJECT, MailSettings, EmailWorker,
                                initialize_queue, enqueue, make_confirmation, send_gmail)


class EmailDeliveryTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.local = Path(self.temp.name)
        self.capture = MailSettings()
        self.smtp = MailSettings('smtp', 'website@gmail.com', 'test-secret-only')
        with self.db() as conn:
            initialize_queue(conn)

    @contextmanager
    def db(self):
        conn = sqlite3.connect(self.local / 'test.sqlite3', timeout=10)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def queue(self, settings=None, message_id=1, recipient='visitor@example.com', now=100):
        with self.db() as conn:
            enqueue(conn, message_id, recipient, settings or self.capture, now)

    def rows(self):
        with self.db() as conn:
            return [dict(row) for row in conn.execute('SELECT * FROM email_outbox ORDER BY message_id')]

    def test_preview_is_private_fixed_english_and_never_sends(self):
        self.queue()
        with patch('app.email_delivery.send_gmail') as send:
            self.assertTrue(EmailWorker(self.db, self.local, self.capture).process_one(100))
            send.assert_not_called()
        row = self.rows()[0]
        self.assertEqual(row['status'], 'captured')
        self.assertIsNone(row['sent_at'])
        path = next((self.local / 'email-previews').glob('*.eml'))
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)
        mail = BytesParser(policy=policy.default).parsebytes(path.read_bytes())
        self.assertEqual(mail['Subject'], SUBJECT)
        self.assertEqual(mail.get_content(), BODY)
        self.assertEqual(mail['To'], 'visitor@example.com')
        self.assertEqual(mail['Reply-To'], 'awab.yasin.eng@gmail.com')
        self.assertEqual(mail['Auto-Submitted'], 'auto-replied')
        # Enabling Gmail must not send historical test previews.
        with patch('app.email_delivery.send_gmail') as send:
            self.assertFalse(EmailWorker(self.db, self.local, self.smtp).process_one(1000))
            send.assert_not_called()

    def test_once_per_recipient_per_day_but_keeps_queue_records(self):
        self.queue(recipient='Visitor@example.com')
        self.queue(message_id=2, recipient='visitor@example.com', now=101)
        self.queue(message_id=3, recipient='visitor@example.com', now=86600)
        self.assertEqual([r['status'] for r in self.rows()], ['queued', 'suppressed', 'queued'])

    def test_retry_survives_restart_then_sends_once(self):
        self.queue(self.smtp)
        worker = EmailWorker(self.db, self.local, self.smtp)
        with patch('app.email_delivery.send_gmail', side_effect=OSError('offline')):
            self.assertTrue(worker.process_one(100))
        row = self.rows()[0]
        self.assertEqual((row['status'], row['attempts'], row['next_attempt']), ('queued', 1, 160))
        restarted = EmailWorker(self.db, self.local, self.smtp)
        with patch('app.email_delivery.send_gmail') as send:
            self.assertFalse(restarted.process_one(159))
            self.assertTrue(restarted.process_one(160))
            self.assertFalse(restarted.process_one(161))
            send.assert_called_once()
        self.assertEqual(self.rows()[0]['status'], 'sent')
        self.assertEqual(self.rows()[0]['id'], row['id'])

    def test_permanent_failure_is_sanitized_and_not_retried(self):
        self.queue(self.smtp)
        worker = EmailWorker(self.db, self.local, self.smtp)
        with patch('app.email_delivery.send_gmail', side_effect=smtplib.SMTPAuthenticationError(535, b'private provider detail')):
            worker.process_one(100)
        row = self.rows()[0]
        self.assertEqual(row['status'], 'failed')
        self.assertNotIn('private provider detail', row['error'])
        self.assertFalse(worker.process_one(90000))

    def test_concurrent_workers_only_claim_delivery_once(self):
        self.queue(self.smtp)
        workers = [EmailWorker(self.db, self.local, self.smtp) for _ in range(2)]
        with patch('app.email_delivery.send_gmail') as send, ThreadPoolExecutor(2) as pool:
            results = list(pool.map(lambda worker: worker.process_one(100), workers))
        self.assertEqual(sorted(results), [False, True])
        send.assert_called_once()

    def test_crashed_claim_recovers_and_retry_budget_is_bounded(self):
        self.queue(self.smtp)
        with self.db() as conn:
            conn.execute("UPDATE email_outbox SET status='sending',attempts=4,lease_until=150")
        worker = EmailWorker(self.db, self.local, self.smtp)
        self.assertFalse(worker.process_one(149))
        with patch('app.email_delivery.send_gmail', side_effect=OSError('offline')):
            self.assertTrue(worker.process_one(151))
        self.assertEqual(self.rows()[0]['status'], 'failed')
        self.assertEqual(self.rows()[0]['attempts'], 5)
        self.assertFalse(worker.process_one(90000))

    def test_gmail_uses_verified_starttls_before_login_and_one_recipient(self):
        self.queue(self.smtp)
        mail = make_confirmation(self.rows()[0], self.smtp)
        with patch('app.email_delivery.smtplib.SMTP') as smtp_class:
            smtp = smtp_class.return_value.__enter__.return_value
            smtp.send_message.return_value = {}
            send_gmail(mail, self.smtp)
            smtp_class.assert_called_once_with('smtp.gmail.com', 587, timeout=15)
            self.assertEqual([c[0] for c in smtp.method_calls], ['ehlo', 'starttls', 'ehlo', 'login', 'send_message'])
            context = smtp.starttls.call_args.kwargs['context']
            self.assertTrue(context.check_hostname)
            self.assertEqual(context.verify_mode, ssl.CERT_REQUIRED)
            self.assertGreater(len(context.get_ca_certs()), 0)
            self.assertEqual(smtp.send_message.call_args.kwargs['to_addrs'], ['visitor@example.com'])

    def test_safe_configuration_defaults_and_private_file(self):
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(MailSettings.load(self.local).mode, 'capture')
            self.assertEqual(MailSettings.load(self.local, production=True).mode, 'off')
            (self.local / 'email.json').write_text(json.dumps({'mode': 'smtp'}))
            with self.assertRaises(RuntimeError):
                MailSettings.load(self.local)
            (self.local / 'email.json').write_text(json.dumps({'mode': 'smtp', 'username': 'website@gmail.com', 'password': 'private-secret'}))
            settings = MailSettings.load(self.local)
            self.assertEqual(settings.mode, 'smtp')
            self.assertNotIn('private-secret', repr(settings))
        self.queue(MailSettings(mode='off'))
        self.assertEqual(self.rows()[0]['status'], 'disabled')
        self.assertFalse(EmailWorker(self.db, self.local, MailSettings(mode='off')).process_one(100))


if __name__ == '__main__':
    unittest.main()
