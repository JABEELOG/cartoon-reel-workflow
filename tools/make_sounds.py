"""Sound recipes: every effect is made with maths, so nothing is copied from anyone.
Copy a line, change it, run it, and the new sound lands in studio/audio:  python3 tools/make_sounds.py"""
import numpy as np,wave,subprocess
from common import ROOT,cache
O=str(ROOT/'studio'/'audio')+'/';W=str(cache('sounds'))+'/';sr=44100;rng=np.random.default_rng(8);t=lambda d:np.arange(int(d*sr))/sr;N=lambda n:rng.standard_normal(n)
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
def nz(x,a=.8): f=np.minimum(1,np.arange(len(x))[::-1]/(.006*sr));x=x*f;return x/np.abs(x).max()*a
def fart(d,f0,f1,w=9):
    a=t(d);f=f0*(f1/f0)**(a/d)*(1+.16*np.sin(2*np.pi*w*a)+.10*bp(N(len(a)),2,25)/.02*.02);ph=np.cumsum(f)/sr%1;x=np.exp(-ph*7)-.35+.25*np.exp(-((ph-.45)/.08)**2);x=bp(x,60,2600)+.12*bp(N(len(a)),300,2500)*np.exp(-ph*5);return x*np.minimum(1,a/.02)*(.75+.25*np.sin(2*np.pi*5*a))*np.minimum(1,(d-a)/.05)
S={}
S['fart']=nz(np.concatenate([fart(.62,128,96,7),np.zeros(int(.05*sr)),fart(.17,150,120,14),np.zeros(int(.04*sr)),fart(.34,118,210,11)]),.95)
S['fart2']=nz(fart(.30,170,250,13),.8)
a=t(.62);S['bleep']=nz(np.sin(2*np.pi*1000*a)*np.minimum(1,a/.004),.42)
a=t(.75);S['skid']=nz((bp(N(len(a)),1500,3400)*.8+np.sign(np.sin(2*np.pi*np.cumsum(930-240*a+30*np.sin(2*np.pi*21*a))/sr))*.35)*np.minimum(1,a/.03)*np.exp(-a*.8),.42)
a=t(.9);S['poof']=nz(bp(N(len(a)),180,2600)*np.exp(-a*7)*np.minimum(1,a/.01)+.8*np.sin(2*np.pi*70*a)*np.exp(-a*16)+sum(.10*np.where(a>i*.05,np.sin(2*np.pi*f*(a-i*.05))*np.exp(-np.maximum(0,a-i*.05)*9),0) for i,f in enumerate([1568,1976,2349,3136])),.8)
a=t(.9);S['saw']=nz(sum(g*np.sin(2*np.pi*f*a+3*np.sin(2*np.pi*31*a)) for f,g in((1830,1),(2710,.7),(3940,.5)))*np.minimum(1,a/.05)*np.minimum(1,(.9-a)/.2)+.6*bp(N(len(a)),2500,8000)*np.sin(np.pi*a/.9),.34)
a=t(.5);S['shing']=nz(sum(g*np.sin(2*np.pi*f*a)*np.exp(-a*d) for f,g,d in((3100,1,7),(4650,.7,9),(6900,.5,12)))+.5*bp(N(len(a)),3000,9000)*np.exp(-a*25),.42)
x=np.zeros(int(.5*sr))
for i in(0,1):
    u=t(.05);k=bp(N(len(u)),1200,4500)*np.exp(-u*120)+.7*np.sin(2*np.pi*(1500-350*i)*u)*np.exp(-u*110);j=int(i*.25*sr);x[j:j+len(k)]+=k
S['tick']=nz(x,.6)
a=t(.75);S['buzz']=nz(sum(np.sign(np.sin(2*np.pi*f*a)) for f in(116,146))*np.minimum(1,a/.01)*np.minimum(1,(.75-a)/.06)*np.where((a<.28)|(a>.36),1,0),.34)
x=np.zeros(int(2.0*sr))
for st,d,ns in((0,.13,(392,523,659)),(.15,.13,(392,523,659)),(.30,.13,(392,523,659)),(.45,.42,(523,659,784)),(.92,.95,(659,784,1047))):
    u=t(d);k=sum(np.sign(np.sin(2*np.pi*f*u))*.3+np.sin(2*np.pi*f*u)+.4*np.sin(4*np.pi*f*u) for f in ns)*np.minimum(1,u/.01)*np.exp(-u*1.8)*np.minimum(1,(d-u)/.03);j=int(st*sr);x[j:j+len(k)]+=k[:len(x)-j]
S['fanfare']=nz(x,.5)
a=t(2.6);S['cheer']=nz(bp(N(len(a)),450,2300)*(.7+.3*bp(N(len(a)),1,9)/.012*.012)*np.minimum(1,a/.25)*np.minimum(1,(2.6-a)/.9),.42)
a=t(.5);S['horn']=nz(sum(np.sign(np.sin(2*np.pi*f*a)) for f in(392,494))*np.where((a<.15)|(a>.22),1,0)*np.minimum(1,a/.01)*np.minimum(1,(.5-a)/.03),.22)
a=t(1.1);S['ghost']=nz(np.sin(2*np.pi*np.cumsum(340+190*np.sin(np.pi*a/1.1)+14*np.sin(2*np.pi*6*a))/sr)*np.sin(np.pi*a/1.1)**.7+.15*bp(N(len(a)),500,2000)*np.sin(np.pi*a/1.1),.42)
a=t(8);w=np.minimum(1,np.minimum(a,8-a)/.4)
S['magicbed']=(sum(np.sin(2*np.pi*f*a+p)*(.55+.45*np.sin(2*np.pi*a*k/8+p)) for f,p,k in((146.875,0,1),(174.625,1,2),(220,2,1),(261.625,4,3),(440,3,2)))/16)*w
S['hellbed']=(bp(N(len(a)),40,260)*.05/.05*.10+.05*np.sin(2*np.pi*55*a)*(.6+.4*np.sin(2*np.pi*a/4))+bp(N(len(a)),900,3000)*(rng.random(len(a))>.9995)*2)*w;S['hellbed']*=.24/np.abs(S['hellbed']).max()
b=bp(N(len(a)),350,1800);S['crowd']=b/np.abs(b).max()*.16*(.8+.2*np.sin(2*np.pi*a/4))*w
b=np.sin(2*np.pi*np.cumsum(62+4*np.sin(2*np.pi*3*a))/sr);b=np.sign(b)*.3+b;b=bp(b,40,420)+bp(N(len(a)),120,700)*.4;S['engine']=b/np.abs(b).max()*.20*w
for k,x in S.items():
    p=W+k+'.wav';q=wave.open(p,'wb');q.setnchannels(1);q.setsampwidth(2);q.setframerate(sr);q.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());q.close();subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-b:a','96k',O+k+'.mp3'],check=True)
print(len(S),'sounds',{k:(round(len(x)/sr,2),round(float(np.abs(x).max()),2)) for k,x in S.items()})
