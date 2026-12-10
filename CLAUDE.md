# DIPSh*TS — Production Home

Original adult animated comedy. Title is written exactly **DIPSh*TS** (lowercase "h", asterisk). Never "Dipshits", "DIPSHITS", or "DipSh*ts".

This repo is the working home for the show: bible, decisions, scripts, and production plans. The same context applies in the chat and in the terminal.

## The goal (in order)
1. Make the actual YouTube series. Start at the bottom, post episodes, learn from audience response.
2. Improve the show from that response.
3. Adult Swim is the stated target (user direction, 2026-12-10): 22-minute episodes plus vertical Shorts for TikTok, YouTube Shorts, and Reels. Still don't build pitch decks or network deals unless the user asks.

## Core premise
Two adult best friends go to ridiculous lengths to get money for rent, drugs, food, and fun with their friends. They're broke and chasing whatever cash problem is most urgent *today*. The show is about the friendship, the bad decisions, and the strange situations they create. It is **not** about getting rich; it's about covering the next thing.

### Episode engine
1. They need money for something *specific*.
2. One friend pitches a hustle.
3. The other gets dragged in anyway.
4. The plan spirals into something much bigger and stranger.
5. They end up back together, still broke.

## Working rules
- **Be direct and creative. No generic or cliché ideas.** If a joke or premise could be in any sitcom, push it until it couldn't.
- Humor comes from real feelings and recognizable situations (money shame, bad jobs, loyalty, pride) + absurd escalation.
- The two friends and their relationship are always the center. Every plot beat should test or reveal the friendship.
- Broad inspiration only: Smiling Friends, Rick and Morty, Robot Chicken, The Boondocks, Squidbillies. **Original characters, jokes, and scenes. Never copy specific existing characters or scenes.**
- **Lock decisions in this order** (don't skip ahead): (1) character names and personalities → (2) YouTube format and episode length → (3) first-episode outline → (4) script → (5) production plan.
- When a creative choice needs locking, give 2–4 concrete options with a recommendation, then ask. Record the answer with `/lock-decision`. Anything not in `show-bible/decisions.md` as LOCKED is a working idea, not canon.
- Adult content (language, drugs, money desperation) is fine and part of the show's voice. Keep it character-driven, not shock-for-shock's-sake.

## Visual direction (summary — details in `show-bible/visual-style.md`)
Flat bright colors, simple shapes, thick black outlines, expressive faces, odd proportions. Not realistic. **Production is 3D in Blender (L26)**: toon-shaded, flat-color, thick-outline 3D that keeps the locked 2D character designs. Scripts live in `tools/blender/`.

## Where things live
- `show-bible/decisions.md` — **source of truth** for locked vs. open decisions
- `show-bible/characters.md` — character overview; `dip-and-ship.md` — full leads profiles; `world-and-cast.md` — supporting cast; `voice-and-sound.md` — voices and sound
- `show-bible/visual-style.md` — look, palette, banner/profile safe-area rules
- `show-bible/episode-ideas.md` — back-pocket hustles and episode seeds
- `episodes/NNN-slug/` — outline, script, shot list, production notes per episode
- `assets/branding/` — profile picture and channel banner (do not alter character positions)

## Skills (type `/name`)
- `/writers-room` — brainstorm, punch up, and pressure-test characters, premises, outlines, and scripts
- `/lock-decision` — record a creative decision as LOCKED in the bible
- `/episode-pipeline` — move an episode through outline → script → production plan
- `/visual-prompts` — build consistent image/animation prompts for the characters and scenes

## Git
Develop on branch `claude/modest-feynman-u2hcgh`. Commit after each locked decision or finished draft. No PRs unless asked.
