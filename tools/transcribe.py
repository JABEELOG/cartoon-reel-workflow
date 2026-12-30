"""Listens to a video or mp3 and prints the words, to check the script is all there.
  pip install sherpa-onnx        (once; the speech model, about 600 MB, downloads on first use)
  python3 tools/transcribe.py out/my-story/my-story.mp4"""
import subprocess,sys,tarfile,urllib.request,numpy as np
from common import cache,pcm
if len(sys.argv)<2: sys.exit(__doc__)
import sherpa_onnx
d=cache('speech-model');m=d/'sherpa-onnx-whisper-small'
if not (m/'small-tokens.txt').exists():
    print('Downloading the speech model...')
    with urllib.request.urlopen('https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2') as r,tarfile.open(fileobj=r,mode='r|bz2') as t:
        for i in t:
            if i.name.endswith(('int8.onnx','tokens.txt')): t.extract(i,d,filter='data')
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(m/'small-encoder.int8.onnx'),decoder=str(m/'small-decoder.int8.onnx'),tokens=str(m/'small-tokens.txt'),language='tl',num_threads=4)
for f in sys.argv[1:]:
    x=pcm(f,16000).astype(np.float32)
    for i in range(0,len(x),16000*25): s=r.create_stream();s.accept_waveform(16000,x[i:i+16000*27]);r.decode_stream(s);print(f'{i//16000:4d}s ',s.result.text,flush=True)
