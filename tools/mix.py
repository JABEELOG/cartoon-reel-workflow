"""Voice, sound effects and background beds into one track. Called by render.js."""
import json,pathlib,sys,wave,numpy as np
from common import ROOT,pcm
D=pathlib.Path(sys.argv[1]);C=ROOT/'.cache'/D.name;d=json.loads((C/'events.json').read_text('utf8'));sr=44100;n=int(d['total']*sr);m=np.zeros(n+sr*8);have={}
def ld(k):
    if k not in have:
        f=D/(k+'.mp3') if k.startswith('voice/') else ROOT/'studio'/'audio'/(k+'.mp3')
        if not f.exists(): sys.exit(f'No sound called "{k}"')
        have[k]=pcm(f)
    return have[k]
duck=np.ones(len(m))      # everything else gets quieter under the voice
for t,k,g in d['ev']:
    if k.startswith('voice/'): i=max(0,int(t*sr));duck[i:i+len(ld(k))]=.5
for t,k,g in d['ev']:
    x=ld(k);i=max(0,int(t*sr));j=min(len(m),i+len(x));x=x[:j-i];m[i:j]+=x*g*(.62 if k.startswith('voice/') else .42*duck[i:j])
BED={'heaven':('heaven',.55),'condo':('city',.8),'dark':('city',.12),'room':('city',.35),'pop':('city',.1),'road':('city',.5),'stadium':('crowd',.6),'crowd':('crowd',1.3),'magic':('magicbed',.8),'board':('magicbed',.8),'hell':('hellbed',1),'shout':('magicbed',.3),'forest':('ambience',.7),'engine':('engine',.8)};runs=[]
for a,b,s in d['amb']:
    if runs and runs[-1][2]==s: runs[-1][1]=b
    else: runs.append([a,b,s])
for a,b,s in runs:
    if s not in BED: continue
    k,g=BED[s];i=int(a*sr);j=min(n,int(b*sr)+int(.25*sr));y=np.resize(ld(k),j-i)*g;e=min(int(.25*sr),len(y)//2);y[:e]*=np.linspace(0,1,e);y[-e:]*=np.linspace(1,0,e);m[i:j]+=y*(.45+.55*duck[i:j])
m=m[:n];f=int(.35*sr);m[-f:]*=np.linspace(1,0,f);m=np.tanh(m*1.05);w=wave.open(str(C/'mix.wav'),'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((m*32000).astype('<i2').tobytes());print('Mixed',len(d['ev']),'sounds')
