"""녹음 파일을 받아써서 대본과 비교한다 (노트북용). python check.py lines.json 녹음폴더"""
import base64, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request
sys.path.insert(0, os.path.join(os.path.expanduser("~"), "Documents", "ep03_tts"))
import gem_tts as g

MODEL = sys.argv[3] if len(sys.argv) > 3 else "gemini-flash-latest"
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
PROMPT = ("들리는 그대로 한국어로 받아쓰세요. 숫자도 들리는 발음대로 한글로 쓰세요. "
          "문장마다 한 줄씩, 줄 앞에 시작 시각을 [초.소수] 형식으로 붙이세요.")
data = json.load(open(sys.argv[1], encoding="utf-8"))
for c in data["chunks"]:
    wav = os.path.join(sys.argv[2], c["id"] + ".wav")
    out = os.path.join(sys.argv[2], c["id"] + ".txt")
    if not os.path.exists(wav) or os.path.exists(out):
        continue
    mp3 = os.path.join(tempfile.gettempdir(), c["id"] + ".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-ac", "1", "-b:a", "64k", mp3], check=True)
    audio = base64.b64encode(open(mp3, "rb").read()).decode()
    body = {"contents": [{"parts": [{"text": PROMPT}, {"inline_data": {"mime_type": "audio/mp3", "data": audio}}]}],
            "generationConfig": {"temperature": 0}}
    req = urllib.request.Request(URL, json.dumps(body).encode(), {"x-goog-api-key": g.key(), "Content-Type": "application/json"})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=200))
    except urllib.error.HTTPError as e:
        print(c["id"], "HTTP", e.code, e.read().decode("utf-8", "replace")[:300], flush=True)
        break
    text = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"])
    open(out, "w", encoding="utf-8").write(text)
    print("ok", c["id"], flush=True)
    time.sleep(8)
