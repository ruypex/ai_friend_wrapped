"""AI Friend Wrapped: tempo, siatka bitów i „raz” dla utworów AFW2; wycina najmocniejszy fragment o długości pełnych fraz (8 taktów),
zaczynający się na „raz”. Użycie: python3 -I beats2.py WEJ_DIR WYJ_DIR [NNx ...]
Wejście: WEJ_DIR/NNx.mp3 (pełne utwory z Suno). Wyjście: WYJ_DIR/NNx.mp3 i scalony WYJ_DIR/beats.json."""
import subprocess, json, os, glob, sys
import numpy as np

SR = 22050; NFFT = 2048; HOP = 256; FPS = SR / HOP
SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
os.makedirs(OUT, exist_ok=True)

def pcm(path):
    cmd = ['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)

def mel_fb(n=40, fmin=30, fmax=8000):
    m = lambda f: 2595 * np.log10(1 + f / 700); im = lambda x: 700 * (10 ** (x / 2595) - 1)
    pts = im(np.linspace(m(fmin), m(fmax), n + 2)); bins = np.floor((NFFT + 1) * pts / SR).astype(int)
    fb = np.zeros((n, NFFT // 2 + 1))
    for i in range(n):
        a, b, c = bins[i], bins[i + 1], bins[i + 2]
        if b > a: fb[i, a:b] = (np.arange(a, b) - a) / (b - a)
        if c > b: fb[i, b:c] = (c - np.arange(b, c)) / (c - b)
    return fb, pts[1:-1]
FB, CF = mel_fb()
LOW = CF < 220

def onset(x):
    n = 1 + (len(x) - NFFT) // HOP; win = np.hanning(NFFT).astype(np.float32); Ms = []
    for c in range(0, n, 1500):
        fr = np.arange(c, min(n, c + 1500))
        idx = np.arange(NFFT)[None, :] + HOP * fr[:, None]
        S = np.abs(np.fft.rfft(x[idx] * win, axis=1))
        Ms.append(np.log1p(10 * (S @ FB.T)))
    M = np.concatenate(Ms)
    d = np.maximum(0, np.diff(M, axis=0))
    def norm(e):
        k = int(FPS * .4); loc = np.convolve(e, np.ones(k) / k, mode='same')
        e = np.maximum(0, e - loc); return e / (e.std() + 1e-9)
    return norm(d.sum(1)), norm(d[:, LOW].sum(1)), M

def comb(env, P, step=.25):
    k = np.arange(0, (len(env) - 1) / P - 1)
    best = (-1, 0)
    for ph in np.arange(0, P, step):
        pos = ph + k * P; i = pos.astype(int); f = pos - i
        v = (env[i] * (1 - f) + env[i + 1] * f).mean()
        if v > best[0]: best = (v, ph)
    return best

def tempo(env):
    ac = np.correlate(env, env, mode='full')[len(env) - 1:]
    best = None
    for b in np.arange(70, 181, .5):
        lag = 60 * FPS / b; i = int(lag); f = lag - i
        v = (ac[i] * (1 - f) + ac[i + 1] * f) * np.exp(-.5 * (np.log2(b / 120) / .9) ** 2)
        if best is None or v > best[0]: best = (v, b)
    b0 = best[1]; top = None
    for b in np.arange(b0 - 1.5, b0 + 1.5, .02):
        v, ph = comb(env, 60 * FPS / b, .5)
        if top is None or v > top[0]: top = (v, b)
    return top[1]

def grid(env, low, bpm):
    P = 60 * FPS / bpm
    v, ph = comb(env, P)
    k = np.arange(0, (len(env) - 1 - ph) / P)
    bt = (ph + k * P) / FPS
    idx = np.clip((bt * FPS).round().astype(int), 0, len(low) - 1)
    s = [low[idx[j::4]].mean() for j in range(4)]
    d = int(np.argmax(s))
    mid = np.clip(((bt + 30 / bpm) * FPS).round().astype(int), 0, len(env) - 1)
    return bt, d, env[idx].mean() / (env[mid].mean() + 1e-9)

bj = os.path.join(OUT, 'beats.json')
res = json.load(open(bj)) if os.path.exists(bj) else {}
for f in sorted(glob.glob(os.path.join(SRC, '*.mp3')) + glob.glob(os.path.join(SRC, '*.wav'))):
    n = os.path.basename(f)[:-4]
    if len(n) != 3 or (ONLY and n not in ONLY): continue
    x = pcm(f); dur = len(x) / SR
    env, low, M = onset(x)
    bpm = tempo(env)
    bt, d, con = grid(env, low, bpm)
    bar = 240 / bpm
    nb = max(8, 8 * int(round(48 / (8 * bar))))
    ln = nb * bar
    downs = bt[d::4]
    # energia ramek (głośność w melach) + gęstość uderzeń: wybieramy najmocniejsze okno, które zaczyna się na „raz”
    en = M.mean(1)[1:]; en = (en - en.mean()) / (en.std() + 1e-9)
    sc = en + .35 * env
    cs = np.concatenate([[0], np.cumsum(sc)])
    best = None
    for st in downs:
        if st < 2.0 or st + ln > dur - .4: continue
        a, b = int(st * FPS), int((st + ln) * FPS)
        if b >= len(cs): continue
        v = (cs[b] - cs[a]) / (b - a)
        if best is None or v > best[0] + .02: best = (v, float(st))
    if best is None:
        nb = max(8, int((dur - 1) / bar) // 8 * 8 or 8); ln = nb * bar; st = float(downs[0])
    else:
        st = best[1]
    o = os.path.join(OUT, n + '.mp3')
    af = f"asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.015,afade=t=out:st={ln - 0.9:.3f}:d=0.9,loudnorm=I=-15:TP=-1.2:LRA=11"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{st:.4f}', '-i', f, '-t', f'{ln:.4f}', '-af', af, '-ar', '44100', '-ac', '2', '-b:a', '112k', o], check=True)
    y = pcm(o); e2, l2, _ = onset(y)
    P = 60 * FPS / bpm; v, ph = comb(e2, P)
    t0 = (ph / FPS) % (60 / bpm)
    bt2, d2, con2 = grid(e2, l2, bpm)
    res[n] = {'bpm': round(float(bpm), 2), 't0': round(float(t0), 3), 'down': int(d2), 'len': round(float(ln), 3), 'bars': nb,
              'srcStart': round(st, 3), 'srcDur': round(dur, 1), 'contrast': round(float(con), 2), 'contrastCut': round(float(con2), 2)}
    print(n, res[n], flush=True)
    json.dump(res, open(bj, 'w'), indent=1, sort_keys=True)
