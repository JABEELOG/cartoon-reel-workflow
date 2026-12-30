"""Delete the render cache of one story (or all).  python3 tools/clean.py my-story | --all
The finished video, page and story files stay. Voice takes go too, so run it when you are happy with the voice."""
import shutil,sys
from common import ROOT
if len(sys.argv)<2: sys.exit(__doc__)
c=ROOT/'.cache';d=c if sys.argv[1]=='--all' else c/sys.argv[1].strip('/').split('/')[-1]
if not d.exists(): sys.exit('Nothing to clean.')
n=sum(f.stat().st_size for f in d.rglob('*') if f.is_file());shutil.rmtree(d);print(f'Freed {n/1e6:.0f} MB')
