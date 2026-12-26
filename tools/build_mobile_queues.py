"""Build seekable mobile queues from the catalog, keeping exact decoded sample offsets."""
import hashlib
import json
import pathlib
import shutil
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "audio" / "queues"
RATE = 44100
BYTES_PER_FRAME = 4  # Stereo, signed 16-bit PCM
catalog = subprocess.check_output(["node", "-e", """
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('app.js','utf8');
const match=src.match(/const tracks=(\\[[\\s\\S]*?\\n \\]);/);
console.log(JSON.stringify(vm.runInNewContext(match[1])));
"""], cwd=ROOT, encoding="utf-8")
tracks = json.loads(catalog)
OUTPUT.mkdir(exist_ok=True)
queues = {}
with tempfile.TemporaryDirectory(dir=OUTPUT) as tmp:
    work = pathlib.Path(tmp)
    for group in ("main", "experiments"):
        frames = 0
        chapters = []
        filename = f"{group}.m4a"
        with (work / "queue.pcm").open("wb") as pcm:
            for track in tracks:
                # A standalone MP3 does not alter the continuous mobile queue.
                if track.get("standalone") or track.get("group", "main") != group:
                    continue
                chapters.append({"id": track["id"], "start": frames / RATE})
                subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / track["file"]),
                                "-map", "0:a:0", "-ac", "2", "-ar", str(RATE),
                                "-f", "s16le", "pipe:1"], stdout=pcm, check=True)
                frames = pcm.tell() // BYTES_PER_FRAME
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE),
                        "-ac", "2", "-i", str(work / "queue.pcm"), "-c:a", "aac", "-b:a",
                        "100k" if group == "main" else "112k", "-movflags", "+faststart", str(work / filename)], check=True)

        digest = hashlib.sha256((work / filename).read_bytes()).hexdigest()[:12]
        queues[group] = {"file": f"audio/queues/{filename}?v={digest}", "duration": frames / RATE, "chapters": chapters}
    for group in queues:
        shutil.move(str(work / (group + ".m4a")), str(OUTPUT / (group + ".m4a")))
(ROOT / "mobile-queues.js").write_text("window.mobileQueues = " + json.dumps(queues, indent=2) + ";\n", encoding="utf-8")
