# PASTE ALL OF THIS INTO THE PHONE SESSION (FinanceBros builder)
Step 1: REPLACE HANDOFF.md in this folder with everything in the HANDOFF block below (overwrite the old one). Tell me "HANDOFF saved".
Step 2: Then render the cash flow Short at the bottom, following HANDOFF.md exactly.
Never upload or post anything. Never spend credits without showing me the cost first.

======================== HANDOFF.md ========================
# FINANCE BROS HANDOFF (updated Dec 30)
You are the BUILDER. You render Shorts in Blender in this folder. A separate cloud Claude (the coach) writes scripts and checks renders. The user carries files between you. NEVER upload or post. The user posts everything. Never spend money or paid credits (vidIQ, Higgsfield) without showing the cost and getting a yes.

## Channel
Finance Bros (@thefinancebros_1), animated money comedy Shorts, one per day at the same time.
- FLASH: red hoodie, lightning bolt, the spender. Plays every bad money example.
- STACKS: grey hoodie, glasses, locs, the saver. Catchphrase "Scoreboard don't lie."
- Season score lives in season_score.json. Winner +1 each Short. A DRAW changes nothing.

## What the data taught us (why the rules exist)
- Everyday money everyone pays for (delivery, subscriptions, paychecks) beats big-ticket topics (mortgages). Teens watch too.
- Food delivery (story rules + hook/climax/payoff) held 67.7% on a 27s Short. That's the format.
- Its retention graph: the OPENING went above 100% (people loop and rewatch = great). The MIDDLE had a cliff at 0:09: about 1 in 3 people left the second the big SUBSCRIBE button stopped the story. The ENDING dropped at the 2s silent end card.
- So: never stop the story early, move the subscribe joke after the climax, and replace the end card with a hidden loop.

## Every Short: the build rules
FORMAT
- 1080x1920, about 25-28s. A new beat every 3 seconds or less. No still frames, no dead pauses, no silence.
- Hard cuts and constant motion: something is always moving, popping or changing on screen.

WHO / WHAT / WHEN / WHERE (first 2 seconds, shown not said)
- Small corner tag, top left, with a real time and place: "FRIDAY 11:47 PM · FLASH'S COUCH". Update it as time passes in the story.
- Outfits tell the story. Flash dresses for the bad habit (pajamas + bonnet on the couch, shopping bags, untucked polo). Stacks dresses for the plan (work uniform, reading glasses, notebook). Hoodie colors never change (Flash red, Stacks grey) so viewers know them instantly.

HOOK (0:00)
- Frame 1: HUGE $number in the top third, action ALREADY moving, a sound hit on the first frame.
- First spoken word is "You". Flash talks over the action. No intro, no logo, no title card.

STORY
- Twist by 0:05: Stacks reveals the real cost.
- The problem gets worse 3 times (the ladder).
- STEP 1/2/3 cards pop WHILE the story keeps moving (Flash reacts, tries, fails). Never a lecture over a still frame.

CLIMAX (~0:16-0:19): the biggest visual moment. The scariest number + Flash's biggest reaction (fainting, the couch swallowing him, sitting in an empty tub).

SUBSCRIBE JOKE (RIGHT AFTER THE CLIMAX, ~0:19, NEVER at 0:09)
- 2s. BIG red SUBSCRIBE button CENTERED between Flash and Stacks, flashing and bouncing.
- The story KEEPS MOVING during it (Stacks hands Flash a towel, etc.). Never freeze.
- Flash SAYS a silly promise out loud. Stacks SAYS the correction ("That's not how that works.") and stamps the sign "NO. = REAL MONEY TIPS 🤓". Both lines spoken, stamp big and readable. Stacks always corrects it, so we never promise anything fake.

PAYOFF (~0:21)
- Slam card: "STACKS WINS: ..." (or "IT'S A DRAW 🤝"), sound hit, season score under it.
- Bottom third (never over numbers): big "COMMENT: <question about the viewer> 👇" + smaller "TAG YOUR ... FRIEND 😂", up until the loop.
- Small corner overlay: "NEW MONEY FIGHT EVERY DAY" + a small bouncing subscribe button.
- Stacks SAYS the comment question out loud.

HIDDEN LOOP ENDING (NO separate end card)
- After the question, a short bridge line flows straight into the hook (e.g. "Day nine. Every paycheck. That's why—" -> "You and your boy...").
- The LAST FRAME must MATCH FRAME 1 (same pose, same spot, same text position), hard cut, no fade, no silence, music keeps playing across the cut. Viewers should rewatch without noticing.
- Always show me the last frame and frame 1 side by side.

SAFETY
- No real brand, app, bank or streaming logos or names anywhere (thumbnails too). Use plain generic icons.
- No stock or crypto picks. Keep it clean (lots of teen viewers). Use the script's numbers exactly. Fine print on screen: "EXAMPLE numbers. Not financial advice."

CHECKS
- Run tools/shortcheck.py if it exists. For these ~26s loop Shorts, checks 2 (length) and 8 (no end card) fail ON PURPOSE. Every other check must pass.
- After rendering: ffprobe (1080x1920, length), screenshots at the beats listed in the request, and the frame 1 vs last frame match.

## Status
- Posted: Tax Refund, AI, Side Hustles, Rent vs Own, Food Delivery (best format so far). Subscriptions is scheduled (it still has the old subscribe-at-0:09 setup; that's our comparison).
- NOW: render cash flow (below) with the NEW rules.
- Queue after: $10 a day, pay in 4, car payment.
====================== END HANDOFF.md ======================

======================== CASH FLOW SHORT ========================
Stacks WINS: add 1 to Stacks in season_score.json and show it under the slam.
Save as cash_flow_short_1080.mp4, 1080x1920. Show ffprobe + screenshots at 0:00, 0:05, 0:09, 0:14, 0:16, 0:19, 0:21, plus the LAST frame and FRAME 1 side by side (they must match). Do NOT upload.

TITLE: Why you're broke 5 days before payday
COVER: DAY 9: $0
POST: same time every day. SEASON 1: Stacks wins (read season_score.json, add 1 to Stacks, show it under the slam).
FORMAT: v3 STORY RULES + HOOK / CLIMAX / PAYOFF + NEW ENDING ORDER: climax -> subscribe joke (story keeps moving) -> payoff + comment question -> bridge line -> seamless loop into the hook. NO separate end card. ~26s. shortcheck checks 2, 8 (and maybe the end-card check) FAIL ON PURPOSE.
TOPIC: cash flow (money in vs money out), the everyday version: running out before payday.
HOOK: hookscore 69 (The Question).
NUMBERS (verified, all EXAMPLE): both get a $1,000 paycheck every 14 days. FLASH: no plan, spends about $110 a day -> $990 gone by DAY 9, $10 left, 5 broke days. STACKS: bills first $580, saves $140, daily limit $20 x 14 days = $280. $580 + $140 + $280 = $1,000. Stacks ends with $140 saved and 0 broke days.

WHO / WHAT / WHEN / WHERE (first 2 seconds, no words needed):
- Corner tag, small, top left: "DAY 1 · PAYDAY · 5:02 PM · WORK PARKING LOT" (a calendar day counter ticks up through the video: DAY 1, DAY 5, DAY 9, DAY 14).
- SAME JOB, SAME PAY: both in matching work polos with name tags under their hoodies (Flash red hoodie, Stacks grey hoodie).
- FLASH: polo untucked, already holding 3 shopping bags and a giant soda. WANT: to feel rich on payday.
- STACKS: polo tucked in, small notebook and pen, phone open to his bank app.

[0:00] HOOK. ON SCREEN: HUGE "$1,000 → $0 BY DAY 9" fills the top third + the corner tag. Both phones BUZZ at the same time: "PAYDAY +$1,000", CHA-CHING sound hit. Flash slams his car door and sprints toward the mall, bags already swinging, whoosh. Flash talks OVER the action.
FLASH (to camera): You and your boy get the same thousand dollar paycheck. You're broke five days before payday. He saves a hundred forty. How?
[0:03] ON SCREEN: Quick montage, the day counter flips: "DAY 1: NEW SNEAKERS -$180", "DAY 3: DINNER FOR EVERYBODY -$140", "DAY 5: $240 LEFT". Flash keeps swiping his card, sparks fly.
[0:05] TWIST. Whip-pan: Stacks holds up his notebook, glasses flash. One page: "MONEY IN: $1,000 / BILLS FIRST: $580 / SAVE: $140 / DAILY LIMIT: $20".
STACKS: Your money leaves faster than it comes in.
[0:08] ON SCREEN: LADDER. Counter: "DAY 9". Flash's phone buzzes: "BALANCE: $10". His soda straw slurps on empty.
[0:10] ON SCREEN: Card "STEP 1: BILLS FIRST, ON PAYDAY". Stacks taps "PAY" on his bank app, bills check off.
STACKS: Step one, bills first.
[0:12] ON SCREEN: Card "STEP 2: SAVE BEFORE YOU SPEND = $140". A piggy bank catches the coins.
STACKS: Step two, save before you spend.
[0:14] ON SCREEN: Card "STEP 3: WHAT'S LEFT ÷ 14 DAYS = $20 A DAY". The $280 splits into 14 small stacks on a calendar.
STACKS: Step three, split the rest by day.
[0:16] CLIMAX (the biggest moment). ON SCREEN: The BATHTUB. Two bathtubs side by side, a faucet labeled "PAYCHECK $1,000" pours into both. Flash's tub has NO PLUG: the drain gushes, the day counter races "DAY 6... 7... 8... 9", the tub drains to empty with a giant GURGLE. Flash is sitting in the empty tub in his work polo holding a rubber duck with a "$0" sign. Big red counter: "5 BROKE DAYS". Stacks' tub stays steady with water at "$140".
[0:19] ON SCREEN (SUBSCRIBE JOKE, story keeps moving, Stacks is handing Flash a towel the whole time): BIG red SUBSCRIBE button CENTERED between them, FLASHING and BOUNCING. Flash, still in the empty tub, holds up the rubber duck with a sign "SUBSCRIBE = TUB REFILLS 🛁". Stacks stamps it "NO. = REAL MONEY TIPS 🤓".
FLASH: Subscribe and your tub refills!
STACKS: That's not how that works.
[0:21] PAYOFF (Stacks wins + the lesson lands). ON SCREEN: Counter "DAY 14 · PAYDAY". Stacks' tub still has $140 in it, his piggy bank full → big slam "STACKS WINS: +$140 SAVED · 0 BROKE DAYS", sound hit. SEASON SCORE under it (Stacks +1). ENGAGEMENT (bottom third, never over numbers): big "COMMENT: WHAT DAY ARE YOU BROKE BY? 👇" + smaller "TAG YOUR DAY-9 FRIEND 😂". Both stay up until the loop. Small overlay in the top corner: "NEW MONEY FIGHT EVERY DAY" + a small bouncing subscribe button (NO separate end card).
STACKS: Same paycheck. What day are you broke by?
[0:24] BRIDGE INTO THE LOOP. ON SCREEN: Both phones BUZZ again: "PAYDAY +$1,000". Flash jumps out of the tub, grabs his shopping bags and freezes in EXACTLY the frame-1 pose and spot. Fine print stays on: "EXAMPLE numbers. Not financial advice."
FLASH (to camera, flowing straight into the hook): Day nine. Every paycheck. That's why—
[0:26] LOOP: hard cut, no fade, no silence, music keeps playing, straight into the 0:00 frame ("You and your boy get the same thousand dollar paycheck...").

SAFETY: no real bank or brand names or logos, numbers labeled as example, clean.

====================== END CASH FLOW SHORT ======================
