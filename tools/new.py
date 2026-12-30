"""Start a new story:  python3 tools/new.py my-story"""
import shutil,sys,re
from common import ROOT
n=sys.argv[1] if len(sys.argv)>1 else ''
if not re.fullmatch(r'[a-z0-9-]+',n): sys.exit('Use small letters, numbers and dashes, for example: python3 tools/new.py my-story')
d=ROOT/'stories'/n
if d.exists(): sys.exit(f'stories/{n} already exists.')
shutil.copytree(ROOT/'templates'/'story',d);print(f'Made stories/{n}. Next: put the script in stories/{n}/script.txt')
