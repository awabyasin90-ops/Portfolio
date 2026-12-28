"""Configure private Gmail credentials locally without shell history or chat."""
from pathlib import Path
import argparse
import getpass
import json
import os
import sys
import tempfile

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from app.email_delivery import valid_email


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mode', choices=('smtp', 'capture', 'off'), default='smtp')
    args = parser.parse_args()
    config = {'mode': args.mode}
    if args.mode == 'smtp':
        username = input('New website Gmail address: ').strip()
        if not valid_email(username) or not username.lower().endswith('@gmail.com'):
            parser.error('Enter the new Gmail address made for this website.')
        password = getpass.getpass('Gmail app password (hidden): ').replace(' ', '')
        if len(password) != 16:
            parser.error('Use the 16-character app password, not your normal Google password.')
        config.update(username=username, password=password, reply_to='awab.yasin.eng@gmail.com')
    local = Path(os.environ.get('PORTFOLIO_DATA', ROOT / '.local')).resolve()
    local.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix='email-', suffix='.tmp', dir=local)
    try:
        with os.fdopen(fd, 'w') as output:
            json.dump(config, output)
            output.write('\n')
        os.replace(temporary, local / 'email.json')
    finally:
        Path(temporary).unlink(missing_ok=True)
    print('Private email settings saved. Restart the Python server to apply them.')
    print('No test email has been sent.')


if __name__ == '__main__':
    main()
