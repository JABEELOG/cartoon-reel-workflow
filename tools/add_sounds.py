"""Use your own sound effects:  python3 tools/add_sounds.py path/to/folder-or-zip
Trims the silence, evens the loudness, removes hidden tags, finds the moment each sound hits, and saves to my-sounds/.
Git ignores my-sounds/. Afterwards any story can use a sound by its file name, and my-sounds/swap.json says which
built-in storyboard sounds are replaced by yours in every video."""
import json,pathlib,re,subprocess,sys,tempfile,zipfile,numpy as np
from common import ROOT,pcm
if len(sys.argv)<2: sys.exit(__doc__)
src=pathlib.Path(sys.argv[1]);O=ROOT/'my-sounds';O.mkdir(exist_ok=True);tmp=None
if src.suffix.lower()=='.zip': tmp=tempfile.TemporaryDirectory();zipfile.ZipFile(src).extractall(tmp.name);src=pathlib.Path(tmp.name)
read=lambda n:json.loads((O/n).read_text('utf8')) if (O/n).exists() else {}
M=read('sounds.json');W=read('swap.json');sr=44100;n=441;
JUNK=r'(?:^|_)(?:sound_effects?|sound|sfx|hd|\d+_?kbps|getmp3_pro|free|no_copyright(?:_sounds?)?|gaming|meme|extended|mp3)(?=_|$)'
def name(s):      # short names, and never the same name as a built-in sound
    a=re.sub(r'[^a-z0-9]+','_',s.lower()).strip('_');b=a
    while re.search(JUNK,b): b=re.sub(JUNK,'',b,count=1)
    k=re.sub(r'_+','_',b).strip('_') or a;return 'my_'+k if (ROOT/'studio'/'audio'/f'{k}.mp3').exists() else k
files=[f for f in sorted(src.rglob('*')) if f.suffix.lower() in ('.mp3','.wav','.m4a','.ogg','.aac','.flac') and '__MACOSX' not in f.parts]
if not files: sys.exit('No sound files found there.')
for f in files:
    k=name(f.stem);x=pcm(f)
    if len(x)<n*3 or np.abs(x).max()<.001: print(f'{f.name}: empty, skipped');continue
    e=np.sqrt([(x[i:i+n]**2).mean() for i in range(0,len(x)-n,n)]);on=np.where(e>.04*e.max())[0];x=x[max(0,on[0]-1)*n:(on[-1]+3)*n].copy()
    a=min(len(x)//4,int(.004*sr));z=min(len(x)//3,int(.03*sr));x[:a]*=np.linspace(0,1,a);x[-z:]*=np.linspace(1,0,z)
    e=np.sqrt([(x[i:i+n*4]**2).mean() for i in range(0,max(1,len(x)-n*4),n)]);x*=min(.24/e.max(),.85/np.abs(x).max());hit=int(np.argmax(e>.8*e.max()))/100+.01;hit=.01 if hit>.7 else hit      # a late peak means a long sound, so start it on the moment
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-map_metadata','-1','-b:a','160k',str(O/f'{k}.mp3')],input=(x*32767).astype('<i2').tobytes(),check=True)
    M[k]={'len':round(len(x)/sr,2),'hit':round(hit,2)};print(f"{k:24}{M[k]['len']:5.2f}s  hits at {M[k]['hit']:.2f}s")
if not W:      # first time: guess from the names; edit swap.json freely afterwards
    for built,pat,longest in (('whoosh',r'wh?oo?sh|swipe|swish',.9),('thud',r'impact|boom|slam',9),('ting',r'correct|ding\b|bell',1.2),('pop',r'pop',.5),('fart',r'fart|utot|kentut',2),('cheer',r'cheer|applause',9)):
        u=[k for k in M if re.search(pat,k) and M[k]['len']<=longest]
        if u: W[built]=u
(O/'sounds.json').write_text(json.dumps(M,indent=1),'utf8');(O/'swap.json').write_text(json.dumps(W,indent=1),'utf8');print('Swaps in every video:',W)
