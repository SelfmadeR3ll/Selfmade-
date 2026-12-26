# Cradle to Canon: Pinhead pair v2 (scripted with /yt-script after the glitch and cut fixes)

What changed from v1: the WORDS did not change (the Short voice is approved and the captions are timed to it). What changed is
how the words are staged: one place per beat, longer holds, soft transitions, far fewer cuts.
Lore stays tagged [VERIFY] and invented scenes [INVENTED] exactly as in `pinhead-long-and-short-v1.md`.
No voice profile exists at `~/.claude/youtube/voice.md` (the channel has no videos yet). Tone kept: grim, calm, second person.

## 1. Hooks, scored with hookscore.py (nothing eyeballed)

| Hook (Short) | Score | Formula | Verdict |
|---|---|---|---|
| Nobody tells you the box was never a toy until the walls fold open. | 52 | Contrarian Flip | WEAK |
| You wanted to feel something, so you bought a box that never lets you stop. | 49 | The Warning | WEAK |
| You bought a cube with six faces, and each face is a clause you never read. | 46 | The Impossible Claim | WEAK |
| You are about to sign a contract with six clauses, and you will never read a single one. | 46 | The Impossible Claim | WEAK |
| If you twist all six faces of this cube, here is exactly what happens to you. | 44 | The Reveal | WEAK |
| Why would anyone build a box that costs you your face, and then call it a gift? | 43 | The Question | WEAK |
| **Current Short hook (voiced, approved):** You survived a war, then opened a puzzle box that peeled you apart. | 42 | Unclassified | WEAK |

Honest read: no Short hook reached WORKABLE (55+). The top two are the 52 and the 49.
The scorer's weak spot on all of them is CURIOSITY (24) and SPECIFICITY (about 30). A hook that names one verified fact from the films
would lift both. I did not invent one.
**Decision for you:** keep the current voiced hook (zero rework), or swap line 1 for the 52 (re-voice one sentence, re-align, re-render about 4 s).
Long-form hook stays the v1 winner (58, WORKABLE): "You solved one puzzle box, and it cost you your face, your name and your soul. Nobody ever shows you why you opened it."

## 2. The Short, restaged: 12 shots, 11 transitions (was 59 shots, 58 hard cuts)

Voice, words and captions unchanged (64.5 s). Every shot holds one place and the camera TRAVELS inside it. Between places: a 0.4 s dissolve.
Inside a place: no cut at all, the camera just keeps moving. Frames are at 30 fps from the aligned timeline (about ±5 frames).

| # | Place | Words (rows) | Seconds | In-shot movement so there is never dead air | Transition in |
|---|---|---|---|---|---|
| 1 | Room | 1 | 0.0-3.5 | Giant cube macro with a bass hit on frame 0, slow pull-back, candle flicker | none (frame 0) |
| 2 | Room | 2-3 | 3.5-10.3 | Same shot keeps travelling to the captain, blink, breathing, head turns to the cube | travel (no cut) |
| 3 | Market | 4-5 | 10.3-14.7 | Wide stall, friend A says "It's a toy", friend B laughs, lantern swings | 0.4 s dissolve |
| 4 | Room | 6-7 | 14.7-19.8 | Macro on the hands: six faces turn, click, slide, twist (three sound hits) | 0.4 s dissolve |
| 5 | Room | 8 | 19.8-22.6 | Pull out wide as the walls fold open | travel |
| 6 | Hall | 9-10 | 22.6-30.8 | Chains fly in one by one, captain's face goes from shock to strain | 0.4 s dissolve |
| 7 | Market | 11 | 30.8-34.7 | Flash back: the friends laughing, empty stall now | 0.4 s dissolve |
| 8 | Hall | 12-13 | 34.7-38.5 | Macro on the cube on its pedestal, lines glowing brighter | 0.4 s dissolve |
| 9 | Inside the cube | 14-16 | 38.5-48.4 | Top-down push-in, numbered plates I-VI slide, gears turn, a clause lights on each twist | 0.4 s dissolve |
| 10 | Hall | 17-18 | 48.4-56.9 | The visitor walks in, pin grid, the captain's face folds away | 0.4 s dissolve |
| 11 | Hall | 19 | 56.9-60.3 | Low wide, the visitor stands alone | travel |
| 12 | Room | 20 | 60.3-64.5 | Macro on the cube, ends on frame 0's framing (loop) | 0.4 s dissolve |

Kit check: 12 shots is inside the kit's 10-12 limit. Payoffs: new information about every 8-10 s (fold open 19.8, chains 22.6, why 34.7, contract 38.5, visitor 48.4, loop 60.3).
Subscribe: text overlay in the last 1.5 s plus a pinned comment (kit says no call to action; this is your decision from before).

## 3. The long-form, restaged: 10 places, about 97 shots (was 130+)

Words unchanged. Seconds are from beat word counts at 150 wpm (this parser counts 1,881 words = about 12:32; the earlier `wc` count was
1,774 = 11:50; both clear your 11:00 minimum).
Rule: a place lasts 39-119 s, holds one set, and the camera travels inside it. Shots inside a place change every 6-9 s with a 0.2 s dissolve
or a push through a prop (no hard cuts). Between places: 0.4 s dissolve with a held sound. The ONLY hard cut is B1 to B2 (the cube smashes to the baby),
because it is the planned shock at second 8.

| Place | Beats | Words | Seconds | Shots (about 8 s each) | What keeps it moving |
|---|---|---|---|---|---|
| A. Nursery and boyhood | B1-B6a | 298 | 119 | 15 | mobile turns, whistle, vase falls, puzzle clicks, classroom maze |
| B. The trench | B7-B11a | 227 | 91 | 12 | rain, sharing the tin, whistle on a string, candle in the ash field |
| C. Homecoming and the empty party | B12-B14a | 138 | 55 | 7 | cheering crowd vs his still face, coins, unopened letters |
| D. The smoky room | B15-B16a | 98 | 39 | 5 | the box slides across, gold lines wake |
| E. The click and the hooks | B17-B19a | 144 | 58 | 8 | thumbs twist, flame bends, first hook flies in |
| F. Corridor, order, altar | B20-B24 | 192 | 77 | 10 | figures appear in a line, the diamond light spins, the empty chair |
| G. Modern house, girl, ledger | B25-B28a | 241 | 96 | 12 | the girl pleads, a rule is written, doors open one by one |
| H. Nightclub and the split | B29-B32 | 135 | 54 | 7 | second figure shimmers, photo, light flashes |
| I. Ruined hall, whistle | B32a-B36a | 255 | 102 | 13 | photograph slides out, whistle lifted and lowered |
| J. Crib again, loop, ask | B37-B40 | 153 | 61 | 8 | mobile turns, cube on the mobile, same frame as second one, end card |

Total about 97 shots, average about 7.7 s (v1 planned about 5 s). Payoffs stay about every 13 s of speech (53 beats), so the 30-second payoff rule still holds.
Loop: B39 returns to the exact opening frame (cube macro) before the end card.
Close: B40 ends on the line "Subscribe to the channel, and comment who you want next." (confirmed present in v1 at line 201).
Build note: only 10 sets to build for the long video (the Short already has room, market, hall and cube interior; the nursery, trench, party room, smoky room,
corridor, modern house, nightclub and ruined hall are new). Each is a one-time build.

## 4. Production fixes that came out of your note (already done on the Short)

- Flicker cause: about 16% of frames (306 of 1,936) came out of the software renderer corrupted (the picture squashed into five stacked bands). They are re-rendered and verified.
- Transitions: every cut now has a dissolve (4 frames inside a place, 8 between places) rendered from the previous shot continuing, not a fade to black.
- Final scan of v4: 0 banded frames, 0 single-frame spikes, -14.3 LUFS, peak -1.0 dBFS.
- Note: on your own PC with a graphics card (`--gl=angle`) this software-render fault should not happen, but run the same scan anyway.

## Hand-off (copy this)
- Hook decision: keep the voiced Short hook (42) or swap line 1 for "Nobody tells you the box was never a toy until the walls fold open." (52).
- Short: 12 shots as in section 2 (rebuild the cuts to match: the current v4 file still has 58 cuts, now softened by dissolves).
- Long-form: build place by place as in section 3, starting with the nursery (A).
- Still open: check every [VERIFY] lore line against the films, pick the daily upload time, run /yt-package for titles and thumbnails.

**Ship it, or change it?**
