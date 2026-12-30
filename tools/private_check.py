"""Run before every push:  python3 tools/private_check.py
Looks through every file Git would upload for your private words (config.local.json: shirtName, voice id, privateWords),
email addresses, page links, home folders and API keys."""
import re,subprocess,sys
from common import ROOT,config
c=config();words=[w for w in [c.get('shirtName'),c.get('elevenLabsVoiceId'),*c.get('privateWords',[])] if w]
if not words: print('Note: config.local.json has no private words yet, so only the general checks run.')
R=[(re.escape(w),'private word') for w in words]+[(r'[\w.+-]+@[\w-]+\.(?:com|net|org|ph)\b','email address'),(r'(?:facebook|instagram|tiktok|fb)\.com/[\w.]+','social page link'),(r'[A-Z]:\\+Users\\+\w+','home folder'),(r'\b(?:sk_[0-9a-f]{20,}|gh[pousr]_\w{20,})','API key')]
files=subprocess.run(['git','ls-files','-co','--exclude-standard'],cwd=ROOT,capture_output=True,text=True,check=True).stdout.splitlines();bad=0
for f in files:
    p=ROOT/f
    if not p.is_file() or f.startswith('licenses/') or f.startswith('studio/three.'): continue
    s=f+'\n'+p.read_bytes().decode('utf8','ignore')
    for r,k in R:
        for m in re.finditer(r,s,re.I): bad+=1;print(f'{f}: {k} found (line {s[:m.start()].count(chr(10))})')
print(f'{len(files)} files checked. '+('DO NOT PUSH until these are fixed.' if bad else 'Nothing private found.'));sys.exit(bool(bad))
