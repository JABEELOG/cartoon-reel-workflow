"""Make a folder ready to upload + a small page to watch and download it.
  python3 tools/page.py my-story
Needs caption.txt and other-captions.txt in the story folder. Writes out/my-story/page/"""
import html,json,re,shutil,subprocess,sys,zipfile
from common import ROOT,story,out,cache
if len(sys.argv)<2: sys.exit(__doc__)
D=story(sys.argv[1]);n=D.name;V=out(n)/f'{n}.mp4';P=out(n)/'page'
if not V.exists(): sys.exit('Render the video first.')
cap=(D/'caption.txt').read_text('utf8').strip();more=(D/'other-captions.txt').read_text('utf8').strip()
for t in [cap,*re.split(r'\n-{10,}\n',more)]:
    if len(re.findall(r'#\w+',t))>5: sys.exit('A caption has more than 5 hashtags.')
    if re.search(r'(hook line|one short sentence|one real question|short version|story version)',t,re.I): sys.exit('A caption still has the example text. Write the real caption.')
    if re.search(r'https?://|like and share|tag a friend|comment (?:1|yes)|type yes|i-?share mo|mag-?share',t,re.I): sys.exit('A caption has a link or engagement bait. Take it out.')
P.mkdir(exist_ok=True);F=P/n;F.mkdir(exist_ok=True);LIMIT=30e6
M=F/f'{n}.mp4'
if M.exists() and M.stat().st_mtime>V.stat().st_mtime and 0<M.stat().st_size<LIMIT*1.02: pass      # already made from this video
elif V.stat().st_size<LIMIT: shutil.copy(V,M)
else:      # two passes, to stay under 30 MB with the best quality
    s=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(V)],capture_output=True,text=True).stdout);k=int((LIMIT*.97*8/s-165e3)/1000);a=['-c:v','libx264','-preset','slow','-b:v',f'{k}k','-maxrate',f'{int(k*2.2)}k','-bufsize',f'{k*3}k','-passlogfile',str(cache(n)/'pass')]
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(V),*a,'-pass','1','-an','-f','null','-'],check=True);subprocess.run(['ffmpeg','-v','error','-y','-i',str(V),*a,'-pass','2','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(F/f'{n}.mp4')],check=True)
(F/'caption.txt').write_text(cap+'\n','utf8');(F/'other-captions.txt').write_text(more+'\n','utf8');(F/'upload-checklist.txt').write_text((ROOT/'templates'/'upload-checklist.txt').read_text('utf8').replace('VIDEO.mp4',f'{n}.mp4'),'utf8')
subprocess.run(['ffmpeg','-v','error','-y','-ss','1.2','-i',str(V),'-frames:v','1','-vf','scale=720:-1','-q:v','3',str(P/'poster.jpg')],check=True)
with zipfile.ZipFile(P/f'{n}.zip','w') as z:
    for f in sorted(F.iterdir()): z.write(f,f'{n}/{f.name}')
caps=[cap]+[re.sub(r'^CAPTION.*\n+','',t.strip()) for t in re.split(r'\n-{10,}\n',more)];title=json.loads((D/'lines.json').read_text('utf8')).get('title',n)
s=(ROOT/'templates'/'page'/'index.html').read_text('utf8');shutil.copy(ROOT/'studio'/'anton.woff2',P/'anton.woff2')
for a,b in (('{{title}}',html.escape(title)),('{{name}}',n),('{{captions}}',json.dumps(caps,ensure_ascii=False).replace('<','\\u003c'))): s=s.replace(a,b)
(P/'index.html').write_text(s,'utf8');print(P/'index.html')
