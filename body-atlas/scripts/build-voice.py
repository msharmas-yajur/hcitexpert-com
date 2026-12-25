"""Records the narration with Kokoro-82M (Apache 2.0), an open text to speech model. Runs on this computer.

  pip install kokoro-onnx soundfile        (ffmpeg is needed too)
  Download kokoro-v1.0.onnx and voices-v1.0.bin from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
  node scripts/voice-text.mjs > lines.json
  python scripts/build-voice.py lines.json <folder with the two files>

Only lines whose text changed are recorded again. Writes assets/body-atlas/voice/ and src/voice-marks.json.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

root = Path(__file__).resolve().parent.parent
out, marks_file = root.parent / 'assets/body-atlas/voice', root / 'src/voice-marks.json'
VOICE = {'female': 'af_heart', 'male': 'am_michael'}
lines, models = json.load(open(sys.argv[1])), Path(sys.argv[2])
marks = json.loads(marks_file.read_text()) if marks_file.exists() else {}
tts = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))
out.mkdir(parents=True, exist_ok=True)
wanted = {f"{l['body']}-{l['id']}": l for l in lines}
for name, l in wanted.items():
    mp3 = out / f'{name}.mp3'
    if marks.get(name) == l['mark'] and mp3.exists():
        continue
    audio, rate = tts.create(l['text'], voice=VOICE[l['body']], speed=1.0, lang='en-us')
    audio = np.concatenate([np.zeros(int(rate * .12)), audio, np.zeros(int(rate * .2))])
    wav = mp3.with_suffix('.wav'); sf.write(wav, audio, rate)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', mp3], check=True)
    wav.unlink(); marks[name] = l['mark']
    marks_file.write_text(json.dumps(dict(sorted(marks.items())), indent=0) + '\n')
    print(name, round(len(audio) / rate, 1), flush=True)
for old in set(marks) - set(wanted):
    marks.pop(old); (out / f'{old}.mp3').unlink(missing_ok=True)
marks_file.write_text(json.dumps(dict(sorted(marks.items())), indent=0) + '\n')
