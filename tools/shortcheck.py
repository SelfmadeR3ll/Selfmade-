#!/usr/bin/env python3
"""Finance Bros Shorts preflight. Usage: python3 shortcheck.py script.txt
Script format: beats start with [m:ss] ON SCREEN: ...  ; spoken lines are NAME: words
Header lines (optional): TITLE: ...  COVER: ...  POST: ...
"""
import re, sys
t = open(sys.argv[1]).read()
beats = [(int(m), int(s), body) for m, s, body in re.findall(r'^\[(\d+):(\d{2})\]\s*(.*)$', t, re.M)]
spoken = [l.split(':', 1)[1].strip() for l in t.splitlines()
          if re.match(r'^(FLASH|STACKS)( \([^)]*\))?:', l)]
words = sum(len(s.split()) for s in spoken)
hdr = lambda k: (re.search(rf'^{k}:\s*(.+)$', t, re.M) or [None, ''])[1].strip()
res = []
def chk(name, ok, why): res.append((name, ok, why))
times = [m*60+s for m, s, _ in beats]
gaps = [b - a for a, b in zip(times, times[1:])]
first_beat = beats[0][2] if beats else ''
chk('1 TOPIC: two outcomes', bool(re.search(r'\bvs\b|→', t)), 'needs "X vs Y" or "A → B" outcome on screen')
chk('2 SCRIPT: 35-55 words (15-22s)', 35 <= words <= 55, f'{words} spoken words (~{words*60//150}s)')
fw = set(re.findall(r"[a-z']+", spoken[0].lower())) if spoken else set()
lw = set(re.findall(r"[a-z']+", spoken[-1].lower())) if spoken else set()
common = (fw & lw) - {'the','a','you','i','and','of','to','in','it','or','bro'}
chk('2 SCRIPT: loop (last line echoes first)', bool(common), f'shared words: {sorted(common) or "none"}')
chk('3 PACKAGING: title <=40 chars + cover <=3 words', 0 < len(hdr('TITLE')) <= 40 and 0 < len(hdr('COVER').split()) <= 3,
    f'title {len(hdr("TITLE"))} chars, cover {len(hdr("COVER").split())} words')
chk('4 CONSISTENCY: post slot set', bool(hdr('POST')), hdr('POST') or 'add POST: day/time')
chk('5 FRAME 1: big number + motion + sound at 0:00',
    bool(beats) and times[0] == 0 and re.search(r'\$[\d,]+', first_beat) and re.search(r'TOP THIRD|HUGE|FILLS', first_beat, re.I)
    and re.search(r'slam|fly|flying|mid-|explod|crash|pop', first_beat, re.I) and re.search(r'sound', first_beat, re.I),
    'beat 0:00 needs $number + "top third/huge" + motion verb + sound')
chk('5 FIRST LINE has money', bool(spoken) and bool(re.search(r'\$|\d|hundred|thousand|million|billion|dollar| k\b', spoken[0], re.I)), spoken[0][:60] if spoken else 'no lines')
chk('6 NO DEAD AIR: no beat > 3s', bool(gaps) and max(gaps) <= 3, f'longest beat gap {max(gaps) if gaps else "?"}s (rule: new beat every 3s or less)')
tw = [m*60+sec for m, sec, body in beats if re.search(r'TWIST', body)]
chk('7 TWIST by 0:05 (tag the beat TWIST)', bool(tw) and tw[0] <= 5, f'twist at 0:{tw[0]:02d}' if tw else 'no beat tagged TWIST')
ec = [m*60+sec for m, sec, body in beats if re.search(r'END CARD', body)]
chk('8 LENGTH: end card starts by 0:18 (~20s total)', bool(ec) and ec[0] <= 18, f'end card at 0:{ec[0]:02d}' if ec else 'no END CARD beat')
chk('9 FIRST WORD = "You" (talk to them)', bool(spoken) and spoken[0].lower().startswith('you'), spoken[0][:50] if spoken else 'no lines')
w = max(len(n) for n, _, _ in res)
for n, ok, why in res: print(f"{'PASS' if ok else 'FAIL'}  {n.ljust(w)}  {why}")
print('\nREADY TO RENDER' if all(ok for _, ok, _ in res) else '\nNOT READY: fix the FAILs first')
sys.exit(0 if all(ok for _, ok, _ in res) else 1)
