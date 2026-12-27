import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
voice, speed, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
lines = [l.strip() for l in open('script_lines.txt') if l.strip()]
SR = 24000; chunks = []; words = []; t = 0.0
def pause(sec): return np.zeros(int(SR * sec), dtype=np.float32)
for i, line in enumerate(lines):
    y, sr = k.create(line, voice=voice, speed=speed, lang='en-gb'); assert sr == SR
    # trim leading/trailing near-silence of each sentence
    nz = np.where(np.abs(y) > 0.004)[0]; y = y[nz[0]:nz[-1] + 1] if len(nz) else y
    dur = len(y) / SR; ws = line.split(); wt = [len(w.strip('.,!?"')) + 1.5 for w in ws]; tot = sum(wt); x = t
    for w, q in zip(ws, wt): words.append({"w": w, "a": round(x, 3), "b": round(x + dur * q / tot, 3)}); x += dur * q / tot
    chunks.append(y); t += dur
    gap = 1.0 if 'Would you look at her' in line else 0.45 if line.endswith('?') or 'contract' in line else (0.32 if line.endswith('.') else 0.2)
    if i < len(lines) - 1: chunks.append(pause(gap)); t += gap
y = np.concatenate(chunks)
sf.write(out, y, SR); json.dump(words, open(out.replace('.wav', '_words.json'), 'w'))
print(voice, speed, 'duration', round(len(y) / SR, 2), 's', len(words), 'words', round(len(words) / (len(y) / SR), 2), 'wps')
