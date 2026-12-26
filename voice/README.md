# Pinhead Short narration (free, local, no credits)
- Voice: Kokoro (open model, `bm_lewis`, a stock British male voice, not a clone of anyone). Speed 1.3. 64.4 s, 235 words, 3.65 words per second (kit median).
- Loudness: -18 LUFS integrated, peak limited to 0.89.
- `words_en.json`: word times are APPROXIMATE. Each sentence's real length is exact, but the words inside it are spaced by letter count.
  For true timings, run on your PC: `python audio/voice_prep.py pinhead-short-voice-en.mp3 --out voice_en.wav --lang en --text script_en.txt` (needs `pip install faster-whisper`).
- Regenerate: `pip install kokoro-onnx soundfile numpy`, download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx GitHub release "model-files-v1.0", then `python make_voice.py bm_lewis 1.3 take.wav`.
- Not yet listened to by Claude (no ears). The user must approve how it sounds.
