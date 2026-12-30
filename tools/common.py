import json,os,pathlib,subprocess,sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
def config():
    p=ROOT/'config.local.json';c=json.loads((ROOT/'config.example.json').read_text('utf8'))
    if p.exists(): c.update(json.loads(p.read_text('utf8')))
    c['elevenLabsVoiceId']=os.environ.get('ELEVENLABS_VOICE_ID') or c['elevenLabsVoiceId'];return c
def story(a):
    for p in (pathlib.Path(a),ROOT/'stories'/a,ROOT/'examples'/a):
        if (p/'lines.json').exists(): return p.resolve()
    sys.exit(f'No story called "{a}". Make one with: python3 tools/new.py {a}')
def pcm(f,sr=44100,af=None):
    import numpy as np
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),*(['-af',af] if af else []),'-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<i2')/32768
def out(name):
    d=pathlib.Path(config()['outputFolder']);d=(d if d.is_absolute() else ROOT/d)/name;d.mkdir(parents=True,exist_ok=True);return d
def cache(name): d=ROOT/'.cache'/name;d.mkdir(parents=True,exist_ok=True);return d
