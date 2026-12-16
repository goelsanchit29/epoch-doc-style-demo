# Sound for a cold open, run from the project folder after render (needs silent.mp4 and cues.json):
#   narration (audio/vo.wav) + music bed (music/*.mp3, optional, ducked) + code-made SFX (whoosh on cuts, soft pop on labels, hit on the title)
# -> <project>.mp4 at -14 LUFS. No third-party sound files needed.
import glob, json, os, subprocess, numpy as np, soundfile as sf
SR = 48000
def load(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
C = json.load(open('cues.json'))
END = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'silent.mp4'], capture_output=True, text=True).stdout)
N = int(END * SR); t = np.arange(N) / SR
voice = np.zeros((N, 2), np.float32); v = load('audio/vo.wav')[:N]; voice[:len(v)] = v
R = np.random.default_rng(7)
def whoosh(d=.45):
    n = int(d * SR); x = R.standard_normal(n).astype(np.float32); k = np.linspace(0, 1, n)
    y = np.convolve(x, np.ones(24) / 24, 'same') * np.sin(np.pi * k) ** 2; return np.stack([y, y], 1) * .5
def pop(f=880, d=.09):
    k = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * f * k * (1 - k * 3)) * np.exp(-k * 45); return np.stack([y, y], 1).astype(np.float32) * .5
def hit(d=1.2):
    k = np.arange(int(d * SR)) / SR; y = (np.sin(2 * np.pi * 55 * k) + .5 * np.sin(2 * np.pi * 110 * k)) * np.exp(-k * 4); return np.stack([y, y], 1).astype(np.float32) * .7
fx = np.zeros((N, 2), np.float32)
def place(c, at, g):
    i = max(0, int(at * SR)); j = min(N, i + len(c)); fx[i:j] += c[:j - i] * g
for i, s in enumerate(C['shots'][1:]): place(whoosh(), s[1] - .22, .10)
last = -9
for c in C["cues"]:
    at = c[1]
    if at - last > .35: place(pop(), at, .07); last = at
place(hit(), C['shots'][-1][1], .22)
music = np.zeros((N, 2), np.float32)
beds = sorted(glob.glob('music/*.mp3') + glob.glob('music/*.wav'))
if beds:
    b = load(beds[0]); b /= max(1e-6, np.sqrt((b ** 2).mean()))
    while len(b) < N: b = np.concatenate([b, b])
    env = np.abs(voice[:, 0]); env = np.convolve(env, np.ones(SR // 5) / (SR // 5), 'same'); duck = np.where(env > .01, .028, .06)
    music = b[:N] * (duck * np.clip(t / 1.5, 0, 1) * np.clip((END - t) / 1.5, 0, 1))[:, None]
mix = voice + music + fx; mix /= max(1, np.abs(mix).max() / .95); sf.write('mix.wav', mix, SR)
name = os.path.basename(os.getcwd())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'silent.mp4', '-i', 'mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{name}.mp4'], check=True)
print('wrote', f'{name}.mp4')
