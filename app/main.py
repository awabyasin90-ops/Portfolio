from pathlib import Path
import base64, hashlib, hmac, io, json, os, secrets, sqlite3, time, re, threading, subprocess, sys
from contextlib import contextmanager, asynccontextmanager
from urllib.parse import urlparse
from fastapi import FastAPI, Request, HTTPException, UploadFile, File, Depends, BackgroundTasks
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from PIL import Image
from app.email_delivery import MailSettings, EmailWorker, initialize_queue, enqueue, valid_email

ROOT=Path(__file__).resolve().parent.parent
LOCAL=Path(os.environ.get('PORTFOLIO_DATA',ROOT/'.local')).resolve()
LOCAL.mkdir(parents=True,exist_ok=True)
os.chmod(LOCAL,0o700)
MEDIA=LOCAL/'media'; MEDIA.mkdir(exist_ok=True)
DB=LOCAL/'portfolio.sqlite3'
PRODUCTION=os.environ.get('PORTFOLIO_ENV')=='production'
PUBLIC_ORIGIN=os.environ.get('PUBLIC_ORIGIN','').rstrip('/')
if PRODUCTION and not PUBLIC_ORIGIN.startswith('https://'):
    raise RuntimeError('Production requires an HTTPS PUBLIC_ORIGIN.')
MAIL_SETTINGS=MailSettings.load(LOCAL,PRODUCTION)

@asynccontextmanager
async def lifespan(app):
    worker=EmailWorker(db,LOCAL,MAIL_SETTINGS)
    app.state.email_worker=worker
    worker.start()
    try:yield
    finally:
        worker.stop()
        app.state.email_worker=None

app=FastAPI(title='Awab Yasin Portfolio',docs_url=None,redoc_url=None,openapi_url=None,lifespan=lifespan)

@contextmanager
def db():
    conn=sqlite3.connect(DB,timeout=10);conn.row_factory=sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback(); raise
    finally: conn.close()

def password_hash(password,salt):
    return hashlib.scrypt(password.encode(),salt=salt,n=16384,r=8,p=1).hex()

def initialize():
    with db() as c:
        c.executescript('''
        CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY,value TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY,csrf TEXT,expires REAL);
        CREATE TABLE IF NOT EXISTS revisions (id INTEGER PRIMARY KEY,created REAL,content TEXT);
        CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY,created REAL,name TEXT,email TEXT,message TEXT,is_read INTEGER DEFAULT 0);
        CREATE TABLE IF NOT EXISTS attempts (scope TEXT,key TEXT,created REAL);
        ''')
        initialize_queue(c)
        if not c.execute("SELECT 1 FROM settings WHERE key='password'").fetchone():
            password=os.environ.get('ADMIN_PASSWORD')
            if not password:
                if PRODUCTION: raise RuntimeError('Set ADMIN_PASSWORD on first production boot.')
                password=secrets.token_urlsafe(24)
                fd=os.open(LOCAL/'admin-password.txt',os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
                with os.fdopen(fd,'w') as f:f.write(password+'\n')
            if len(password)<16:raise RuntimeError('ADMIN_PASSWORD must be at least 16 characters.')
            salt=secrets.token_bytes(16)
            c.execute('INSERT INTO settings VALUES (?,?)',('password',salt.hex()+':'+password_hash(password,salt)))
        if not c.execute("SELECT 1 FROM settings WHERE key='draft'").fetchone():
            initial=(ROOT/'data/initial.json').read_text()
            c.executemany('INSERT INTO settings VALUES (?,?)',[('draft',initial),('published',initial)])
initialize()

def setting(key):
    with db() as c:return c.execute('SELECT value FROM settings WHERE key=?',(key,)).fetchone()[0]

def session(request):
    token=request.cookies.get('portfolio_session','')
    with db() as c:
        c.execute('DELETE FROM sessions WHERE expires<?',(time.time(),))
        row=c.execute('SELECT * FROM sessions WHERE token=?',(hashlib.sha256(token.encode()).hexdigest(),)).fetchone()
    if not row:raise HTTPException(401,'Sign in to continue.')
    return row

def admin(request:Request):
    row=session(request)
    if request.method not in ('GET','HEAD') and not hmac.compare_digest(request.headers.get('x-csrf-token',''),row['csrf']):
        raise HTTPException(403,'Session verification failed. Sign in again.')
    return row

def rate(request,scope,limit,seconds):
    key=request.client.host if request.client else 'unknown'
    with db() as c:
        c.execute('DELETE FROM attempts WHERE created<?',(time.time()-3600,))
        count=c.execute('SELECT COUNT(*) FROM attempts WHERE scope=? AND key=? AND created>?',(scope,key,time.time()-seconds)).fetchone()[0]
        if count>=limit:raise HTTPException(429,'Please wait before trying again.')
        c.execute('INSERT INTO attempts VALUES (?,?,?)',(scope,key,time.time()))

@app.middleware('http')
async def security(request:Request,call_next):
    if request.url.path.startswith('/api/') and request.method not in ('GET','HEAD'):
        origin=request.headers.get('origin')
        expected=PUBLIC_ORIGIN or str(request.base_url).rstrip('/')
        if origin and origin!=expected:return JSONResponse({'detail':'Unrecognized origin.'},status_code=403)
    if PRODUCTION and request.headers.get('host')!=urlparse(PUBLIC_ORIGIN).netloc:
        return JSONResponse({'detail':'Invalid host.'},status_code=400)
    response=await call_next(request)
    response.headers['X-Content-Type-Options']='nosniff'
    response.headers['Referrer-Policy']='strict-origin-when-cross-origin'
    response.headers['X-Frame-Options']='DENY'
    response.headers['Permissions-Policy']='camera=(), microphone=(), geolocation=()'
    response.headers['Content-Security-Policy']="default-src 'self'; script-src 'self' 'sha256-S5KHZ7Ykplaceholder'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' https://formspree.io https://api.emailjs.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
    # Authorize only the exact import maps used by the site and standalone robot viewer.
    response.headers['Content-Security-Policy']=response.headers['Content-Security-Policy'].replace('sha256-S5KHZ7Ykplaceholder',"sha256-"+IMPORT_HASH+"' 'sha256-"+STANDALONE_IMPORT_HASH)
    if request.url.path.startswith(('/api/','/admin','/lab','/preview')):response.headers['Cache-Control']='no-store'
    elif request.url.path.endswith(('.js','.css')):response.headers['Cache-Control']='no-cache'
    if PRODUCTION:response.headers['Strict-Transport-Security']='max-age=31536000; includeSubDomains'
    return response

IMPORT_MAP='{"imports":{"three":"/static/vendor/three/build/three.module.js","three/addons/":"/static/vendor/three/addons/"}}'
IMPORT_HASH=base64.b64encode(hashlib.sha256(IMPORT_MAP.encode()).digest()).decode()
STANDALONE_IMPORT_MAP='{"imports":{"three":"../vendor/three/build/three.module.js","three/addons/":"../vendor/three/addons/"}}'
STANDALONE_IMPORT_HASH=base64.b64encode(hashlib.sha256(STANDALONE_IMPORT_MAP.encode()).digest()).decode()

class Login(BaseModel):password:str=Field(max_length=512)
@app.post('/api/login')
def login(payload:Login,request:Request):
    rate(request,'login',8,900)
    salt,stored=setting('password').split(':')
    if not hmac.compare_digest(password_hash(payload.password,bytes.fromhex(salt)),stored):raise HTTPException(401,'Incorrect password.')
    token=secrets.token_urlsafe(32); csrf=secrets.token_urlsafe(32)
    with db() as c:c.execute('INSERT INTO sessions VALUES (?,?,?)',(hashlib.sha256(token.encode()).hexdigest(),csrf,time.time()+8*3600))
    response=JSONResponse({'csrf':csrf})
    response.set_cookie('portfolio_session',token,httponly=True,secure=PRODUCTION,samesite='strict',max_age=8*3600,path='/')
    return response

@app.get('/api/session')
def current_session(row=Depends(admin)):return {'csrf':row['csrf']}
@app.post('/api/logout')
def logout(row=Depends(admin)):
    with db() as c:c.execute('DELETE FROM sessions WHERE token=?',(row['token'],))
    response=JSONResponse({'ok':True});response.delete_cookie('portfolio_session');return response

def published_content():
    content=json.loads(setting('published'))
    for key in ('projects','skills','courses'):content[key]=[x for x in content[key] if x.get('visible',True)]
    return content

@app.get('/api/site')
def public_site():return published_content()
@app.get('/api/admin/content')
def get_content(row=Depends(admin)):return json.loads(setting('draft'))

BUNDLED_IMAGE_ASSETS={'/static/awab-yasin.webp','/static/tekno/software-study.gif','/static/tekno/decision-lab.gif'}
for evidence_dir in ('graduation/evidence','tekno/evidence','courses'):
    for evidence_file in (ROOT/'app'/'static'/evidence_dir).rglob('*'):
        if evidence_file.is_file() and evidence_file.suffix.lower() in {'.webp','.png','.jpg','.jpeg','.mp4'}:
            BUNDLED_IMAGE_ASSETS.add('/static/'+evidence_dir+'/'+str(evidence_file.relative_to(ROOT/'app'/'static'/evidence_dir)))
def valid_link(value):
    if not value:return True
    return isinstance(value,str) and (value.startswith('/media/') or value in BUNDLED_IMAGE_ASSETS or (urlparse(value).scheme=='https' and bool(urlparse(value).netloc)))

def validate_content(content):
    if not isinstance(content,dict) or not all(k in content for k in ('profile','projects','skills','courses','settings')):raise HTTPException(422,'Missing content sections.')
    if len(json.dumps(content))>500000:raise HTTPException(413,'Content is too large.')
    if not isinstance(content['profile'],dict) or not isinstance(content['settings'],dict):raise HTTPException(422,'Invalid profile or settings.')
    for field in ('name','headline','intro','about','email'):
        if not isinstance(content['profile'].get(field),str):raise HTTPException(422,'Profile fields must be text.')
    form_id=content['profile'].get('formspree_id','')
    if not isinstance(form_id,str) or (form_id and not re.fullmatch(r'[a-zA-Z0-9]{6,32}',form_id)):raise HTTPException(422,'Invalid Formspree form ID.')
    for field in ('emailjs_service_id','emailjs_template_id','emailjs_public_key'):
        value=content['profile'].get(field,'')
        if not isinstance(value,str) or (value and not re.fullmatch(r'[a-zA-Z0-9_-]{1,100}',value)):raise HTTPException(422,'Invalid EmailJS public setting.')
    if bool(content['profile'].get('emailjs_template_id')) != bool(content['profile'].get('emailjs_public_key')):
        raise HTTPException(422,'Set both the EmailJS main template ID and public key, or clear both.')
    for collection in ('projects','skills','courses'):
        if not isinstance(content[collection],list) or len(content[collection])>200:raise HTTPException(422,'Invalid collection.')
        ids=set()
        for item in content[collection]:
            if not isinstance(item,dict) or not re.fullmatch(r'[a-z0-9-]{1,80}',item.get('id','')):raise HTTPException(422,'Items need a unique lowercase ID.')
            if item['id'] in ids:raise HTTPException(422,'Duplicate item ID.')
            ids.add(item['id'])
            if not isinstance(item.get('title'),str) or not item['title'].strip():raise HTTPException(422,'Every item needs a title.')
    for skill in content['skills']:
        if not isinstance(skill.get('items'),list) or any(not isinstance(i,str) for i in skill['items']):raise HTTPException(422,'Skill items must be text.')
    for course in content['courses']:
        if course.get('status') not in ('Current','Completed','Planned'):raise HTTPException(422,'Invalid course status.')
    for project in content['projects']:
        for field in ('summary','status','contribution','duration','problem','research','design','architecture','simulation','results','operation','reflection'):
            if field in project and not isinstance(project[field],str):raise HTTPException(422,'Project text fields must be text.')
        if not isinstance(project.get('tags',[]),list) or any(not isinstance(t,str) for t in project.get('tags',[])):raise HTTPException(422,'Tags must be a list of text.')
        if not isinstance(project.get('hours',0),(int,float)) or not 0<=project.get('hours',0)<=1000000:raise HTTPException(422,'Enter a valid time invested.')
        for field in ('notes','gallery','story'):
            if not isinstance(project.get(field,[]),list):raise HTTPException(422,'Invalid project media or notes.')
            for item in project.get(field,[]):
                if not isinstance(item,dict):raise HTTPException(422,'Media and notes must contain text fields.')
                for key,value in item.items():
                    if field=='story' and key=='points' and isinstance(value,list) and len(value)<=8 and all(isinstance(point,str) for point in value):continue
                    if field=='story' and key=='additional_images' and isinstance(value,list) and len(value)<=4 and all(isinstance(media,dict) and set(media)<= {'image','alt','caption'} and isinstance(media.get('image'),str) and all(isinstance(text,str) for text in media.values()) for media in value):continue
                    if not isinstance(value,str):raise HTTPException(422,'Media and notes must contain text fields.')
    def walk(obj):
        if isinstance(obj,dict):
            for key,value in obj.items():
                if key in ('linkedin','github','url','image','secondary_image','portrait','video','second_video','poster','hero_video','model','document') and not valid_link(value):raise HTTPException(422,'Use HTTPS links or uploaded media.')
                if key in ('image','secondary_image','portrait','video','second_video','poster','hero_video','model','document') and value and not (value.startswith('/media/') or value in BUNDLED_IMAGE_ASSETS):raise HTTPException(422,'Upload media before attaching it.')
                walk(value)
        elif isinstance(obj,list):
            for value in obj:walk(value)
    walk(content)
    return content

@app.put('/api/admin/content')
async def save_content(request:Request,row=Depends(admin)):
    content=validate_content(await request.json())
    with db() as c:
        previous=c.execute("SELECT value FROM settings WHERE key='draft'").fetchone()[0]
        c.execute('INSERT INTO revisions(created,content) VALUES (?,?)',(time.time(),previous))
        c.execute("UPDATE settings SET value=? WHERE key='draft'",(json.dumps(content,ensure_ascii=False),))
        c.execute('DELETE FROM revisions WHERE id NOT IN (SELECT id FROM revisions ORDER BY id DESC LIMIT 30)')
    return {'ok':True}
PUBLISH_LOCK=threading.Lock()
def publish_job():
    try:
        subprocess.run([sys.executable,str(ROOT/'scripts/sync_public.py')],cwd=ROOT,check=True,capture_output=True)
        result={'state':'complete','message':'Published locally and exported for GitHub. Run the publishing command to update GitHub Pages.'}
        if os.environ.get('PORTFOLIO_AUTO_PUSH')=='1':
            def git(*args):return subprocess.run(['git',*args],cwd=ROOT,check=True,capture_output=True,timeout=90,env={**os.environ,'GIT_TERMINAL_PROMPT':'0'})
            git('add','--','public')
            diff=subprocess.run(['git','diff','--cached','--quiet','--','public'],cwd=ROOT)
            if diff.returncode:git('commit','--only','-m','Update published portfolio content','--','public')
            git('push','origin','HEAD:main')
            result={'state':'complete','message':'Pushed to GitHub. Pages is deploying the update; check the repository Actions page for completion.'}
    except Exception:
        result={'state':'error','message':'Published locally, but GitHub sync failed. Your content is safe. Check GitHub sign-in, network access and the publishing guide.'}
    finally:
        (LOCAL/'publish-status.json').write_text(json.dumps(result));PUBLISH_LOCK.release()

@app.post('/api/admin/publish')
def publish(background:BackgroundTasks,row=Depends(admin)):
    validate_content(json.loads(setting('draft')))
    if not PUBLISH_LOCK.acquire(blocking=False):raise HTTPException(409,'A publish is already running.')
    try:
        with db() as c:c.execute("UPDATE settings SET value=(SELECT value FROM settings WHERE key='draft') WHERE key='published'")
        (LOCAL/'publish-status.json').write_text(json.dumps({'state':'running','message':'Publishing…'}))
        background.add_task(publish_job)
    except Exception:
        PUBLISH_LOCK.release();raise
    return {'ok':True}

@app.get('/api/admin/publish-status')
def publish_status(row=Depends(admin)):
    path=LOCAL/'publish-status.json'
    return json.loads(path.read_text()) if path.exists() else {'state':'idle','message':''}
@app.get('/api/admin/revisions')
def revisions(row=Depends(admin)):
    with db() as c:return [dict(r) for r in c.execute('SELECT id,created FROM revisions ORDER BY id DESC')]
@app.post('/api/admin/restore/{revision_id}')
def restore(revision_id:int,row=Depends(admin)):
    with db() as c:
        version=c.execute('SELECT content FROM revisions WHERE id=?',(revision_id,)).fetchone()
        if not version:raise HTTPException(404,'Revision not found.')
        previous=c.execute("SELECT value FROM settings WHERE key='draft'").fetchone()[0]
        c.execute('INSERT INTO revisions(created,content) VALUES (?,?)',(time.time(),previous))
        c.execute("UPDATE settings SET value=? WHERE key='draft'",(version[0],))
    return {'ok':True}

@app.post('/api/admin/upload')
async def upload(file:UploadFile=File(...),row=Depends(admin)):
    content=await file.read(20*1024*1024+1)
    if len(content)>20*1024*1024:raise HTTPException(413,'Maximum upload size is 20 MB.')
    ext=Path(file.filename or '').suffix.lower()
    if ext in ('.jpg','.jpeg','.png','.webp'):
        try:
            with Image.open(io.BytesIO(content)) as im:
                im.thumbnail((2400,2400)); buf=io.BytesIO(); im.convert('RGB').save(buf,'WEBP',quality=88); content=buf.getvalue();ext='.webp'
        except Exception:raise HTTPException(422,'Invalid image.')
    elif ext=='.pdf' and content.startswith(b'%PDF-'):pass
    elif ext=='.glb' and content.startswith(b'glTF'):pass
    elif ext=='.mp4' and content[4:8]==b'ftyp':pass
    elif ext=='.webm' and content.startswith(b'\x1aE\xdf\xa3'):pass
    else:raise HTTPException(422,'Upload a JPG, PNG, WebP, PDF, GLB, MP4 or WebM file.')
    name=secrets.token_hex(16)+ext;(MEDIA/name).write_bytes(content)
    return {'url':'/media/'+name}
@app.get('/media/{name}')
def media(name:str,request:Request):
    if not re.fullmatch(r'[a-f0-9]{32}\.(webp|pdf|glb|mp4|webm)',name):raise HTTPException(404)
    if '/media/'+name not in json.dumps(published_content()):
        session(request)
    path=MEDIA/name
    if not path.is_file():raise HTTPException(404)
    return FileResponse(path)

class Message(BaseModel):
    name:str=Field(min_length=1,max_length=120)
    email:str=Field(min_length=3,max_length=254)
    message:str=Field(min_length=1,max_length=5000)
    website:str=''
@app.post('/api/contact')
def contact(payload:Message,request:Request):
    if not json.loads(setting('published'))['settings'].get('contact_form',True):raise HTTPException(404)
    if payload.website:return {'ok':True}
    email=payload.email.strip()
    if not valid_email(email):raise HTTPException(422,'Enter a valid email address.')
    rate(request,'contact',4,3600)
    with db() as c:
        message_id=c.execute('INSERT INTO messages(created,name,email,message) VALUES (?,?,?,?)',(time.time(),payload.name,email,payload.message)).lastrowid
        enqueue(c,message_id,MAIL_SETTINGS.owner,MAIL_SETTINGS,kind='owner')
        enqueue(c,message_id,email,MAIL_SETTINGS)
    worker=getattr(request.app.state,'email_worker',None)
    if worker:worker.wake()
    return {'ok':True}
@app.get('/api/admin/messages')
def messages(row=Depends(admin)):
    with db() as c:return [dict(r) for r in c.execute('''SELECT m.*,e.status AS confirmation_status,
        e.error AS confirmation_error,e.attempts AS confirmation_attempts,e.sent_at AS confirmation_sent_at,
        n.status AS notification_status,n.error AS notification_error
        FROM messages m LEFT JOIN email_outbox e ON e.message_id=m.id AND e.kind='confirmation'
        LEFT JOIN email_outbox n ON n.message_id=m.id AND n.kind='owner' ORDER BY m.created DESC''')]
@app.get('/api/admin/email-status')
def email_status(row=Depends(admin)):
    return {'mode':MAIL_SETTINGS.mode}
@app.delete('/api/admin/messages/{message_id}')
def delete_message(message_id:int,row=Depends(admin)):
    with db() as c:
        previews=c.execute('SELECT id FROM email_outbox WHERE message_id=?',(message_id,)).fetchall()
        c.execute('DELETE FROM email_outbox WHERE message_id=?',(message_id,))
        c.execute('DELETE FROM messages WHERE id=?',(message_id,))
    for preview in previews:(LOCAL/'email-previews'/(preview['id']+'.eml')).unlink(missing_ok=True)
    return {'ok':True}

app.mount('/static',StaticFiles(directory=ROOT/'app/static'),name='static')
@app.get('/admin')
def admin_page():return FileResponse(ROOT/'app/templates/admin.html')
@app.get('/lab')
def lab_page(request:Request):
    session(request);return FileResponse(ROOT/'app/templates/lab.html')
@app.get('/preview')
def preview_page(request:Request):
    session(request);return FileResponse(ROOT/'app/templates/index.html')
@app.get('/projects/{slug}')
def project_page(slug:str):return FileResponse(ROOT/'app/templates/index.html')
@app.get('/')
def home():return FileResponse(ROOT/'app/templates/index.html')
@app.get('/health')
def health():return {'status':'ok'}
