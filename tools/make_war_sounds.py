"""War, storm and sea sounds, and three pieces of background music. Every one is made with maths, so nothing is copied from anyone.
  python3 tools/make_war_sounds.py            all of them
  python3 tools/make_war_sounds.py sabog      only that one"""
import numpy as np,wave,subprocess,sys
from common import ROOT,cache
O=str(ROOT/'studio'/'audio')+'/';W=str(cache('sounds'))+'/';sr=44100;t=lambda d:np.arange(int(d*sr))/sr
rng=np.random.default_rng(21);N=lambda n:rng.standard_normal(n);PI=np.pi;only=sys.argv[1:]
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
un=lambda x:x/np.abs(x).max()
def nz(x,a=.9,fade=.02): f=np.minimum(1,np.arange(len(x))[::-1]/(fade*sr));return un(x*f)*a
sat=lambda x,k:np.tanh(x*k)/np.tanh(k)
def put(x,y,at,g=1):
    i=int(at*sr);j=min(len(x),i+len(y))
    if j>i: x[i:j]+=y[:j-i]*g
def room(x,d=1.6,wet=.35,seed=3,lo=200,hi=3500):      # hills answering: a short, dark tail
    r=np.random.default_rng(seed);a=t(d);ir=bp(r.standard_normal(len(a)),lo,hi)*np.exp(-a*4.2/d*1.6);
    for q,g in((.11,.9),(.23,.6),(.41,.4)): ir[int(q*sr):int(q*sr)+900]+=g*np.abs(ir).max()*np.hanning(900)*r.standard_normal(900)
    n=len(x)+len(ir);y=np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n);y=un(y)*wet;y[:len(x)]+=un(x);return y
def shot(p=1.,body=1.):      # one rifle shot: crack, blast, chest thump
    a=t(.34);cr=bp(N(len(a)),1800*p,9000)*np.exp(-a*95);bl=bp(N(len(a)),180*p,2400*p)*np.exp(-a*26);th=np.sin(2*PI*np.cumsum(55+150*p*np.exp(-a*34))/sr)*np.exp(-a*17);return sat(un(cr)*1.0+un(bl)*1.05+un(th)*.95*body,2.6)
def boom(d=3.2,f=34,k=1.):
    a=t(d);sub=np.sin(2*PI*np.cumsum(f+95*np.exp(-a*13))/sr)*np.exp(-a*2.3);hit=bp(N(len(a)),60,1700)*np.exp(-a*8.5);rum=bp(N(len(a)),28,240)*np.exp(-a*1.5)*(1+.5*np.sin(2*PI*7*a+1)*np.exp(-a));cr=bp(N(len(a)),900,7000)*np.exp(-a*24)
    deb=np.zeros(len(a))
    for i in range(46): q=t(.05);put(deb,bp(N(len(q)),600,5200)*np.exp(-q*110),.28+rng.random()**1.6*(d-1.0),.22*rng.random())
    return sat(un(sub)*1.15+un(hit)*.95+un(rum)*.8+un(cr)*.5+deb*3*k,1.9)
def tambol(f=62,d=.7,g=1.):      # a big war drum
    a=t(d);return g*(np.sin(2*PI*np.cumsum(f+70*np.exp(-a*40))/sr)*np.exp(-a*6.5)+.35*un(bp(N(len(a)),150,1600))*np.exp(-a*38))
def loop(x,L):      # fold the tail back to the start, so it repeats without a gap
    n=int(L*sr);y=x[:n].copy();z=x[n:2*n];y[:len(z)]+=z;return y
def bed(f,L=8,x=.8):      # noise that repeats without a click
    n=int(L*sr);k=int(x*sr);y=f(n+k);w=np.linspace(0,1,k);y[:k]=y[:k]*np.sqrt(w)+y[n:n+k]*np.sqrt(1-w);return y[:n]
R={}
R['putok1']=lambda:nz(room(shot(1.),1.5,.34,3),.95)
R['putok2']=lambda:nz(room(shot(1.12,.8),1.4,.36,5),.93)
R['putok3']=lambda:nz(room(shot(.9,1.15),1.6,.36,9),.95)
def burst(n,gap,p,d,wet,lo=200,hi=3500,seed=4):
    x=np.zeros(int(d*sr))
    for i in range(n): put(x,shot(p*(1+.05*rng.normal()),.8),i*gap+.004*rng.random(),.85+.15*rng.random())
    return room(x,1.3,wet,seed,lo,hi)
R['ratrat']=lambda:nz(sat(un(burst(10,.092,.96,1.0,.30)),1.5),.93)      # machine gun burst, ten rounds
R['ratrat2']=lambda:nz(sat(un(burst(6,.098,1.08,.68,.34,seed=8)),1.5),.9)
R['malayo']=lambda:nz(bp(burst(9,.105,.8,1.1,.7,120,1400,6),70,1500),.55)      # the same, far away
R['sabog']=lambda:nz(room(boom(),1.9,.30,7,60,1600),.98,.4)
R['sabog2']=lambda:nz(room(boom(2.4,42,.6),1.6,.30,11,60,1800),.95,.3)
R['sabogmalayo']=lambda:nz(bp(boom(2.8,38,.1),24,420),.7,.5)
def rico():
    a=t(.62);f=3900*np.exp(-a*1.9)+260*np.sin(2*PI*27*a);return np.sin(2*PI*np.cumsum(f)/sr)*np.exp(-a*6.2)*(1-np.exp(-a*300))+.8*bp(N(len(a)),2500,9000)*np.exp(-a*90)
R['ricochet']=lambda:nz(room(rico(),.9,.25,2,500,6000),.55)
def tama():
    a=t(.30);return un(bp(N(len(a)),300,3200)*np.exp(-a*36))+.9*np.sin(2*PI*(120-60*a)*a)*np.exp(-a*26)+.4*bp(N(len(a)),2500,8000)*np.exp(-a*70)
R['tama']=lambda:nz(tama(),.75)      # a bullet into wood
def basyo(n=5,sp=.09):
    x=np.zeros(int((n*sp+.6)*sr))
    for i in range(n):
        for b,g in((0,1),(.075,.45),(.125,.22)):
            a=t(.3);f=4200+900*rng.random();y=sum(q*np.sin(2*PI*f*m*a)*np.exp(-a*z) for m,q,z in((1,1,22),(1.52,.6,28),(2.31,.4,38)));put(x,y,i*sp*(.7+.6*rng.random())+b,g*(.6+.4*rng.random()))
    return x
R['basyo']=lambda:nz(basyo(),.42)
def kasa():
    x=np.zeros(int(.62*sr))
    for at,f,g in((0,1500,.8),(.055,900,.6),(.27,1900,1),(.30,700,.9)):
        a=t(.12);put(x,un(bp(N(len(a)),f*.6,f*3))*np.exp(-a*75)+.35*np.sin(2*PI*f*1.7*a)*np.exp(-a*55),at,g)
    return x
R['kasa']=lambda:nz(kasa(),.72)      # pulling the bolt back
def lunsad(): a=t(.7);return np.sin(2*PI*np.cumsum(70+260*np.exp(-a*22))/sr)*np.exp(-a*11)+.7*un(bp(N(len(a)),200,1500))*np.exp(-a*24)
R['lunsad']=lambda:nz(room(sat(lunsad(),1.8),1.0,.3,6),.9)      # grenade launcher
def sipol(): a=t(1.05);return np.sin(2*PI*np.cumsum(2300-1350*(a/1.05)**1.3+20*np.sin(2*PI*9*a))/sr)*(a/1.05)**1.4+.12*bp(N(len(a)),1200,5000)*(a/1.05)**2
R['parating']=lambda:nz(sipol(),.45,.03)      # incoming
def tubig(): a=t(1.3);return bp(N(len(a)),260,4200)*(np.exp(-a*6)+.35*np.exp(-((a-.42)/.16)**2))+.9*np.sin(2*PI*np.cumsum(170-100*np.minimum(1,a*3))/sr)*np.exp(-a*13)
R['saboy']=lambda:nz(tubig(),.8,.2)      # a big splash
def kulog():
    a=t(3.6);e=np.exp(-a*1.2)*(1+.8*np.sin(2*PI*1.9*a+.5)**2);return un(bp(N(len(a)),30,320)*e)+.8*un(bp(N(len(a)),500,5500)*np.exp(-a*13))+.5*un(bp(N(len(a)),700,4000)*np.exp(-((a-.16)/.05)**2))
R['kulog']=lambda:nz(sat(kulog(),1.7),.95,.8)
def guho():
    a=t(2.8);x=un(bp(N(len(a)),35,420)*np.sin(PI*np.minimum(1,a/2.8))**.6)
    for i in range(34): q=.14*(.6+rng.random());b=t(q);put(x,un(bp(N(len(b)),80,900+900*rng.random()))*np.exp(-b*26),.1+rng.random()*2.3,.55*rng.random())
    return x
R['guho']=lambda:nz(sat(guho(),1.8),.92,.5)      # a landslide
def kahoy():
    x=np.zeros(int(1.2*sr))
    for i in range(9): b=t(.12);put(x,un(bp(N(len(b)),350,3800))*np.exp(-b*48)+.5*np.sin(2*PI*(240+300*rng.random())*b)*np.exp(-b*40),(i/9)**1.4*.8,1-.07*i)
    return x
R['wasak']=lambda:nz(kahoy(),.85)      # wood breaking
def radyo():
    a=t(1.5);x=.5*bp(N(len(a)),500,3200)*(.4+.6*(np.sin(2*PI*5.3*a)*np.sin(2*PI*2.1*a)>.1));x+=np.where((a>.05)&(a<.16),np.sin(2*PI*1450*a),0)*.8*np.abs(x).max()+np.where((a>1.32)&(a<1.4),np.sin(2*PI*1050*a),0)*.8*np.abs(x).max();return x
R['radyo']=lambda:nz(radyo(),.42)
def pusod():
    x=np.zeros(int(1.9*sr))
    for i in(0,.95): put(x,tambol(48,.35),i,1);put(x,tambol(42,.35),i+.26,.7)
    return bp(x,25,200)
R['kabog']=lambda:nz(pusod(),.9)      # a heart in the chest
def bagsak(): a=t(2.6);return np.sin(2*PI*np.cumsum(30+70*np.exp(-a*5))/sr)*np.exp(-a*1.5)+.8*un(tambol(55,2.6))+.35*un(bp(N(len(a)),80,900))*np.exp(-a*7)
R['bagsak']=lambda:nz(sat(bagsak(),2.),.97,.5)      # a trailer hit
def taas(): a=t(1.6);k=a/1.6;return (un(bp(N(len(a)),300,6000))*.5+.5*np.sin(2*PI*np.cumsum(110*2**(2.4*k))/sr)+.3*np.sin(2*PI*np.cumsum(165*2**(2.4*k))/sr))*k**2.4
R['pataas']=lambda:nz(taas(),.6,.012)      # a riser before a hit
# places
R['ulanbed']=lambda:un(bed(lambda n:un(bp(N(n),700,7500))*.7+un(bp(N(n),90,520)*(1+.7*np.sin(2*PI*np.arange(n)/sr/4)))*.8))*.42
def alon(n):
    a=np.arange(n)/sr;return un(bp(N(n),180,2600)*(.25+.75*np.maximum(0,np.sin(2*PI*a/4))**2.2))+.35*un(bp(N(n),60,320))
R['alonbed']=lambda:un(bed(alon))*.30
def makina(n):
    a=np.arange(n)/sr;p=(a*9.5)%1;return un(bp(np.exp(-p*9)*np.sin(2*PI*88*a)+.7*np.exp(-p*14)*N(n),50,1500))
R['motorbed']=lambda:un(bed(makina,8,.105))*.30
def gabi(n):
    a=np.arange(n)/sr;return un(np.sin(2*PI*4100*a)*np.maximum(0,np.sin(2*PI*15*a))*(np.sin(2*PI*.75*a)>0)*.5+.35*np.sin(2*PI*3300*a)*np.maximum(0,np.sin(2*PI*11*a))*(np.sin(2*PI*.5*a+1)>.3)+.5*bp(N(n),100,500)*.3)
R['gabibed']=lambda:un(bed(gabi))*.13
# music
def saw(f,d,h=14,c=1.): a=t(d);return sum(np.sin(2*PI*f*k*a+k)/k*np.exp(-k*.16/c) for k in range(1,h))
hz=lambda m:440*2**((m-69)/12)
def digma():      # battle: 132 beats a minute, eight bars, D minor
    q=60/132;L=32*q;x=np.zeros(int(2*L*sr))
    for bar in range(8):
        root=[38,38,41,36,38,38,34,36][bar]
        for i in range(16):
            at=(bar*4+i/4)*q;a=t(.15);y=saw(hz(root+[0,0,12,0,0,7,0,12,0,0,12,0,3,0,7,2][i]),.15,12,.8)*np.minimum(1,a/.004)*np.exp(-a*13);put(x,y,at,.30)
        for i,g in((0,1),(1.5,.7),(2,.95),(3,.6),(3.5,.75)): put(x,tambol(58,.6,g),(bar*4+i)*q,1.0)
        for i in range(8): b=t(.05);put(x,un(bp(N(len(b)),5000,12000))*np.exp(-b*90),(bar*4+i/2+.0)*q,.10+.05*(i%2))
        if bar%2==1:
            for i in range(6): put(x,tambol(88+8*i,.25,.5),(bar*4+3+i/6)*q,.8)
        a=t(4*q);
        for m,g in((root+12,.8),(root+19,.6),(root+24,.45)): put(x,saw(hz(m),4*q,9,.6)*np.minimum(1,a/.12)*np.minimum(1,(4*q-a)/.12)*g,bar*4*q,.10)
    return sat(un(loop(x,L)),1.6)
R['digmabed']=lambda:un(digma())*.34
def kaba():      # suspense: a low drone and a slow pulse
    L=9.6;x=np.zeros(int(2*L*sr));n=int(L*sr);a=np.arange(n)/sr
    x[:n]+=.5*(np.sin(2*PI*36.458333*a)+.7*np.sin(2*PI*54.6875*a)+.35*np.sin(2*PI*73.541667*a+np.sin(2*PI*a/L)))*(.8+.2*np.sin(2*PI*2*a/L))
    for i in range(8): put(x,tambol(46,.8,.9),i*1.2,.55);put(x,tambol(43,.6,.5),i*1.2+.28,.5)
    for at,m in((0,62),(2.4,63),(4.8,62),(7.2,61)):
        b=t(2.6);put(x,(np.sin(2*PI*hz(m)*b+.3*np.sin(2*PI*5*b))+.5*np.sin(2*PI*hz(m+7)*b))*np.sin(PI*b/2.6)**2,at,.16)
    return loop(x,L)
R['kababed']=lambda:un(kaba())*.30
def bayani():      # hero: slow, wide chords
    L=16.;x=np.zeros(int(2*L*sr))
    for i,ch in enumerate(((50,57,62,66,69),(45,57,61,64,69),(47,54,62,66,71),(43,55,59,62,67))):
        d=4.6;a=t(d);e=np.minimum(1,a/.35)*np.minimum(1,(d-a)/.7)
        for k,m in enumerate(ch): put(x,(saw(hz(m),d,8,.45)+.6*saw(hz(m)*1.0035,d,8,.45))*e,i*4,.13 if k else .22)
        put(x,tambol(50,1.0),i*4,.55);put(x,tambol(50,.8),i*4+3,.3);put(x,tambol(56,.8),i*4+3.5,.35)
    for at,m,d in((0,69,1.5),(1.5,66,.5),(2,74,2),(4,73,1.5),(5.5,69,.5),(6,76,2),(8,78,1.5),(9.5,74,.5),(10,81,2),(12,79,1.5),(13.5,78,.5),(14,76,2)):
        a=t(d+.3);put(x,(saw(hz(m),d+.3,7,.6))*np.minimum(1,a/.06)*np.minimum(1,(d+.3-a)/.25)*(1+.004*np.sin(2*PI*5*a)),at,.12)
    return loop(x,L)
R['bayanibed']=lambda:un(bayani())*.32
for k,f in R.items():
    if only and k not in only: continue
    x=f();p=W+k+'.wav';q=wave.open(p,'wb');q.setnchannels(1);q.setsampwidth(2);q.setframerate(sr);q.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());q.close();subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-b:a','128k',O+k+'.mp3'],check=True)
    r=np.sqrt(np.convolve(x**2,np.ones(2205)/2205)[::441]);print(f'{k:12s} {len(x)/sr:5.2f} s  peak {np.abs(x).max():.2f}  loudest 50 ms at {r.argmax()*.01-.05:.2f} s  rms {np.sqrt((x**2).mean()):.3f}')
