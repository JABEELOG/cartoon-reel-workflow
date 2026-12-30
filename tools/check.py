"""Checks a finished video:  python3 tools/check.py out/my-story/my-story.mp4 [frames expected]"""
import re,subprocess,sys
f=sys.argv[1];want=int(sys.argv[2]) if len(sys.argv)>2 else None;bad=[]
p=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,nb_frames:format=duration,size','-of','default=nk=1:nw=1',f],capture_output=True,text=True,check=True).stdout.split();w,h,n=map(int,p[:3]);dur=float(p[3])
if (w,h)!=(1080,1920): bad.append(f'size is {w}x{h}')
if want and n!=want: bad.append(f'{n} frames, expected {want}')
e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-vf','scale=270:-1,blackdetect=d=0.2:pix_th=0.05,freezedetect=n=0.0005:d=0.8','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
bad+=[f'black picture at {x} s' for x in re.findall(r'black_start:([\d.]+)',e)]+[f'frozen picture at {x} s' for x in re.findall(r'freeze_start: ([\d.]+)',e)]
v=re.search(r'mean_volume: (-?[\d.]+)',e);mean=float(v[1]) if v else -99
if mean<-30: bad.append(f'sound is very quiet ({mean} dB)')
print(f'{w}x{h}, {n} frames, {dur:.1f} s, {int(p[4])/1e6:.1f} MB, mean volume {mean} dB');print('PROBLEMS: '+'; '.join(bad) if bad else 'No missing, black or frozen frames.')
