#!/usr/bin/env python3
"""Data-driven video template. One template + a variants table -> many deliverables.
Usage: python3 render.py   (needs ffmpeg). Outputs to ../videos/
"""
import subprocess, tempfile, os, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / "videos"
FONT_BLACK = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FONT_BOLD = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
DUR, FPS = 7, 30

# ---- the "database": every row becomes a finished video --------------------
STORES = [
    dict(id="silverlake", store="SILVER LAKE", offer="2 FOR $5", c0="0xFF6B35", c1="0xF7C548"),
    dict(id="pasadena",   store="PASADENA",    offer="BUY 1 GET 1", c0="0xE63946", c1="0xFF9F1C"),
    dict(id="santamonica",store="SANTA MONICA",offer="$1 OFF",     c0="0x2EC4B6", c1="0x9BE564"),
    dict(id="longbeach",  store="LONG BEACH",  offer="FREE TASTING",c0="0x7B2CBF", c1="0xFF6EC7"),
]
FORMATS = {"9x16": (720, 1280), "1x1": (900, 900), "16x9": (1280, 720)}
JOBS = [(s, "9x16") for s in STORES] + [(STORES[0], "1x1"), (STORES[0], "16x9")]

def render(s, fmt):
    W, H = FORMATS[fmt]
    u = min(W, H) / 720          # scale unit so type stays proportional in every format
    tmp = pathlib.Path(tempfile.mkdtemp())
    def txt(name, t):
        p = tmp / f"{name}.txt"; p.write_text(t); return p
    ease = lambda t0: f"pow(1-min(1\\,max(0\\,(t-{t0})/0.55))\\,3)"
    def line(name, text, font, size, t0, t1, ycenter, color="white"):
        p = txt(name, text); fs = int(size * u)
        return (f"drawtext=fontfile={font}:textfile={p}:fontsize={fs}:fontcolor={color}:"
                f"x=(w-text_w)/2:y='{ycenter}*h-text_h/2+{70*u:.0f}*{ease(t0)}':"
                f"alpha='min(1\\,(t-{t0})/0.35)*min(1\\,({t1}-t)/0.3)':"
                f"enable='between(t\\,{t0}\\,{t1})':shadowcolor=black@0.25:shadowx=3:shadowy=3")
    vf = [
        # animated gradient background
        f"gradients=s={W}x{H}:c0={s['c0']}:c1={s['c1']}:x0=0:y0=0:x1={W}:y1={H}:speed=0.015:duration={DUR}:rate={FPS}[bg]",
    ]
    chain = ",".join([
        # colour wipe bars sliding across at scene changes
        f"drawbox=x='-w+w*min(1\\,max(0\\,(t-2.0)/0.35))':y=0:w=iw:h=ih:color=0x111111@0.92:t=fill:enable='between(t\\,2.0\\,2.45)'",
        f"drawbox=x='-w+w*min(1\\,max(0\\,(t-4.6)/0.35))':y=0:w=iw:h=ih:color=0x111111@0.92:t=fill:enable='between(t\\,4.6\\,5.05)'",
        # scene 1: hook
        line("a1", "SUMMER", FONT_BLACK, 128, 0.2, 2.0, 0.40),
        line("a2", "SIPS.", FONT_BLACK, 128, 0.45, 2.0, 0.55),
        # scene 2: product
        line("b1", "SUNDAY CITRUS", FONT_BLACK, 78, 2.3, 4.6, 0.43),
        line("b2", "sparkling water", FONT_BOLD, 52, 2.55, 4.6, 0.53),
        # scene 3: store-level localization (the variable part of the template)
        line("c0", "NOW AT", FONT_BOLD, 46, 5.0, DUR, 0.30),
        line("c1", s["store"], FONT_BLACK, 110 if len(s["store"]) < 10 else 84, 5.15, DUR, 0.42),
        line("c2", s["offer"], FONT_BLACK, 96 if len(s["offer"]) < 10 else 72, 5.3, DUR, 0.58, "0x111111"),
        line("c3", "THIS WEEKEND ONLY", FONT_BOLD, 34, 5.45, DUR, 0.70),
        "vignette=PI/5",
        f"fade=t=in:st=0:d=0.3,fade=t=out:st={DUR-0.4}:d=0.4",
        "format=yuv420p",
    ])
    fc = f"{vf[0]};[bg]{chain}[v]"
    out = OUT / f"sunday-citrus_{s['id']}_{fmt}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-filter_complex", fc, "-map", "[v]",
                    "-t", str(DUR), "-r", str(FPS), "-c:v", "libx264", "-crf", "24", "-preset", "medium",
                    "-movflags", "+faststart", str(out)], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "6.2", "-i", str(out), "-frames:v", "1",
                    "-q:v", "4", str(out.with_suffix(".jpg"))], check=True)
    print("ok", out.name)

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for s, f in JOBS: render(s, f)
