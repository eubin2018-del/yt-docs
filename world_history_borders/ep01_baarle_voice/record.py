"""1편 음성 녹음 (노트북용). 녹음 도구는 Documents/ep03_tts/gem_tts.py 를 그대로 쓴다.
  python record.py lines.json 저장폴더 preview        미리보기만
  python record.py lines.json 저장폴더 full           본편 (이미 있는 파일은 건너뜀)
"""
import json, os, sys, time
sys.path.insert(0, os.path.join(os.path.expanduser("~"), "Documents", "ep03_tts"))
import gem_tts as g

src, out, what = sys.argv[1:4]
data = json.load(open(src, encoding="utf-8"))
os.makedirs(out, exist_ok=True)
todo = [c for c in data["chunks"] if c["id"].startswith(what)]
for n, c in enumerate(todo):
    path = os.path.join(out, c["id"] + ".wav")
    if os.path.exists(path):
        print("skip", c["id"], flush=True)
        continue
    ok = g.tts("\n".join(c["lines"]), data["voice"], path, data["style"], 1)
    print("ok" if ok else "fail", c["id"], flush=True)
    if not ok:
        break
    if n < len(todo) - 1:
        time.sleep(21)
