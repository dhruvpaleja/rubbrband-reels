import json, subprocess, sys, os
FF = open('../ffpath.txt').read().strip()
W = json.load(open('words.json', encoding='utf8'))
BS = chr(92)
NL = BS + 'N'
FIX = {'Kamur': 'Commure', 'Kamur,': 'Commure,', 'Kamur.': 'Commure.', 'The': 'The'}

# id, source, client, film, segments, hook lines, crop dx (px in source, from centre)
REELS = [
    ("mutiny", "mutiny", "MUTINY", "Launch", [(0.0, 25.6)], ["Tiny raccoons.", "Closed deals."], 0),
    ("boosts", "boosts", "NOVIG", "Boosts", [(0.0, 21.0)], ["A boost, taken", "a little too literally."], 0),
    ("commure", "commure", "COMMURE", "Voice Agents", [(4.3, 26.2)], ["Behind every call,", "there's a need."], 0),
    ("protected", "protected", "NOVIG", "Protected Markets", [(0.0, 13.5), (64.6, 75.3)], ["Protect", "your legs."], 0),
    ("paraform", "paraform", "PARAFORM", "Hiring Intelligence", [(14.0, 36.9)], ["Great people hide", "in plain sight."], 0),
    ("marble", "marble", "MARBLE", "Launch", [(1.4, 12.9)], ["Five cents", "on the dollar."], 0),
]
END = 1.6


def ts(x):
    x = max(0, x); h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def tag(*parts):
    return "{" + "".join(BS + p for p in parts) + "}"


HDR = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Label,Inter Tight Medium,28,&H00848B8D,&H00848B8D,&H00000000,&H00000000,0,0,0,0,100,100,5,0,1,0,0,8,60,60,0,1
Style: Hook,Inter Tight,84,&H00EEF2F3,&H00EEF2F3,&H00000000,&H00000000,-1,0,0,0,100,100,-3,0,1,0,0,8,60,60,0,1
Style: Cap,Inter Tight,58,&H00FFFFFF,&H70FFFFFF,&H00070909,&H00000000,-1,0,0,0,100,100,-1,0,1,0,0,2,80,80,200,1
Style: Credit,Inter Tight Medium,26,&H00848B8D,&H00848B8D,&H00000000,&H00000000,0,0,0,0,100,100,3,0,1,0,0,2,60,60,84,1
Style: End,Inter Tight,132,&H00EEF2F3,&H00EEF2F3,&H00000000,&H00000000,-1,0,0,0,100,100,-7,0,1,0,0,5,60,60,0,1
Style: EndS,Inter Tight Medium,34,&H00848B8D,&H00848B8D,&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,0,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

which = sys.argv[1:] or [r[0] for r in REELS]
os.makedirs('out', exist_ok=True); os.makedirs('tmp', exist_ok=True)
meta = {}
for rid, src, client, film, segs, hook, dx in REELS:
    # words remapped onto the cut timeline
    words, off = [], 0.0
    for a, b in segs:
        for s, e, t in W[src]['words']:
            if s >= a - 0.05 and e <= b + 0.2 and src != 'protected':
                words.append([s - a + off, e - a + off, FIX.get(t, t)])
        off += b - a
    D = off
    chunks, chunk = [], []
    for w in words:
        chunk.append(w)
        if len(chunk) >= 3 or w[2][-1] in '.?!,' :
            chunks.append(chunk); chunk = []
    if chunk: chunks.append(chunk)
    meta[rid] = {"client": client, "film": film, "len": round(D + END, 1), "hook": " ".join(hook),
                 "segs": segs, "lines": [[round(c[0][0], 2), " ".join(x[2] for x in c)] for c in chunks]}
    if rid not in which: continue
    ev = [f"Dialogue: 0,{ts(0)},{ts(D)},Label,,0,0,0,,{tag('fad(400,0)', 'pos(540,150)')}RUBBRBAND  ×  {client}"]
    for k, line in enumerate(hook):
        y = 206 + k * 92; d0 = int(150 + k * 160)
        ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},Hook,,0,0,0,,{tag(f'move(540,{y + 26},540,{y},{d0},{d0 + 650})', 'blur7', 'alpha&HFF&', f't({d0},{d0 + 520},' + BS + 'blur0' + BS + 'alpha&H00&)')}{line}")
    for k, c in enumerate(chunks):
        cs = c[0][0]; ce = min(D, (chunks[k + 1][0][0]) if k + 1 < len(chunks) else c[-1][1] + 0.6)
        if k + 1 == len(chunks): ce = max(ce, c[-1][1] + 0.1)
        txt = ""; prev = cs
        for w in c:
            gap = int(round((w[0] - prev) * 100)); dur = int(round((w[1] - w[0]) * 100))
            if gap > 0: txt += tag(f"k{gap}")
            txt += tag(f"kf{max(dur, 6)}") + w[2] + " "
            prev = w[1]
        ev.append(f"Dialogue: 1,{ts(cs)},{ts(ce)},Cap,,0,0,0,,{tag('fad(120,80)')}{txt.strip()}")
    ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},Credit,,0,0,0,,{tag('fad(400,0)')}FILM  ·  {film.upper()}  ·  RUBBRBAND.COM")
    open(f"tmp/{rid}.ass", "w", encoding="utf8").write(HDR + "\n".join(ev) + "\n")
    ende = [f"Dialogue: 0,{ts(0)},{ts(END)},End,,0,0,0,,{tag('fad(200,0)', 'pos(540,900)', 'blur6', 't(0,380,' + BS + 'blur0)')}rubbrband",
            f"Dialogue: 0,{ts(0.25)},{ts(END)},EndS,,0,0,0,,{tag('fad(250,0)', 'pos(540,1035)')}The full film is on rubbrband.com"]
    open(f"tmp/{rid}_end.ass", "w", encoding="utf8").write(HDR + "\n".join(ende) + "\n")

    inputs = []
    fc = []
    for i, (a, b) in enumerate(segs):
        inputs += ["-ss", f"{a:.2f}", "-t", f"{b - a:.2f}", "-i", f"src/{src}.mp4"]
        fc.append(f"[{i}:v]scale=1920:1080,setsar=1,fps=30[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
    n = len(segs)
    fc.append("".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[cv][ca]")
    Z = 0.06
    fc.append(f"[cv]crop=972:1080:(iw-972)/2+{dx}:0,scale=w='trunc(1080*(1+{Z}*t/{D:.2f})/2)*2':h=-2:eval=frame,crop=1080:1200,setsar=1[f]")
    fc.append(f"color=c=0x090907:s=1080x1920:r=30:d={D:.2f}[bg];[bg][f]overlay=0:420:shortest=1[b1]")
    fc.append(f"color=c=0xEEF2F3:s=1080x6:r=30:d={D:.2f}[bar];[b1][bar]overlay=x='-w+w*t/{D:.2f}':y=1914:shortest=1,ass=tmp/{rid}.ass:fontsdir=fonts,format=yuv420p[m]")
    fc.append(f"color=c=0x090907:s=1080x1920:r=30:d={END}[e0];[e0]ass=tmp/{rid}_end.ass:fontsdir=fonts,format=yuv420p[e]")
    fc.append(f"[ca]afade=t=in:d=0.12,afade=t=out:st={D - 0.35:.2f}:d=0.35,loudnorm=I=-14:TP=-1.5,aresample=44100,aformat=channel_layouts=stereo[a]")
    fc.append(f"anullsrc=r=44100:cl=stereo,atrim=0:{END}[ea]")
    fc.append("[m][a][e][ea]concat=n=2:v=1:a=1[ov][oa]")
    cmd = [FF, "-y", "-loglevel", "error"] + inputs + ["-filter_complex", ";".join(fc), "-map", "[ov]", "-map", "[oa]", "-r", "30",
           "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", f"out/rb-{rid}.mp4"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(rid, round(D, 2), len(words), "ok" if r.returncode == 0 else r.stderr[-1500:])
    if r.returncode == 0:
        subprocess.run([FF, "-y", "-loglevel", "error", "-ss", "2.2", "-i", f"out/rb-{rid}.mp4", "-frames:v", "1", "-q:v", "3", f"out/rb-{rid}.jpg"])
json.dump(meta, open("meta.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
