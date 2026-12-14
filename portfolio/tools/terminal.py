#!/usr/bin/env python3
"""Print the portfolio in the terminal, straight from site.json.
Usage: python3 tools/terminal.py [section]
Sections: work experience education skills terminal about contact  (no argument = everything)
"""
import json, pathlib, re, shutil, sys, textwrap

d = json.loads((pathlib.Path(__file__).resolve().parent.parent / "site.json").read_text(encoding="utf-8"))
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")  # Windows consoles default to a legacy encoding
W = min(shutil.get_terminal_size((90, 20)).columns, 96)
tty = sys.stdout.isatty()
c = lambda code, t: f"\033[{code}m{t}\033[0m" if tty else t
ORANGE, DIM, BOLD, YEL = "38;5;208", "2", "1", "33"
ph = lambda t: re.sub(r"\[[A-Z0-9][^\]]*\]", lambda m: c(YEL, m.group(0)), t)
wrap = lambda t, i="  ": "\n".join(textwrap.wrap(t, W, initial_indent=i, subsequent_indent=i)) or i
def head(t): print("\n" + c(ORANGE + ";" + BOLD, t.upper()) + "\n" + c(DIM, "─" * min(W, len(t) + 6)))

def work():
    head("Selected work")
    for p in d["projects"]:
        print(c(BOLD, f"\n  {p['title']}") + c(DIM, f"  ({p['tag']})"))
        print(wrap(p["summary"], "    "))
        for x in p["case"]["did"]: print(ph(wrap("• " + x, "    ")))
def experience():
    head("Experience")
    for e in d["experience"]:
        print(ph(c(BOLD, f"\n  {e['title']}") + f" — {e['org']}"))
        sub = " · ".join(x for x in (e['dates'], e['place']) if x)
        if sub: print(ph(c(DIM, "  " + sub)))
        for b in e["bullets"]: print(ph(wrap("• " + b, "    ")))
def education():
    head("Education")
    for e in d.get("education", []): print(f"  {c(BOLD, e['school'])} — {e['detail']} ({e['place']})")
def skills():
    head("Skills")
    for s in d["skills"]: print(c(BOLD, f"\n  {s['t']}")); print(wrap(s["d"], "    "))
    head("Tools I've used")
    for g in d["tools"]: print(f"  {c(ORANGE, g['group'])}: " + ", ".join(i.split(":")[0] for i in g["items"]))
def terminal():
    t = d["terminal"]; head("Building with the terminal")
    print(wrap(t["intro"])); print()
    for i, s in enumerate(t["steps"], 1): print(f"  {c(ORANGE, str(i))}. {c(BOLD, s['t'])} — {s['d']}")
    print("\n" + c(DIM, textwrap.indent(t["code"], "    ")))
    print("\n" + wrap(t["note"]))
def about():
    head("About")
    for p in d["about"]: print(wrap(p)); print()
def contact():
    head("Contact")
    print(ph(f"  {d['email']}")); print(ph(f"  {d['location']}"))
    for s in d["socials"]: print(ph(f"  {s['label']}: {s['url'] or s['ph']}"))

if __name__ == "__main__":
    print(c(ORANGE + ";" + BOLD, "\n  " + d["name"])); print(c(DIM, "  " + d["role"])); print(wrap(d["hero"]["lede"]))
    secs = dict(work=work, experience=experience, education=education, skills=skills, terminal=terminal, about=about, contact=contact)
    pick = sys.argv[1:] or list(secs)
    for k in pick:
        (secs.get(k) or (lambda: print(f"unknown section: {k}")))()
    print()
