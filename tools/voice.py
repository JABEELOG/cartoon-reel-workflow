"""Voice over + word timing + lip sync keys.
  python3 tools/voice.py my-story --draft   silent, estimated timing (free, no key needed)
  python3 tools/voice.py my-story           real voice from ElevenLabs (uses your credits)
Reads script.txt and lines.json, writes voice/*.mp3 and voice.json.
In a passage of lines.json: "take" chooses a take, "lock": true keeps it (no new credits), "tempo": 1.08 makes it 8% faster."""
import base64,json,os,re,subprocess,sys,time,urllib.error,urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from common import config,story,pcm,cache
if len(sys.argv)<2: sys.exit(__doc__)
D=story(sys.argv[1]);P=json.loads((D/'lines.json').read_text('utf8'));DRAFT='--draft' in sys.argv;(D/'voice').mkdir(exist_ok=True)
norm=lambda s:re.sub(r'[\W_]','',s.lower());flat=lambda s:re.sub(r'\s+',' ',re.sub(r'\s*—\s*','— ',s)).strip();untag=lambda s:re.sub(r'\[[^\]]*\]',' ',s)
LINES=[l for p in P['passages'] for l in p['lines']]
# 1. the script must be used word for word
mine=flat(' '.join(l['text'] for l in LINES if not l.get('hook')));want=flat((D/'script.txt').read_text('utf8'))
if mine!=want:
    i=next((i for i,(a,b) in enumerate(zip(mine,want)) if a!=b),min(len(mine),len(want)));sys.exit(f'lines.json does not match script.txt.\n  script: ...{want[max(0,i-30):i+40]}\n  lines:  ...{mine[max(0,i-30):i+40]}')
print('Script matches word for word.')
for l in LINES:
    a,b=l['text'].split(),untag(l.get('say',l['text'])).split()
    if len(a)!=len(b): sys.exit(f"Line {l['id']}: \"say\" has {len(b)} words but \"text\" has {len(a)}. Keep the same number of words.")
    for x,y in zip(a,b):
        if norm(x)!=norm(y): print(f"  note: line {l['id']} shows \"{x}\" but says \"{y}\"")
VI={'a':('A',1),'e':('E',.95),'i':('E',.7),'o':('O',1),'u':('O',.75),'w':('O',.5),'y':('E',.4),'m':('M',1),'b':('M',1),'p':('M',1)}
def keysfor(chars):          # [(letter,time,loudness)] -> mouth shapes
    K=[];pc=''
    for c,t,v in chars:
        if c==pc: continue
        pc=c
        if c in VI: s,m=VI[c]
        elif c.isalnum(): s,m='E',.28
        elif c in '.!?,;:': s,m='M',0
        else: continue
        if s in 'AEO' and m>.3: m=m*(.45+.55*v) if v>.08 else 0
        if K and t-K[-1][0]<.022: K.pop()
        K.append([round(t,3),s,round(m,2)])
    return K
def save(k,y): subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','44100','-ac','1','-i','-','-b:a','128k',str(D/'voice'/f'{k}.mp3')],input=(np.clip(y,-1,1)*32767).astype('<i2').tobytes(),check=True)
J={}
if DRAFT:
    for l in LINES:
        t=.08;w=[];ch=[]
        for x in untag(l.get('say',l['text'])).split():
            w.append(round(t,3))
            for c in x.lower(): ch.append((c,t,.8));t+=.062 if c.isalnum() else 0
            t+=.30 if x[-1] in '.!?' else .16 if x[-1] in ',;:—' else .05
        dur=round(t,3);J[l['id']]={'who':l['who'],'text':l['text'],'dur':dur,'keys':keysfor(ch)+[[round(dur-.04,3),'M',0]],'w':w};save(l['id'],np.zeros(int(dur*44100)))
else:
    V=config()['elevenLabsVoiceId'];key=os.environ.get('ELEVENLABS_API_KEY') or 'placeholder'      # a cloud session can add the real key by itself
    if not V: sys.exit('Set your ElevenLabs voice id in config.local.json, or in ELEVENLABS_VOICE_ID.')
    S=dict(P.get('voice',{}));model=S.pop('model','eleven_v4');lang=S.pop('language','fil');takes=S.pop('takes',2);C=cache(D.name)
    def gen(a):
        i,t=a;say=' '.join(l.get('say',l['text']) for l in P['passages'][i]['lines']);body={'text':say,'model_id':model,'language_code':lang,'seed':21+t,'voice_settings':S};f=C/f'p{i}_{t}.json'
        if f.exists() and P['passages'][i].get('lock'): return      # a chosen take is kept as it is
        if f.exists() and json.loads(f.read_text('utf8')).get('ask')==[V,body]: return
        r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128',json.dumps(body).encode(),{'xi-api-key':key,'Content-Type':'application/json'})
        for n in range(8):
            try: d=json.load(urllib.request.urlopen(r,timeout=90));break
            except urllib.error.HTTPError as e:
                if e.code!=429 or n==7: sys.exit(f'ElevenLabs said {e.code}: {e.read().decode()[:300]}')
                time.sleep(3+2*n)      # too many at once: wait and try again
        d['ask']=[V,body];f.write_text(json.dumps(d),'utf8');(C/f'p{i}_{t}.mp3').write_bytes(base64.b64decode(d['audio_base64']))
    with ThreadPoolExecutor(2) as ex: list(ex.map(gen,[(i,t) for i,p in enumerate(P['passages']) for t in ([p.get('take',0)] if p.get('lock') else range(takes))]))      # 2 at a time keeps within the usual limit
    N=len(P['passages']);TK=[p.get('take',0) for p in P['passages']];SP=[p.get('tempo',1) for p in P['passages']]
    A=[pcm(C/f'p{i}_{TK[i]}.mp3',af=f'atempo={SP[i]}' if SP[i]!=1 else None) for i in range(N)];top=max(np.abs(x).max() for x in A)
    for i,p in enumerate(P['passages']):
        al=json.loads((C/f'p{i}_{TK[i]}.json').read_text('utf8'))['alignment'];C_=al['characters'];S0=[t/SP[i] for t in al['character_start_times_seconds']];E0=[t/SP[i] for t in al['character_end_times_seconds']];x=A[i]/top*.92
        env=np.array([np.sqrt((x[j:j+441]**2).mean()) for j in range(0,len(x),441)]);pk=np.percentile(env,95);toks=[];cur=[];dep=0
        for j,c in enumerate(C_):
            if c=='[': dep=1
            if not dep and not c.isspace(): cur.append(j)
            if (dep or c.isspace()) and cur: toks.append(cur);cur=[]
            if c==']': dep=0
        if cur: toks.append(cur)
        n=0;R=[]
        for l in p['lines']: m=len(l['text'].split());R.append((l,toks[n:n+m]));n+=m
        assert n==len(toks),f'passage {i}: {n} words written, {len(toks)} spoken'
        cut=[0.]
        for (_,a),(_,b) in zip(R,R[1:]):      # cut between two lines at the quietest moment
            e0=E0[[j for j in a[-1] if C_[j].isalnum()][-1]];s1=S0[b[0][0]];lo=int((e0-.05)*100);hi=max(lo+4,int(min(e0+.40,s1+.08)*100)+1);q=np.convolve(env,np.ones(3)/3,'same')[lo:hi];cut.append((lo+int(q.argmin()))/100)
        cut.append(len(x)/44100)
        for m,(l,T) in enumerate(R):
            q=env[int(cut[m]*100):int(cut[m+1]*100)];on=np.where(q>.05*pk)[0];s0=cut[m]+max(0,on[0]-3)/100;s1=min(cut[m+1],cut[m]+(on[-1]+10)/100);K=[];t=0
            while t<S0[T[0][0]]-s0-.12:      # a laugh or a breath before the first word still moves the mouth
                v=float(np.clip(env[int((s0+t)*100):int((s0+t)*100)+9].max()/pk,0,1));K.append([round(t,3),'E' if len(K)%2 else 'A',round(v*(.45 if len(K)%2 else .9),2)]);t+=.09
            loud=lambda j:float(np.clip(1.15*max(env[int(S0[j]*100):int(max(E0[j],S0[j]+.05)*100)+2],default=0)/pk,0,1))
            K+=keysfor([(C_[j].lower(),max(0,S0[j]-s0),loud(j)) for w in T for j in w]);dur=s1-s0;K=[z for z in K if z[0]<dur-.05]+[[round(dur-.04,3),'M',0]]
            y=x[int(s0*44100):int(s1*44100)].copy();f=220;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);save(l['id'],y)
            J[l['id']]={'who':l['who'],'text':l['text'],'dur':round(dur,3),'keys':K,'w':[round(max(0,S0[w[0]]-s0),3) for w in T]}
(D/'voice.json').write_text(json.dumps(J,ensure_ascii=False,separators=(',',':')),'utf8')
print(('DRAFT (silent) ' if DRAFT else '')+'  '.join(f"{k} {v['dur']}s" for k,v in J.items()));print('total',round(sum(v['dur'] for v in J.values()),1),'seconds of voice')
