# Free narration with Kokoro (Adam), run from a project folder: reads script.txt (one sentence per line) -> audio/vo.wav
#   tts.py [voice] [speed]     defaults: am_adam 0.92
import os, sys, shutil, tempfile, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro, EspeakConfig
import espeakng_loader
KIT = os.environ['KIT']
data = espeakng_loader.get_data_path()
if len(data) > 100:  # espeak-ng fails on long paths
    short = os.path.join(tempfile.gettempdir(), 'kokoro-espeak-ng-data')
    if not os.path.exists(os.path.join(short, 'phontab')): shutil.rmtree(short, ignore_errors=True); shutil.copytree(data, short)
    data = short
k = Kokoro(os.path.join(KIT, 'models/kokoro-v1.0.onnx'), os.path.join(KIT, 'models/voices-v1.0.bin'),
           espeak_config=EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=data))
voice = sys.argv[1] if len(sys.argv) > 1 else 'am_adam'; speed = float(sys.argv[2]) if len(sys.argv) > 2 else 0.92
lines = [l.strip() for l in open('script.txt') if l.strip()]
out = []
for i, line in enumerate(lines):
    s, sr = k.create(line, voice=voice, speed=speed, lang='en-us')
    idx = np.where(np.abs(s) > .01)[0]; s = s[max(0, idx[0] - 400): idx[-1] + 1200]
    out += [s, np.zeros(int((.55 if line.endswith(('?', '!', '…', '...')) else .32) * sr), s.dtype)]
os.makedirs('audio', exist_ok=True); sf.write('audio/vo.wav', np.concatenate(out), sr)
print(f'{voice} {sum(len(x) for x in out)/sr:.1f}s')
