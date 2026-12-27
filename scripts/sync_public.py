"""Export the published snapshot, never drafts, passwords, sessions or messages."""
from pathlib import Path
import os,json,sqlite3,shutil,re
ROOT=Path(__file__).resolve().parents[1]
def sync():
    local=Path(os.environ.get('PORTFOLIO_DATA',ROOT/'.local'))
    with sqlite3.connect(local/'portfolio.sqlite3') as c:content=json.loads(c.execute("SELECT value FROM settings WHERE key='published'").fetchone()[0])
    for name in ('projects','skills','courses'):content[name]=[x for x in content[name] if x.get('visible',True)]
    public=ROOT/'public';public.mkdir(exist_ok=True);media=public/'media';media.mkdir(exist_ok=True)
    text=json.dumps(content,ensure_ascii=False,indent=2)+'\n'
    referenced=set(re.findall(r'/media/([a-f0-9]{32}\.(?:webp|glb|mp4|webm|pdf))',text))
    for name in referenced:shutil.copy2(local/'media'/name,media/name)
    for path in media.iterdir():
        if path.name not in referenced:path.unlink()
    (public/'content.json').write_text(text)
    return 'Published content exported.'
if __name__=='__main__':print(sync())
