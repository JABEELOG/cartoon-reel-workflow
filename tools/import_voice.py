"""Uses a voice you made yourself on the ElevenLabs website, instead of the API.
  pip install onnxruntime        (once; the listening model, about 290 MB, downloads on first use)
  python3 tools/import_voice.py my-story --text      prints the text to paste into the website
  python3 tools/import_voice.py my-story voice.mp3   finds every word in the MP3, then makes voice/*.mp3 and voice.json
The MP3 must have the whole story from the first line to the last. Several MP3s in the right order work too."""
from difflib import SequenceMatcher
import json,re,subprocess,sys,tarfile,unicodedata,urllib.request,numpy as np
from common import cache,story,pcm,ROOT
if len(sys.argv)<3: sys.exit(__doc__)
D=story(sys.argv[1]);J=json.loads((D/'lines.json').read_text('utf8'));P=J['passages'];untag=lambda s:re.sub(r'\[[^\]]*\]',' ',s);say=lambda l:l.get('say',l['text'])
if sys.argv[2]=='--text': print('\n\n'.join(' '.join(say(l) for l in p['lines']) for p in P));sys.exit()
import onnxruntime as ort
M=cache('align-model')
if not (M/'tokens.txt').exists():
    print('Downloading the listening model...')
    with urllib.request.urlopen('https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-v2-int8-2026-02-05.tar.bz2') as r,tarfile.open(fileobj=r,mode='r|bz2') as t:
        for i in t:
            n=i.name.rsplit('/',1)[-1]
            if n in ('model.int8.onnx','tokens.txt'): (M/n).write_bytes(t.extractfile(i).read())
TOK={}
for l in (M/'tokens.txt').read_text('utf8').splitlines(): a,b=l.rsplit(' ',1);TOK.setdefault(a,int(b))
x=np.concatenate([pcm(f,16000) for f in sys.argv[2:]]).astype(np.float32);net=ort.InferenceSession(str(M/'model.int8.onnx'));SR=16000;H=320
# 1. letters heard in every 0.02 s, in overlapping pieces of 24 s
need=sorted({TOK[c] for l in P for q in l['lines'] for c in untag(say(q)).lower() if c in TOK and not c.isspace()}|{0});col={k:i for i,k in enumerate(need)};E=[];best=[];W,O=24*SR,2*SR;a=0
while True:
    y=x[a:a+W];y=(y-y.mean())/(y.std()+1e-6);y=np.pad(y,(0,max(0,SR-len(y))));g=net.run(None,{'x':y[None]})[0][0];g=g-g.max(1,keepdims=True);g-=np.log(np.exp(g).sum(1,keepdims=True))
    end=a+W>=len(x);lo=0 if a==0 else O//2//H;hi=len(g) if end else (W-O//2)//H;g=g[lo:hi];E.append(np.c_[g[:,need],g[:,5:].max(1)]);best+=g.argmax(1).tolist()
    if end: break
    a+=W-O
E=np.concatenate(E);N=len(E);STAR=E.shape[1]-1;back={v:k for k,v in TOK.items()}
# 2. the script, letter by letter. A number may be read in any way, so it matches anything
L=[];words=[]
for i,p in enumerate(P):
    for l in p['lines']:
        for w in untag(say(l)).split():
            s=len(L);z=unicodedata.normalize('NFC',w.lower())
            if re.search(r'\d',z): L+=[STAR]
            else: L+=[col[TOK[c]] for c in z if c.isalnum() and c in TOK]
            words.append((i,l['id'],w,s,len(L)))
# 3. best path through the sound
Q=[0]
for c in L: Q+=[c,0]
Q=np.array(Q);K=len(Q);d=np.full(K,-1e9);d[0]=E[0,0];d[1]=E[0,Q[1]];B=np.zeros((N,K),np.int8);skip=np.zeros(K,bool);skip[3::2]=Q[3::2]!=Q[1:-2:2]
for t in range(1,N):
    p1=np.r_[-1e9,d[:-1]];p2=np.where(skip,np.r_[-1e9,-1e9,d[:-2]],-1e9);c=np.stack([d,p1,p2]);b=c.argmax(0);B[t]=b;d=c[b,np.arange(K)]+E[t,Q]
k=K-1 if d[-1]>d[-2] else K-2;path=np.zeros(N,int)
for t in range(N-1,-1,-1): path[t]=k;k-=int(B[t,k])
on=np.full(len(L),-1);off=np.full(len(L),-1);sc=np.zeros(len(L))
for t,k in enumerate(path):
    if k%2:
        j=k//2
        if on[j]<0: on[j]=t
        off[j]=t+1;sc[j]=max(sc[j] if sc[j]<0 else -99,E[t,Q[k]])
F=H/SR;R=[]
for i,id,w,s,e in words: R.append((i,id,w,on[s]*F,off[e-1]*F,float(np.exp(sc[s:e]).mean()),s,e))
heard='';pv=0
for b in best:
    if b!=pv and b>3: heard+=back[b]
    pv=b
print('Heard:',heard)
plain=lambda s:re.sub(r'[\W_\d]','',s.lower());A,B_=plain(''.join(w[2] for w in words)),plain(heard);M_=[m for m in SequenceMatcher(None,A,B_,False).get_matching_blocks() if m.size>2];same=sum(m.size for m in M_)
print(f'{same/len(A):.0%} of the script was heard, {same/max(1,len(B_)):.0%} of the MP3 is script')
if same<.6*len(A) or same<.6*len(B_): sys.exit(f'This MP3 does not match the script of "{D.name}". Nothing was changed.')
pos=0
for m in M_:      # a longer piece of the script that was not heard
    if m.a-pos>12: print(f'  check: "{A[pos:m.a]}" was not heard clearly')
    pos=m.a+m.size
if len(A)-pos>12: print(f'  check: "{A[pos:]}" was not heard clearly')
bad=[r for r in R if r[5]<.25 and not re.search(r'\d',r[2])]
if len(bad)>.2*len(R): sys.exit(f'{len(bad)} of {len(R)} words were not found. Is this the MP3 for "{D.name}", from the first line to the last?')
for r in bad: print(f'  check: "{r[2]}" near {r[3]:.1f} s is not clear')
# 4. cut into passages at the quietest moment, in the form tools/voice.py uses
X=np.concatenate([pcm(f) for f in sys.argv[2:]]);env=np.array([np.sqrt((X[j:j+441]**2).mean()) for j in range(0,len(X),441)]);cut=[0.]
for i in range(1,len(P)):
    a=max(r[4] for r in R if r[0]==i-1);b=min(r[3] for r in R if r[0]==i);lo=int(a*100);hi=max(lo+3,int(b*100)-3);q=np.convolve(env,np.ones(5)/5,'same')[lo:hi];cut.append((lo+int(q.argmin()))/100)
cut.append(len(X)/44100);C=cache(D.name)
for i,p in enumerate(P):
    ch=[];S0=[];E0=[]
    for _,id,w,a,b,_,s,e in [r for r in R if r[0]==i]:
        z=[c for c in w if c.isalnum()];m=0;last=a
        for c in w:
            if c.isalnum():
                if e-s==len(z): u,v=on[s+m]*F,off[s+m]*F
                else: u,v=a+(b-a)*m/len(z),a+(b-a)*(m+1)/len(z)
                m+=1;last=v
            else: u=v=last
            ch.append(c);S0.append(max(0,u-cut[i]));E0.append(max(0,v-cut[i]))
        ch.append(' ');S0.append(E0[-1]);E0.append(E0[-1])
    p['take'],p['lock']=50,True;(C/f'p{i}_50.json').write_text(json.dumps({'alignment':{'characters':ch,'character_start_times_seconds':S0,'character_end_times_seconds':E0},'ask':'website'}),'utf8')
    y=X[int(cut[i]*44100):int(cut[i+1]*44100)];subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','44100','-ac','1','-i','-','-b:a','192k',str(C/f'p{i}_50.mp3')],input=(np.clip(y,-1,1)*32767).astype('<i2').tobytes(),check=True)
(D/'lines.json').write_text(json.dumps(J,ensure_ascii=False,indent=1)+'\n','utf8');print('Average match',round(float(np.mean([r[5] for r in R])),2),'over',len(R),'words')
sys.exit(subprocess.run([sys.executable,str(ROOT/'tools/voice.py'),str(D)]).returncode)
