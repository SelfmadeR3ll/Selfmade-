---
name: lock-decision
description: Record a DIPSh*TS creative decision (names, personalities, format, outline choices) as LOCKED in the show bible and commit it. Use after the user confirms a choice.
---

# Lock a decision

Only run after the user has clearly confirmed the choice. Arguments, if given, are the decision text.

1. Read `show-bible/decisions.md`.
2. Add a row to the **Locked** table with next ID (L7, L8, …), the exact decision, and today's date. Remove or update the matching item in **Open** / **Working**.
3. Update the relevant detail file (`characters.md`, `visual-style.md`, `episode-ideas.md`, or the episode folder) so it matches. Replace "OPEN" markers.
4. If the decision changes `CLAUDE.md` rules or summaries, update those too.
5. Commit: `git add -A && git commit -m "Lock: <short decision>"` on the current branch (include the attribution lines required in the session). Do not push unless asked, and do not open a PR.
6. Tell the user what's locked and name the **next open decision** in the lock order, with 2–4 options and a recommendation.

Never lock something the user hasn't confirmed. If unsure, ask.
