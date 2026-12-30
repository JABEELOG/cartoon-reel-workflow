"""Voice, sound effects and background beds into one track. Called by render.js."""
import json,pathlib,re,sys,wave,numpy as np
from common import ROOT,pcm
D=pathlib.Path(sys.argv[1]);C=ROOT/'.cache'/D.name;d=json.loads((C/'events.json').read_text('utf8'));sr=44100;n=int(d['total']*sr);m=np.zeros(n+sr*8);have={};MY=ROOT/'my-sounds'
read=lambda n:json.loads((MY/n).read_text('utf8')) if (MY/n).exists() else {}
HIT,SWAP=read('sounds.json'),read('swap.json');turn={};ev=[]
for t,k,g,*own in d['ev']:      # your own sounds take over the storyboard ones, one after the other; footsteps and other move sounds stay
    if own and SWAP.get(k): i=turn[k]=turn.get(k,-1)+1;k=SWAP[k][i%len(SWAP[k])];g=max(g,.7)
    if k in HIT: t-=HIT[k]['hit']      # the hit lands on the moment, not the start of the file
    ev.append([t,k,g])
d['ev']=ev
def ld(k):
    if k not in have:
        f=D/(k+'.mp3') if k.startswith('voice/') else MY/(k+'.mp3') if (MY/(k+'.mp3')).exists() else ROOT/'studio'/'audio'/(k+'.mp3')
        if not f.exists(): sys.exit(f'No sound called "{k}"')
        have[k]=pcm(f)
    return have[k]
duck=np.ones(len(m))      # everything else gets quieter under the voice
for t,k,g in d['ev']:
    if k.startswith('voice/'): i=max(0,int(t*sr));duck[i:i+len(ld(k))]=.5
L=json.loads((D/'lines.json').read_text('utf8'));V=json.loads((D/'voice.json').read_text('utf8'));BAD=L.get('bleep',[])
def bleeped(k,x):      # "bleep": ["word", ...] in lines.json covers those words in a second, clean version
    v=V[k.split('/')[1]];x=x.copy()
    for i,w in enumerate(v['text'].split()):
        if not any(re.sub(r'\W','',w.lower()).startswith(b) for b in BAD): continue
        a=v['w'][i]-.02;z=min(v['w'][i+1] if i+1<len(v['w']) else v['dur'],a+.52);a,z=max(0,int(a*sr)),min(len(x),int(z*sr));x[a:z]=.16*np.sin(2*np.pi*1000*np.arange(z-a)/sr)*np.minimum(1,np.minimum(np.arange(z-a),np.arange(z-a)[::-1])/200)
    return x
base=m
for name in ['mix']+(['mix-clean'] if BAD else []):
    m=base.copy()
    for t,k,g in d['ev']:
        x=ld(k);x=bleeped(k,x) if name=='mix-clean' and k.startswith('voice/') else x;i=int(t*sr);x=x[max(0,-i):];i=max(0,i);j=min(len(m),i+len(x));x=x[:j-i];m[i:j]+=x*g*(.62 if k.startswith('voice/') else .42*duck[i:j])
    BED={'japan':('ambience',.7),'spain':('city',.5),'amerika':('city',.8),'pilipinas':('city',.7),'dagat':('ambience',.6),'kubyerta':('ambience',.6),'heaven':('heaven',.55),'condo':('city',.8),'dark':('city',.12),'room':('city',.35),'pop':('city',.1),'road':('city',.5),'stadium':('crowd',.6),'crowd':('crowd',1.3),'magic':('magicbed',.8),'board':('magicbed',.8),'hell':('hellbed',1),'shout':('magicbed',.3),'forest':('ambience',.7),'isla':('ambience',.7),'court':('ambience',.5),'gameshow':('crowd',.22),'manonood':('crowd',.35),'mundo':('magicbed',.7),'isip':('magicbed',.6),'langitkalsada':('ambience',.7),'simbahan':('ambience',.35),'kampo':('ambience',.8),'ospital':('ambience',.5),'engine':('engine',.8),'pantalan':('alonbed',.8),'laot':('alonbed',1.1),'baryo':('ambience',.8),'ilog':('ambience',.8),'daan':('ambience',.8),'mapa':('alonbed',.45),**{k:(k,1) for k in('ulanbed','alonbed','motorbed','gabibed')}};runs=[]
    for a,b,s in d['amb']:
        if runs and runs[-1][2]==s: runs[-1][1]=b
        else: runs.append([a,b,s])
    for a,b,s in runs:
        if s not in BED: continue
        k,g=BED[s];i=int(a*sr);j=min(n,int(b*sr)+int(.25*sr));y=np.resize(ld(k),j-i)*g;e=min(int(.25*sr),len(y)//2);y[:e]*=np.linspace(0,1,e);y[-e:]*=np.linspace(1,0,e);m[i:j]+=y*(.45+.55*duck[i:j])
    tug=[]      # music: views say musika: 'digmabed' or ['digmabed', .8], and it goes on until another view changes it
    for a,b,k,*g in d.get('mus',[]):
        g=g[0] if g else 1
        if tug and tug[-1][2:]==[k,g] and abs(tug[-1][1]-a)<.02: tug[-1][1]=b
        else: tug.append([a,b,k,g])
    for a,b,k,g in tug:
        i=int(a*sr);j=min(n,int(b*sr)+int(.6*sr));y=np.resize(ld(k),j-i)*g;e=min(int(.6*sr),len(y)//2);y[:e]*=np.linspace(0,1,e);y[-e:]*=np.linspace(1,0,e);m[i:j]+=y*(.35+.65*duck[i:j])
    m=m[:n];f=int(.35*sr);m[-f:]*=np.linspace(1,0,f);m=np.tanh(m*1.05);w=wave.open(str(C/f'{name}.wav'),'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((m*32000).astype('<i2').tobytes());print('Mixed',len(d['ev']),'sounds')
