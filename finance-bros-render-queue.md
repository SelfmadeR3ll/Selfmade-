# PASTE THIS WHOLE FILE INTO THE TERMINAL (FinanceBros folder)
# RENDER QUEUE: do these one at a time, in order. Finish and check each one before starting the next.

## PERMANENT RULES (add these to CLAUDE.md first)
- Every Short: 1080x1920, 20 seconds total, end card starts by 0:18, TWIST by 0:05, setup montage max 2 seconds.
- Every long video: 1920x1080, 11:00 start to finish (10:50-11:10) including a 20s end screen. If short, add reaction beats, zooms, stamps. Never silence or still frames.
- All on-screen text and scoreboards big enough to read on a phone. End cards say "NEW MONEY FIGHT EVERY DAY" (never weekly).
- Frame 1: huge number in the top third, character already moving, sound hit. Nothing still or dark longer than 2 seconds.
- No real people, no brand logos, "Not financial advice" on screen during money math. Clean language.
- After every render: run ffprobe (width, height, duration) and save a frame-1 screenshot. For long videos, write down the real start time of every round. Do NOT upload anything.

## QUEUE
1. SHORT: How to Save Money (script A below) -> save_money_short_1080.mp4
2. SHORT: Fake Rich vs Real Rich (script B below) -> fake_rich_short_1080.mp4
3. LONG: Fake Rich, 11 min (script C below) -> fake_rich_long_1080.mp4
4. LONG: NFL, 11 min (script D below) -> nfl_broke_long_1080.mp4
5. LONG: Kai, 11 min (script E below) -> kai_500k_long_11min_1080.mp4 (keep the old 3:47 file; the Kai Short is already posted, don't remake it)

Shorts go first because they're quick and we need their numbers. Tell me when each one is done.

---

# SCRIPT A: SHORT, How to Save Money
```
TITLE: How to Save Money on a $2,000 Check
COVER: BROKE BY MONDAY?
POST: daily slot, same time as the Kai Short
TREND: "how to save money" 593K searches, +110% (vidIQ, Dec 22)

[0:00] ON SCREEN: HUGE "$2,000" fills the top third + "→ $0 BY MONDAY?". Paycheck slams into Flash's hand, cash flying, sound hit. Stacks on the right shaking his head.
FLASH: Two thousand dollar check. Gone by Monday.
[0:02] ON SCREEN: 3 hard cuts, 0.6s each: shoes box flies in, food delivery bag slams down, counter crashes to red "$0".
FLASH: Shoes. Food. Broke.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks, glasses flash. His $2,000 bill splits into 5 slices with a pop.
STACKS: I split mine five ways before I spend a dollar.
[0:07] ON SCREEN: slices pop one per word: "BILLS $1,100" / "INVEST $300" / "BIG GOAL $300" / "DEBT $200" / "FUN $100". Small: "one popular split, not a rule".
STACKS: Bills. Invest. Goal. Debt. Fun.
[0:10] ON SCREEN: the $300 slice flies into a jar, years race 1 to 10, number races to "$51,925". Small: "$300/mo, assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: Three hundred a month. Ten years. About fifty-two K.
[0:13] ON SCREEN: zoom punch, Flash's jaw hits the floor, big "FLASH 0 — STACKS 1" scoreboard slams across the full width, sound hit.
FLASH: From the SAME check?
[0:15] ON SCREEN: hard cut back to the opening frame "$2,000 → $0 BY MONDAY?" vs "$51,925".
STACKS: Two thousand. Broke by Monday, or fifty-two K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching sound. Last frame colors match frame 1 so the loop feels seamless. Ends at ~0:20.
```

---

# SCRIPT B: SHORT, Fake Rich vs Real Rich
```
TITLE: Fake Rich vs Real Rich: $0 vs $138K
COVER: WHO'S BROKE?
POST: daily slot, same time every day
IDEA: vidIQ Daily Idea "Why Fake Rich People Go Broke: 3 Traps" (Very high, Dec 22)

[0:00] ON SCREEN: HUGE "$800/MONTH" fills the top third + "→ TO LOOK RICH?". Flash leans on a shiny car, chains swinging, cash flying, sound hit. Stacks in a plain grey hoodie on the right.
FLASH: Eight hundred a month to look rich? Worth it.
[0:02] ON SCREEN: 3 hard cuts, 0.6s each: car payment slip, designer bag, card swipe. Flash's phone flips: bank balance red "$0".
FLASH: Car. Drip. Card. Broke.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks in the plain hoodie. His phone pops up: "INVESTED: $800/MO". Glasses flash.
STACKS: Same eight hundred. I invest it.
[0:06] ON SCREEN: years race 1 to 10, number races to "$138,468". Small: "assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: Ten years. One thirty-eight K.
[0:09] ON SCREEN: tow truck drags Flash's shiny car out of frame. Flash chasing it.
FLASH: Wait... who's actually rich?
[0:12] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit.
STACKS: Looking rich costs money. Being rich makes it.
[0:15] ON SCREEN: hard cut back to the opening frame "$800/MONTH → TO LOOK RICH?" vs "$138,468".
STACKS: Eight hundred a month. Look rich, or get rich?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

---

# SCRIPT C: LONG, Fake Rich (11 min)
# Finance Bros Long-Form (11 MIN): "Why Fake Rich People Go Broke: 3 Traps"
Idea: vidIQ Daily Idea, "Very high", 11 creators (Dec 22). Matching Short: finance-bros-short-fake-rich.txt

## Hooks (hookscore.py)
1. 75 STRONG (The Statistic): "You lose $975,000 paying $800 a month to look rich. Why does nobody tell you?"
2. 69 WORKABLE (The Statistic): "You're paying $800 a month to look rich and staying broke. Why does the guy in the plain hoodie have $138,000?"
Winner uses The Statistic: one huge number that hurts ($975K) tied to a habit people actually have ($800 a month to look good), then a question that makes them stay for the answer.

## Package (title.py)
- Title A: Why Fake Rich People Go Broke: 3 Traps (100/100, 39 chars)
- Title B (Test & Compare): $800 a Month to Look Rich Cost Me $975K
- Thumbnail (3 words): $0 VS $975K Split: Flash in chains leaning on a shiny car, red background, tiny "$0" on his phone. Stacks in a plain grey hoodie, green background, phone showing "$975K". Text huge, yellow, black outline.

## Facts and math (checked)
- Example monthly cost to look rich: $800 (car payment + clothes + extras). Shown as EXAMPLE on screen.
- $800/mo invested at assumed 7% avg: 10 yrs $138,468; 30 yrs $975,977.
- Credit card rates are often over 20%. Example: $5,000 balance at 22% = about $1,100 a year in interest.
- Spending a $500/mo raise vs investing it for 20 yrs at 7%: $260,463.
- Viewer version: $100/mo from 18 for 40 yrs at 7%: about $262,481. 10 yrs: $17,308.
- The Millionaire Next Door (Stanley & Danko, 1996): many millionaires they studied lived below their means, in regular neighborhoods, with regular cars. (General finding only, no specific prices.)
- Not financial advice. No real people shown or named as fake rich. Flash plays every bad example.

## Rules
Something changes on screen every 2-3 seconds. RE-HOOK about every 90 seconds. All on-screen text and the scoreboard big enough to read on a phone. No brand logos (no car brands, no designer logos). Clean language. End card: "NEW MONEY FIGHT EVERY DAY".

## 6-column check
1 TOPIC: PASS (same $800: $0 vs $975K)
2 SCRIPT: PASS (~1,300 words, 12 rounds, 5-4 race)
3 PACKAGING: PASS (title 100/100, 3-word thumbnail)
4 CONSISTENCY: PASS (daily slot)
5 FIRST SECOND: PASS (HUGE "$800/MONTH" top third, car + chains, sound, money in line 1)
6 NO DEAD AIR: PASS (visual on every line, RE-HOOKs marked)

## Script (~1,300 spoken words, ~0.49s/word ≈ 10:40 + 20s end screen = 11:00)

### COLD OPEN (0:00)
[ON SCREEN: sound hit. HUGE "$800/MONTH" top third + "TO LOOK RICH". Flash leans on a shiny car (no logo), chains swinging, sunglasses at night. Stacks in a plain grey hoodie, eating cereal.]
STACKS: You lose nine hundred seventy-five thousand dollars paying eight hundred a month to look rich.
[ON SCREEN: "$800/MO x 30 YEARS INVESTED = $975,977". Small: "example, assumes 7% avg yearly"]
STACKS: And nobody tells you.
FLASH: Bro, I look like a MILLION dollars.
STACKS: You look like a million. Your bank looks like a parking ticket.
FLASH: That's cap. Everybody at the gas station was staring.
STACKS: At the car. Not your bank account.
[ON SCREEN: 1-second flash-forward: Flash's phone "$0" vs Stacks's phone "$975K". Freeze. "WHO'S ACTUALLY RICH?"]

### THE TURN (0:25)
[ON SCREEN: scoreboard "FLASH 0 — STACKS 0" + "3 TRAPS • 12 ROUNDS"]
STACKS: Three traps keep fake rich people broke. Twelve rounds. Scoreboard decides.
FLASH: Easy. I'm the rich one. Look at me.
STACKS: That's the first problem.
FLASH: What's wrong with looking good?
STACKS: Nothing. Until looking good costs more than you make.

### ROUND 1: THE FLEX TEST (0:40)
[ON SCREEN: Flash poses: car, chains, designer-style fit (no logos). Each item gets a price tag: "MONTHLY PAYMENT".]
FLASH: Car. Chains. Fit. Rich.
STACKS: Okay. Real rich test. Open your bank app.
FLASH: ...Why you gotta do me like that?
[ON SCREEN: Flash's phone screen slowly loads... "BALANCE: $43.12". Crickets.]
STACKS: Rich isn't what you wear. It's what you keep.
FLASH: Forty-three is something!
STACKS: It's a large pizza.
FLASH: With extra cheese though.
STACKS: That's the most expensive thing you own that doesn't have a payment.
[ON SCREEN: scoreboard "FLASH 0 — STACKS 1"]

### ROUND 2: TRAP 1, RENTING THE LOOK (1:20)
[ON SCREEN: big stamp "TRAP 1: RENTING THE LOOK". Flash's car with a giant monthly bill stapled to the hood: "EXAMPLE: $800/MO".]
STACKS: Trap one. You don't own the look. You rent it. Every month.
FLASH: Nah, the car is mine.
STACKS: Is it paid off?
FLASH: ...In like six years.
[ON SCREEN: calendar flips: "PAYMENT 1... PAYMENT 2... PAYMENT 72". Flash ages slightly each flip.]
STACKS: Monthly payments make expensive stuff feel cheap. Eight hundred a month doesn't sound crazy. Until you add it up.
[ON SCREEN: "$800 x 12 = $9,600 A YEAR"]
FLASH: Nine thousand six hundred?! For a car that loses value every day?
STACKS: And it's losing value while you sleep.
FLASH: So every month I'm paying for a car that's worth less than last month?
STACKS: Every month. And when you finally pay it off, it's old and you want a new one.
FLASH: Then I get a new payment?
STACKS: Then you get a new payment. Forever. That's the trap.
[ON SCREEN: Flash on a hamster wheel made of car keys.]
[ON SCREEN: car's "VALUE" meter dropping as Flash snores in the driver's seat.]
[ON SCREEN: scoreboard "FLASH 0 — STACKS 2"]

### ROUND 3: FLASH WINS ONE (2:10)
[ON SCREEN: Flash holds up a camera and a ring light.]
FLASH: Okay, but what about stuff that MAKES money? I bought this camera for the channel.
STACKS: Did it make money?
FLASH: It made THIS video.
STACKS: ...Okay. Stuff that makes you money is different. That's a tool, not a flex.
FLASH: So my camera is rich.
STACKS: Your camera is smarter than your car.
FLASH: So the rule is if it makes money, it's cool?
STACKS: If it makes more money than it costs. A camera for your channel, tools for your job, a class that gets you a raise.
FLASH: And the chain?
STACKS: The chain makes your neck green.
[ON SCREEN: scoreboard "FLASH 1 — STACKS 2". Flash dancing with the ring light.]

### ROUND 4: TRAP 2, BORROWING THE FLEX (2:45)
[ON SCREEN: big stamp "TRAP 2: BORROWING THE FLEX". Flash swiping a card, the card catches fire.]
STACKS: Trap two. When the cash runs out, fake rich people swipe.
FLASH: That's why they make cards, bro.
STACKS: Credit card rates are often over twenty percent.
[ON SCREEN: "CREDIT CARD RATES: OFTEN 20%+". Then: "EXAMPLE: $5,000 x 22% = ~$1,100 A YEAR IN INTEREST"]
STACKS: Say you owe five thousand at twenty-two percent. That's about eleven hundred a year just in interest.
FLASH: Eleven hundred for WHAT?
STACKS: For nothing. You're paying extra to borrow your own flex.
[ON SCREEN: the bill grows like a balloon while Flash's chain stays the same size.]
FLASH: So the chain costs more every month I don't pay it off?
STACKS: Now you get it.
FLASH: What if I just pay the minimum?
STACKS: Then the interest keeps stacking on top. You can pay for years and still owe most of it.
FLASH: That's a horror movie.
STACKS: It's a horror movie with a monthly statement.
[ON SCREEN: scoreboard "FLASH 1 — STACKS 3". RE-HOOK "BUT FLASH HAS A COMEBACK..."]

### ROUND 5: THE FEED (3:35)
[ON SCREEN: Flash scrolling a phone: endless posts of cars, trips, mansions (no real people, no logos). His face getting sadder each swipe.]
FLASH: You know why I buy this stuff? Everybody on my feed got it.
STACKS: Half of them rented it for the picture.
FLASH: Wait, for real?
STACKS: You're comparing your bank account to somebody else's highlight reel.
FLASH: Okay, so here's my move. If an account makes me feel broke, I unfollow it.
[ON SCREEN: Flash hitting "UNFOLLOW" over and over, getting happier.]
STACKS: ...That's actually a real money tip.
FLASH: Protect your peace AND your pockets.
STACKS: Real talk, that's how a lot of people go broke. Not because they need the stuff. Because they want people to see the stuff.
FLASH: So I was buying it for strangers?
STACKS: Strangers who scrolled past you in two seconds.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 3"]

### ROUND 6: THE INVISIBLE TRAP (4:15)
[ON SCREEN: lights go dim. Spooky music. Text: "THE BIGGEST TRAP IS THE ONE YOU CAN'T SEE"]
STACKS: The first two traps are easy to spot. The third one gets people who make good money.
FLASH: Good money? How you go broke with good money?
STACKS: Easy. You spend it.
FLASH: That's it?
STACKS: That's the whole trap. Watch.

### ROUND 7: TRAP 3, THE RAISE TRAP (4:40)
[ON SCREEN: big stamp "TRAP 3: EVERY RAISE GETS SPENT". Flash gets a promotion, confetti.]
FLASH: I got a raise! Five hundred more a month!
[ON SCREEN: the $500 instantly flies into: "BIGGER APARTMENT" / "NEWER CAR" / "MORE EATING OUT". Gone.]
STACKS: And where did it go?
FLASH: ...Same place as the last raise.
STACKS: That's lifestyle creep. You make more, you spend more, you're still broke. Just fancier.
[ON SCREEN: "WHAT IF YOU INVESTED THE RAISE? $500/MO x 20 YRS = $260,463". Small: "assumes 7% avg yearly"]
STACKS: If you invested that five hundred a month instead, twenty years later that's about two hundred sixty thousand.
FLASH: From a RAISE I didn't even miss?
STACKS: You can't miss money you never got used to spending.
FLASH: So when I get a raise, I should act like I didn't?
STACKS: Enjoy a little of it. Invest the rest before you get used to it. Set it up so it moves automatically on payday.
FLASH: Automatic. So I don't even gotta be disciplined?
STACKS: That's the cheat code. Make the right move the lazy move.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 4"]

### ROUND 8: INCOME ISN'T WEALTH (5:35)
[ON SCREEN: two characters (generic, no real people): "MAKES $200K, SPENDS $200K" vs "MAKES $60K, INVESTS $500/MO"]
STACKS: Who's richer? The person who makes two hundred K and spends all of it, or the person who makes sixty K and invests five hundred a month?
FLASH: Two hundred K, obviously.
STACKS: The two hundred K person has zero saved.
STACKS: The sixty K person has something growing every single month.
FLASH: Hold on. So income is what you make...
STACKS: Keep going.
FLASH: ...and wealth is what you KEEP.
[ON SCREEN: Stacks's jaw drops. Text slams: "INCOME = WHAT YOU MAKE. WEALTH = WHAT YOU KEEP."]
STACKS: ...Did you just teach the lesson?
FLASH: Scoreboard, bro.
[ON SCREEN: scoreboard "FLASH 3 — STACKS 4". RE-HOOK "SO WHAT DO REAL RICH PEOPLE LOOK LIKE?"]

### ROUND 9: WHAT REAL RICH LOOKS LIKE (6:25)
[ON SCREEN: a regular neighborhood, regular house, an old sedan (no logo) in the driveway. An older guy in a plain jacket waters his lawn.]
STACKS: There's a famous book called The Millionaire Next Door.
[ON SCREEN: book cover style card: "THE MILLIONAIRE NEXT DOOR • STANLEY & DANKO • 1996"]
STACKS: They studied millionaires and found a lot of them lived way below their means. Regular neighborhoods. Regular cars.
FLASH: So the rich guy at the gas station could be the dude in the old sedan?
STACKS: And the guy in the shiny car next to him might be broke.
[ON SCREEN: split: old sedan guy "MILLIONAIRE?" vs shiny car guy "BROKE?" Both pumping gas.]
FLASH: Bro, rich people out here in disguise.
STACKS: Not a disguise. They just stopped caring what strangers think.
FLASH: I care what strangers think a LOT.
STACKS: I know. That's costing you about eight hundred a month.
STACKS: That's the point. Real rich doesn't need you to know.
FLASH: So the flex is... not flexing?
STACKS: The flex is a bank account nobody sees.
FLASH: That's the least fun flex ever.
STACKS: Until you never have to stress about rent again.

### ROUND 10: BUT I WANNA ENJOY LIFE (7:10)
[ON SCREEN: Flash crosses his arms, pouting. Noodle cup hovers over Stacks's head.]
FLASH: Okay, but I'm not living like a monk. I wanna enjoy my life.
STACKS: You should. Pick a fun slice. Like five or ten percent. Spend it with zero guilt.
FLASH: And the rule?
STACKS: Pay cash for the fun. No payments on stuff that loses value.
FLASH: So I can still get the chain...
STACKS: When you can buy it in cash and still invest.
FLASH: Okay, that's fair. I get the drip, but I own it.
[ON SCREEN: Flash puts on a small, paid-off chain. A stamp: "PAID IN FULL".]
[ON SCREEN: scoreboard "FLASH 4 — STACKS 4". RE-HOOK "TIED. NOW THE BIG NUMBER."]

### ROUND 11: THE $975,000 MATH (7:55)
[ON SCREEN: Stacks takes Flash's "$800/MO" bill and drops it into a jar. Years race 1 to 30.]
STACKS: Remember the eight hundred a month? Let's invest it instead.
[ON SCREEN: "10 YEARS: $138,468" ... "20 YEARS" ... "30 YEARS: $975,977". Small: "assumes 7% avg yearly, real returns go up and down"]
STACKS: Ten years, about one thirty-eight K. Thirty years, almost a million.
FLASH: NINE HUNDRED SEVENTY-FIVE THOUSAND? From my car payment?
STACKS: From the money you were spending to LOOK like you had money.
FLASH: Wait, run that back. Ten years is one thirty-eight, but thirty years is almost a million? How does it jump that much?
STACKS: Because the growth starts growing. The last years do the heavy lifting. That's why time matters more than the size of the check.
FLASH: So the money is having kids.
STACKS: And the kids are having kids.
FLASH: So the fake rich guy was paying a million dollars for a costume.
STACKS: ...Put that on a shirt.
FLASH: I'll pay cash for the shirt.
STACKS: That's growth.

### ROUND 12: YOUR VERSION (8:40)
[ON SCREEN: the big numbers shrink to a phone screen: "$100 / MONTH". Text: "YOU, STARTING AT 18"]
STACKS: Tiebreaker. Say you're eighteen and you can only do a hundred a month.
FLASH: A hundred? That's one pair of shoes.
[ON SCREEN: "10 YEARS: ~$17,308" ... "40 YEARS: ~$262,481". Small: "assumes 7% avg yearly"]
STACKS: In ten years, about seventeen thousand. Keep going for forty years, about two hundred sixty-two thousand.
FLASH: From skipping ONE pair of shoes a month?
STACKS: From starting early and leaving it alone. The habit beats the size of the check.
FLASH: So you don't gotta be rich to start.
STACKS: You start so you can get rich.
FLASH: Okay. A hundred a month. I can do that.
STACKS: Start this week. Not next year.
[ON SCREEN: scoreboard "FLASH 4 — STACKS 5"]

### THE PAYOFF (9:30)
[ON SCREEN: checklist pops one at a time: "TRAP 1: RENTING THE LOOK → OWN IT OR SKIP IT" / "TRAP 2: BORROWING THE FLEX → NO CARD DEBT" / "TRAP 3: EVERY RAISE GETS SPENT → INVEST THE RAISE" / "BONUS: UNFOLLOW WHAT MAKES YOU FEEL BROKE" / "BONUS: FUN SLICE, PAID IN CASH"]
STACKS: So that's why fake rich people go broke. Three traps. Renting the look, borrowing the flex, and spending every raise.
FLASH: And unfollow people who make you feel broke. That one's mine.
STACKS: That one's yours.
[ON SCREEN: split screen "FLASH: LOOKED RICH = $0" vs "STACKS: LOOKED BROKE = $975K". Final "FLASH 4 — STACKS 5"]
STACKS: Same eight hundred a month. You looked rich. I got rich.
FLASH: Four points though. I almost had you.
STACKS: Almost don't show up in the bank app.
FLASH: Rematch tomorrow.
STACKS: New money fight every day.

### CLOSE (10:15)
[ON SCREEN: back to Flash leaning on the car, Stacks in the hoodie. "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Fine print: "Examples assume 7% avg yearly. Not financial advice."]
FLASH (grabs camera): Subscribe so your bank app stops laughing at you.
STACKS: Eight hundred a month. Look rich, or get rich? Tell us in the comments.
[ON SCREEN: 20-second end screen with the "How to Save Money" or NFL video as the next watch.]

## Chapters (estimates, re-time after render)
00:00 $800 a month to look rich
00:25 3 traps, 12 rounds
00:40 The flex test
01:20 Trap 1: renting the look
02:10 Tools vs flexes
02:45 Trap 2: borrowing the flex
03:35 The feed
04:15 The invisible trap
04:40 Trap 3: every raise gets spent
05:35 Income isn't wealth
06:25 What real rich looks like
07:10 But I wanna enjoy life
07:55 The $975,000 math
08:40 Your version: $100 a month
09:30 The 3 traps
10:15 Look rich or get rich?

---

# SCRIPT D: LONG, NFL (11 min)
# Finance Bros Long-Form (11-MIN CUT): "1 in 6 NFL Players Go Broke. Buffett Never Did."
Replaces the 3.5-minute version. Same package (finance-bros-longform-nfl-broke-package.md), same core facts, 5 new rounds.

## Hooks (hookscore.py)
1. 71 WORKABLE (The Statistic): "You could get an $885,000 rookie check and still go broke. Why didn't bigger contracts save 1 in 6 players?"
2. 69 WORKABLE (The Statistic): "You can make $885,000 as a rookie and still go broke. Why does more money not save you?"
Winner uses The Statistic: a real number in the first line ($885K) plus a fact that breaks what people believe (bigger contracts didn't help). That's the same move that gave the NFL/Buffett Short 91% viewed.

## Verified facts (on screen, sources in description)
- NBER Working Paper 21085 (2015, Carlson, Kim, Lusardi, Camerer): ~900 players drafted 1996-2003. Bankruptcy rate climbs to about 15.7% (about 1 in 6) by 12 years after retirement. Not affected by how much they earned or how long they played.
- 2026 NFL rookie minimum: $885,000.
- Top federal income tax rate: 37%. Players also owe state tax in states where they play road games ("jock tax").
- NFLPA caps agent fees at 3% of a player contract (3% of $885,000 = $26,550).
- Buffett: ~$1M by 30, billionaire at 56, ~99% of his net worth came after his 50th birthday.
- Buffett still lives in the Omaha house he bought in 1958.
- 2008 crash: S&P 500 fell about 57% (Oct 2007 to Mar 2009), back to its old high by March 2013.
- NOT used: "average career 3.3 years" (no official source). No real player named as going broke.

## Math (checked)
- Stacks banks $200K/yr x 3 yrs = $600K. At assumed 7% avg: 10 yrs $1,180,291; 30 yrs (age 56) $4,567,353.
- Wait 10 years to start (20 yrs of growth): $2,321,811. Waiting costs $2,245,542.
- Crash test: $600K down 57% = $258,000 on paper.
- 4% rule of thumb on $4,567,353 = $182,694 a year.
- Viewer version: $200 a month from age 22 to 56 at 7% = about $333,615.

## Rules
No NFL logos, team names or real uniforms. Generic red #1 jersey. No real player likeness or names. Not financial advice. Clean language. Something changes on screen every 2-3 seconds; RE-HOOK about every 90 seconds.

## 6-column check
1 TOPIC: PASS (same rookie check: broke vs $4.5M)
2 SCRIPT: PASS (~1,300 words, a payoff or scoreboard change every ~40s, 12 rounds, close race 5-4)
3 PACKAGING: PASS (title 100/100, MANSION OR MILLIONS?)
4 CONSISTENCY: PASS (daily slot)
5 FIRST SECOND: PASS (HUGE "$885,000" top third, check slams, sound hit, money in line 1)
6 NO DEAD AIR: PASS (visual on every line, RE-HOOKs marked)

## Script (~1,300 spoken words. At your render pace (~0.49s per word) ≈ 10:40 + 20s end screen = 11:00)

### COLD OPEN (0:00)
[ON SCREEN: sound hit. Flash in a generic red #1 jersey, a giant check slams into his hands: HUGE "$885,000" top third + "2026 ROOKIE MINIMUM". Confetti, stadium roar.]
STACKS: You could get an eight hundred eighty-five thousand dollar rookie check and still go broke.
[ON SCREEN: "~1 IN 6 FILED BANKRUPTCY WITHIN 12 YRS OF RETIRING" + small "NBER study, ~900 players drafted 1996-2003"]
STACKS: So why didn't bigger contracts save one in six players?
FLASH: Not me. I'm built different.
STACKS: Every rookie says that.
FLASH: Every rookie ain't me.
[ON SCREEN: 1-second flash-forward: "BUFFETT: BILLIONAIRE AT 56" card, then "STACKS AT 56: $4.5M" vs "FLASH: ???". A red crash chart flickers. Freeze. "WHO'S RIGHT?"]
STACKS: And the answer is how Warren Buffett got rich.

### THE TURN (0:25)
[ON SCREEN: scoreboard "FLASH 0 — STACKS 0" + "SAME ROOKIE CHECK • 12 ROUNDS"]
STACKS: Same rookie check. You play it your way, I play it mine. Twelve rounds. Scoreboard decides.
FLASH: Light work. I got the ball.
STACKS: And I got the study, the math, and Warren Buffett.
FLASH: Who's Warren? He play corner?
STACKS: You'll see.

### ROUND 1: THE CHECK ISN'T THE CHECK (0:40)
[ON SCREEN: "$885,000" check, bites taken out one at a time: "FEDERAL TAX (TOP RATE 37%)" / "STATE TAX" / "JOCK TAX" / "AGENT (UP TO 3%)"]
STACKS: First, taxes. The top federal rate is thirty-seven percent. Then state tax.
FLASH: Okay, I live in one state.
STACKS: You play road games. You owe tax in those states too. They call it the jock tax.
[ON SCREEN: map of the country, little tax bills flying out of every away stadium (no logos).]
FLASH: They taxing me for VISITING?
STACKS: Every away game. Different state, different bill.
FLASH: So I gotta win AND pay?
STACKS: Win or lose, you pay.
STACKS: Then your agent. Up to three percent. On eight eighty-five, that's twenty-six thousand, five fifty.
[ON SCREEN: "3% x $885,000 = $26,550". The check shrinks again.]
FLASH: I ain't even bought nothing yet!
STACKS: That's the first mistake rookies make. They see the big number, not the number that hits the bank.
FLASH: So the check on TV is a lie?
STACKS: It's the truth before the bites.
[ON SCREEN: scoreboard "FLASH 0 — STACKS 1"]

### ROUND 2: THE TWIST (1:30)
[ON SCREEN: Stacks pulls out the study. Big text: "MORE MONEY DIDN'T PREVENT BANKRUPTCY"]
STACKS: Here's the crazy part. The study found it didn't matter how much they made, or how long they played.
[ON SCREEN: two bars, "SMALL CONTRACTS" and "BIG CONTRACTS", both rise to the same bankruptcy line. Flash's eyes go wide.]
FLASH: Wait. The guys with bigger contracts went broke too?
STACKS: Same rate. Money doesn't save you. Habits do.
FLASH: So a bigger bag just means a bigger hole?
STACKS: If the habits are bad, yeah.
FLASH: So what's a bad habit?
STACKS: Spending like the paycheck lasts forever. Buying stuff that costs money every month. And saying yes to every deal.
FLASH: That's... my whole plan.
STACKS: I know. Let's watch it.
[ON SCREEN: RE-HOOK "SO WHAT ARE THE HABITS?"]

### ROUND 3: FLASH'S ROOKIE YEAR (2:05)
[ON SCREEN: "MONTH 1" stamp, mansion. "MONTH 2" seven cars in a row. "MONTH 3" a guy in shades: "TRUST ME BRO, RESTAURANT DEAL".]
FLASH: Month one, mansion. Month two, a car for every day of the week. Month three, my boy's restaurant.
STACKS: What's the restaurant called?
FLASH: ...He ain't name it yet.
STACKS: What does it serve?
FLASH: Vibes.
STACKS: How much did you put in?
FLASH: Enough that he calls me "partner."
STACKS: Vibes ain't on a menu.
FLASH: It's a concept, bro. You wouldn't get it.
[ON SCREEN: restaurant sign falls off, "CLOSED". Counter dropping.]
STACKS: Every one of those keeps costing you. The mansion has bills. The cars have insurance. The restaurant has a guy named Vibes.
FLASH: I thought you buy it once and it's yours.
STACKS: You buy it once. You pay for it forever. Taxes, upkeep, gas, staff.
FLASH: The mansion got STAFF?
STACKS: Who you think cleans fourteen bathrooms?
[ON SCREEN: scoreboard "FLASH 0 — STACKS 2"]

### ROUND 4: THE GROUP CHAT FINDS OUT (2:50)
[ON SCREEN: Flash's phone explodes: "COUSIN'S COUSIN: big dawg!!" "GUY FROM PEE WEE: remember me?" "UNCLE: quick question"]
FLASH: Why my cousin got a cousin I never met?
[ON SCREEN: line of relatives out the door, a guy in a "COUSIN'S COUSIN" shirt waving.]
STACKS: So what's your move?
FLASH: Easy. I pick one number I'm cool never seeing again. That's a gift. Not a loan. When it's gone, it's gone. And no business deals in the group chat.
[ON SCREEN: Stacks's glasses slide down his nose.]
STACKS: ...That's actually the right answer.
FLASH: I know my family, bro. Love them. Not lending them nothing.
[ON SCREEN: scoreboard "FLASH 1 — STACKS 2". Flash spikes an imaginary football.]

### ROUND 5: MAMA FIRST (3:30)
[ON SCREEN: Flash hands his mom keys, she cries happy.]
FLASH: And I'm taking care of my mom. Don't even.
STACKS: That's the right move. One time. With a budget.
FLASH: A budget for my MOM?
STACKS: A budget so you can still take care of her in twenty years. Not just this year.
FLASH: ...Okay. That's deep.
FLASH: Scoreboard, bro.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 2". RE-HOOK "TIED. THEN THE LIGHTS GO OUT."]

### ROUND 6: THE LAST SNAP (3:55)
[ON SCREEN: stadium lights shut off one by one. "PAYCHECK: STOPPED" / "BILLS: STILL COMING"]
STACKS: Nobody knows when their last snap is. One hit and it's over. The paycheck stops. The mansion bill doesn't.
[ON SCREEN: quick cuts: 7 cars with "PAYMENT DUE" tags, the CLOSED restaurant, Flash on the curb.]
FLASH: So I'm thirty, retired, with seven cars and a closed restaurant?
[ON SCREEN: calendar flips fast: "AGE 25... 28... 30". Flash's bank balance shrinks each flip.]
STACKS: And a cousin's cousin.
FLASH: He's still in the group chat!
STACKS: This is the part nobody plans for. Most jobs, you work till you're sixty-something. Football can end in your twenties.
FLASH: So my retirement starts before my cousin's.
STACKS: And it has to last way longer.
FLASH: How much longer?
STACKS: If you retire at thirty and live to eighty, that's fifty years with no football check.
[ON SCREEN: "30 -> 80 = 50 YEARS" stamps across the screen.]
FLASH: Fifty years?! My mansion bill is gonna outlive my knees.

### ROUND 7: THE BUFFETT MOVE (4:35)
[ON SCREEN: card: "BUFFETT: ~$1M AT 30 • BILLIONAIRE AT 56 • ~99% OF HIS WEALTH CAME AFTER 50"]
STACKS: Warren Buffett had about a million by thirty. Billionaire at fifty-six. Almost all of it came after fifty.
FLASH: So he didn't have the biggest check?
STACKS: He had the longest time. That's the move.
[ON SCREEN: Stacks's plan: "LIVE ON PART OF IT • SAVE $200K/YR x 3 YRS = $600K". Small: "assumes 7% avg yearly, real returns go up and down"]
STACKS: I live like a normal dude, bank two hundred K a year for three years. Six hundred K. Broad market. Then I don't touch it.
FLASH: Broad market? Like a big grocery store?
STACKS: Kind of. Instead of betting on one company, you buy a tiny piece of hundreds of them at once. It's called an index fund.
[ON SCREEN: a shopping cart fills with hundreds of tiny company boxes (no real logos). Label: "INDEX FUND = A LITTLE OF EVERYTHING"]
FLASH: So if one company flops...
STACKS: You barely feel it. That's the point. No picking winners. No hot tips.
FLASH: What about my boy's crypto coin?
STACKS: Is it named after a dog?
FLASH: ...It's named after HIS dog.
[ON SCREEN: years race: "10 YRS LATER: $1,180,291" ... "AGE 56: $4,567,353"]
STACKS: By fifty-six, same age Buffett hit his first billion, I'm at four and a half million.
FLASH: From a ROOKIE check?
STACKS: From a rookie check and patience.
FLASH: Patience is boring.
STACKS: Patience is four and a half million dollars.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 3". RE-HOOK "THEN THE MARKET CRASHES..."]

### ROUND 8: THE CRASH TEST (5:30)
[ON SCREEN: sirens, red chart dives. Stacks's balance: "$600,000" -> "$258,000". Small: "example: a 57% drop, like 2008"]
FLASH (laughing): Yo! Your money's getting sacked! SELL!
STACKS: This happened for real. In 2008 the market fell about fifty-seven percent.
FLASH: So you lost three hundred forty-two K!
STACKS: On paper. I only lose it if I sell.
[ON SCREEN: calendar flips years: "2013: BACK TO THE OLD HIGH". Chart climbs.]
STACKS: By 2013 it was back. The people who panicked sold at the bottom. The people who sat still were fine.
FLASH: So sitting still... is a skill?
STACKS: Same as football. You don't quit the game because you're down at the half.
FLASH: Okay that one hit.
STACKS: That's why I keep cash on the side too. So I never have to sell when it's down.
[ON SCREEN: small "past results don't promise future results"]
[ON SCREEN: scoreboard "FLASH 2 — STACKS 4"]

### ROUND 9: THE WAITING TAX (6:25)
[ON SCREEN: Flash on a beach chair, sign: "I'LL INVEST WHEN I RETIRE"]
FLASH: Aight, your plan. But later. After I retire.
STACKS: Cool. Let's see what ten years of waiting costs.
[ON SCREEN: two bars race. "START NOW: $4,567,353" vs "WAIT 10 YEARS: $2,321,811"]
STACKS: Same six hundred K. Start now, four and a half million. Wait ten years, two point three.
[ON SCREEN: gap flashes red: "-$2,245,542"]
FLASH: Waiting cost me TWO MILLION?!
STACKS: Two million, two hundred forty-five thousand. For waiting.
FLASH: I could buy a whole other restaurant with that.
STACKS: Please don't.
STACKS: The last years do the heavy lifting. You only get them if you start early.
FLASH: But I'm young. I got time.
STACKS: That's exactly why. Young is the time. Every year you wait, you lose your best years of growth.
[ON SCREEN: RE-HOOK "SO CAN FLASH LIVE OFF IT?"]

### ROUND 10: THE CHECK THAT NEVER STOPS (7:10)
[ON SCREEN: Flash in a robe, feet up, remote in hand.]
FLASH: Four and a half million. So the paycheck never stops?
STACKS: There's a rule of thumb people use. Take out about four percent a year.
[ON SCREEN: "$4,567,353 x 4% = $182,694 / YEAR". Small: "a common guideline, not a promise"]
FLASH: A hundred eighty-two K a year. Every year. And I don't gotta get hit?
STACKS: And the pile keeps working while you spend.
FLASH: So I retire from football, but my money don't retire.
STACKS: ...That's a good way to say it.
FLASH: Put that on a shirt.
STACKS: And here's the real flex. Buffett's money kept growing while he lived in the same house for decades.
FLASH: The billionaire didn't get a mansion?
STACKS: He kept the same house he bought in 1958.
FLASH: Bro was RICH-rich and still had the starter home?
[ON SCREEN: scoreboard "FLASH 3 — STACKS 4"]

### ROUND 11: LIFE AFTER FOOTBALL (7:50)
[ON SCREEN: Flash in a headset, broadcast booth, then coaching kids.]
FLASH: Hold up. Buffett kept working his whole life. So I need a plan for after football too. Coach, broadcast, business. A real one.
STACKS: ...With a name.
FLASH: With a name! And a menu!
STACKS: Invest in your next career while you still got the check. That's smart.
[ON SCREEN: scoreboard "FLASH 4 — STACKS 4". RE-HOOK "TIED. LAST ROUND DECIDES IT."]

### ROUND 12: YOUR VERSION (8:30)
[ON SCREEN: the giant check shrinks to a phone screen: "$200 / MONTH". Text: "YOU, NOT A ROOKIE"]
STACKS: Tiebreaker. Most people watching aren't getting a rookie check. So say you put away two hundred dollars a month starting at twenty-two.
FLASH: Two hundred? That's one nice dinner.
[ON SCREEN: years race 22 -> 56: "AGE 56: ~$333,615". Small: "assumes 7% avg yearly"]
STACKS: By fifty-six, about three hundred thirty-three thousand dollars. Same habit as the rookie. Smaller check.
FLASH: So the habit is the whole thing.
STACKS: That was the point of the study. It was never the size of the check.
FLASH: So you don't need to make the league to do it.
STACKS: You just need to start. Two hundred, fifty, whatever you got. Then don't touch it.
[ON SCREEN: scoreboard "FLASH 4 — STACKS 5"]

### THE PAYOFF (9:20)
[ON SCREEN: checklist pops one at a time: "1. TAXES FIRST" / "2. GIFTS, NOT LOANS" / "3. LIVE ON PART, BANK THE REST" / "4. NO 'TRUST ME BRO' DEALS" / "5. DON'T SELL IN A CRASH" / "6. START NOW" / "7. PLAN FOR AFTER THE LAST SNAP"]
STACKS: So that's why players go broke, and why Buffett didn't. It's not the size of the check. It's what you do before the paycheck stops.
FLASH: And you still take care of your mom.
STACKS: And you still take care of your mom.
[ON SCREEN: split screen "FLASH: BROKE AT 30" vs "STACKS: $4.5M AT 56". Final "FLASH 4 — STACKS 5"]
FLASH: Four points though. I almost had you.
STACKS: You did good. Gifts not loans, mom first, a real plan after football. Those were real points.
FLASH: So I'm smart now?
STACKS: You're four-fifths smart.
STACKS: Almost don't pay the mansion bill.

### CLOSE (10:05)
[ON SCREEN: back to the giant rookie check + "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Fine print: "Study: NBER WP 21085 (2015). Not financial advice."]
FLASH (grabs camera): Subscribe before your cousin's cousin finds you.
STACKS: Same rookie check. Mansion or four and a half million? Tell us in the comments.
[ON SCREEN: 20-second end screen, Kai video as the "watch next" box.]

## Chapters (estimates, re-time after render)
00:00 $885K and still broke?
00:25 Same check, 12 rounds
00:40 The check isn't the check
01:30 The twist: bigger contracts didn't help
02:05 Flash's rookie year
02:50 The group chat finds out
03:30 Mama first
03:55 The last snap
04:35 The Buffett move
05:30 The crash test
06:25 The waiting tax
07:10 The check that never stops
07:50 Life after football
08:30 Your version: $200 a month
09:20 The 7 rules
10:05 Mansion or millions?

---

# SCRIPT E: LONG, Kai (11 min)
# Finance Bros Long-Form (11-MIN CUT): "If We Got Kai's Avengers Stream Money" ($500K Payday)

Replaces the 4-minute version. Same hook, same math, 5 new rounds.
Trend: "kai avengers" 848K monthly searches (vidIQ, Dec 18). Framing: WHAT IF Flash and Stacks were in his shoes. We never say what Kai made.

## Hook (hookscore.py, 84 STRONG, The Statistic)
"You get a $500,000 payday and lose about $200,000 before you spend a dollar. Why?"

## Rules
- "WHAT IF" tag on screen whenever $500K shows. Nobody knows Kai's real number.
- No Kai likeness, no Marvel/Avengers characters or logos. Names as text only. Nothing negative about Kai.
- No invented item prices. Taxes = "rough estimate, depends on your state". 7% = assumed average, real returns go up and down.
- Not financial advice. Clean language.
- 11 minutes only works if something changes on screen every 2-3 seconds and there's a re-hook about every 90 seconds. They're marked "RE-HOOK".

## Math (all checked)
- $500K payday, taxes rough estimate ~$200K -> ~$300K kept.
- Stacks: $15K fun, $30K emergency fund, $255K invested.
- $255K at 7%: 10 yrs $501,624 / 20 yrs $986,770 / 30 yrs $1,941,125.
- Wait 10 years to start (20 yrs of growth instead of 30): $1,941,125 - $986,770 = $954,355 less.
- Year-one growth on $255K at 7% = $17,850.
- Crash test: S&P 500 fell about 34% from Feb 19 to Mar 23, 2020, and hit a new high by Aug 18, 2020. $255K down 34% = $168,300 (on paper).
- 4% rule of thumb (a common guideline, not a promise): 4% of $1,941,125 = $77,645 a year.
- Viewer version: $1,000 bonus after taxes -> $50 fun, $100 emergency, $850 invested -> $1,672 in 10 yrs, $6,470 in 30 yrs.

## Script (~1,310 spoken words. At your render pace (~0.49s per word) ≈ 10:40 + 20s end screen = 11:00)

### COLD OPEN (0:00)
[ON SCREEN: sound hit. Flash on the couch, giant check slams into his hands: "$500,000" + tag "WHAT IF: KAI'S AVENGERS STREAM MONEY". Confetti.]
FLASH: Bro. If I had Kai's Avengers stream money? Say five hundred K?
STACKS: You get a five hundred thousand dollar payday and lose about two hundred thousand before you spend a dollar.
[ON SCREEN: a giant "UNCLE SAM" bubble pops into the stream chat: "-$200,000"]
FLASH: ...Who's taking my money?
[ON SCREEN: flash-forward tease, 1 second: Stacks's screen "$1,941,125" next to Flash's "$0". Then a red crash chart flashes. Freeze. Text "WHO'S RIGHT?"]
STACKS: And by the end, one of us is almost a millionaire twice. The other one's asking his mom for gas money.

### THE TURN (0:25)
[ON SCREEN: scoreboard "FLASH 0 — STACKS 0" + "SAME $500K • 12 ROUNDS"]
STACKS: Same check. You spend yours, I split mine. Twelve rounds. Scoreboard decides.
FLASH: Light work. Run it.

### ROUND 1: THE CHECK ISN'T THE CHECK (0:40)
[ON SCREEN: phone glowing. Text: "KAI x AVENGERS STREAM • DEC 12 • REAL NUMBER: NOT PUBLIC"]
FLASH: How much you think he really made off that?
STACKS: Nobody knows. He didn't post a number, so we're not making one up.
[ON SCREEN: check splits: "$500,000" -> "TAXES ~$200,000" (red) / "YOU KEEP ~$300,000" (green). Small: "rough estimate, depends on your state"]
STACKS: Big paydays get taxed hard. Federal, state, self-employment. Depending where you live, close to two hundred K gone.
FLASH: I didn't even buy nothing yet!
[ON SCREEN: a Lambo drives past, a tax bill chasing it.]
STACKS: Set it aside first, or the bill shows up after the Lambo does.
FLASH: How much should I set aside?
STACKS: Ask a tax pro, because it depends where you live. But don't touch it till they tell you.
FLASH: So the government is my first subscriber.
STACKS: And they never unsubscribe.
[ON SCREEN: scoreboard "FLASH 0 — STACKS 1"]

### ROUND 2: FLASH'S FIVE DAYS (1:25)
[ON SCREEN: "DAY 1" stamp. Flash in a Lambo pulling up to the stream house.]
FLASH: Day one. Lambo. Gotta pull up right.
STACKS: You can't even drive stick.
FLASH: It's automatic, bro. It's the future.
[ON SCREEN: "DAY 2" stamp. Chains raining on a crowd.]
FLASH: Day two. Chains for the whole chat.
STACKS: The whole chat? That's thousands of people.
FLASH: And every one of them is gonna clip it.
[ON SCREEN: "DAY 3" stamp. Mansion party, DJ, lights.]
FLASH: Day three. Party at the mansion. Rented. I'm not crazy.
STACKS: Who's cleaning up?
FLASH: Day four me. That's his problem.
[ON SCREEN: "DAY 4" stamp. Flash's mom holding a new house key, crying happy.]
FLASH: Day four. Bought my mom something nice.
FLASH: She cried, bro. Happy tears.
STACKS: Okay, that one I respect.
[ON SCREEN: "DAY 5" stamp. Counter slams to "$0". Crickets. Flash holding an empty wallet, a moth flies out.]
FLASH: Day five... who took my money?
STACKS: You did. Four days in a row.
FLASH: Nah, somebody hacked me.
STACKS: The hacker was you, with a Lambo.
[ON SCREEN: RE-HOOK text "BUT FLASH ISN'T DONE..."]

### ROUND 3: THE CAR PROBLEM (2:10)
[ON SCREEN: the Lambo, a "VALUE" meter dropping as the odometer ticks.]
STACKS: And the Lambo? Worth less the second you drive it off the lot.
FLASH: Nah, cars go UP.
STACKS: A few rare ones. Yours is going to the gas station.
[ON SCREEN: Flash's chain slowly turning green.]
FLASH: ...Why is my neck green again?
STACKS: Because you bought stuff that loses value with money that could've made money.
FLASH: So everything I bought is shrinking?
STACKS: Except the stuff for your mom. That one's priceless.
[ON SCREEN: two arrows. Lambo arrow pointing DOWN, "INVESTED" arrow pointing UP.]
[ON SCREEN: scoreboard "FLASH 0 — STACKS 2"]

### ROUND 4: THE GROUP CHAT FINDS OUT (2:45)
[ON SCREEN: Flash's phone explodes with notifications. "COUSIN TAY: bro u up?" "UNCLE RON: long time no see!!" "GUY FROM 5TH GRADE: remember me?"]
FLASH: Why is everybody texting me?
STACKS: Word got out. Now you got forty new best friends.
FLASH: Cousin Tay needs a loan for a "business."
STACKS: What's the business?
FLASH: He said it's "a vibe."
[ON SCREEN: Tay's business plan on a napkin: "VIBE".]
STACKS: So what do you do?
FLASH: Easy. Pick a number I'm cool never seeing again. That's a gift, not a loan. When it's gone, it's gone.
[ON SCREEN: Stacks's glasses slide down. Long pause.]
STACKS: ...That's actually the right answer.
FLASH: I KNOW my family, bro.
[ON SCREEN: scoreboard "FLASH 1 — STACKS 2". Flash dancing.]

### ROUND 5: FUN MONEY (3:30)
[ON SCREEN: Flash pokes Stacks's glasses. Noodle cup appears over Stacks's head.]
FLASH: Okay, Mr. Spreadsheet. What do YOU do? Put it all in a jar and eat noodles?
STACKS: No. First slice is fun money.
[ON SCREEN: "$300,000" pie, a 5% slice glows: "FUN MONEY $15,000"]
[ON SCREEN: Flash's eyes turn into dollar signs.]
FLASH: Fifteen K? To just... spend?
STACKS: No guilt. If you never enjoy any of it, you quit the plan.
FLASH: So I was RIGHT about treating yourself.
STACKS: ...You were right about fifteen K of it.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 2". RE-HOOK text "TIED. IT'S ABOUT TO GET UGLY."]

### ROUND 6: THE BORING SLICE (4:10)
[ON SCREEN: second slice: "EMERGENCY FUND $30,000"]
STACKS: Next, thirty K sits in savings. Bills for months if streams dry up.
FLASH: Streams don't dry up.
STACKS: Everything dries up sometimes. Sponsors leave. Views drop. Life happens.
STACKS: Ask anybody whose platform changed the rules overnight.
[ON SCREEN: Flash's phone screen: "STREAM OFFLINE". Flash gasps.]
FLASH: Don't speak that into existence.
STACKS: Thirty K covers your bills for months. No panic, no selling, no asking your cousin for money.
FLASH: My cousin would never give me money.
STACKS: Exactly. So you give it to yourself first.
STACKS: That's why the thirty K exists. So you never have to sell your investments at the worst time.
FLASH: Boring.
STACKS: Think of it like a spare tire. You don't want to use it. But the day you need it, you're glad it's there.
FLASH: My spare tire is a Lambo.
STACKS: Your spare tire is on fire.
STACKS: Boring is the point. Boring is what lets you sleep.

### ROUND 7: THE BIG MOVE (4:45)
[ON SCREEN: last slice: "INVESTED $255,000". Small: "assumes 7% avg yearly, real returns go up and down"]
STACKS: The rest, two fifty-five, gets invested. Broad market. Then I leave it alone.
FLASH: And do what?
STACKS: Nothing.
FLASH: Nothing?
STACKS: Nothing. No checking it every hour. No chasing whatever's hot this week. It just sits there and grows.
FLASH: That's the most boring thing I ever heard.
STACKS: Watch.
[ON SCREEN: years fly by. "YEAR 10: $501,624"]
STACKS: Ten years. Five hundred and one K.
FLASH: Wait. That's the whole check back.
STACKS: Taxes took two hundred. Time gave it back.
[ON SCREEN: "YEAR 20: $986,770" ... "YEAR 30: $1,941,125"]
STACKS: Thirty years, almost two million.
FLASH: From one stream?!
STACKS: From one stream and doing nothing on purpose.
[ON SCREEN: scoreboard "FLASH 2 — STACKS 3". RE-HOOK text "THEN THE MARKET CRASHES..."]

### ROUND 8: THE CRASH TEST (5:35)
[ON SCREEN: sirens. Red chart dives. Stacks's balance drops "$255,000" -> "$168,300". Small: "example: a 34% drop, like early 2020"]
FLASH (laughing): Yo! Your money's melting! Sell! SELL!
STACKS: This happened for real. In 2020 the market dropped about a third in about a month.
FLASH: So you lost eighty-seven K!
STACKS: On paper. I only lose it if I sell.
[ON SCREEN: calendar flips. "AUG 2020: NEW HIGH". Chart climbs back up.]
STACKS: About five months later it was back to a new high. The people who panicked sold at the bottom. The people who did nothing were fine.
FLASH: Bro, if I saw my money drop eighty-seven K, I'd be screaming in the chat.
STACKS: That's why I don't check it every day. I check it like once a year.
FLASH: Once a YEAR? I check my phone every four seconds.
FLASH: So doing nothing is... a skill?
STACKS: The hardest one. That's why the emergency fund matters. I never had to touch this.
FLASH: I would've sold at the bottom, bought a chain with what's left, and called it a hedge.
STACKS: That's not a hedge. That's a necklace.
[ON SCREEN: small "past results don't promise future results"]
[ON SCREEN: scoreboard "FLASH 2 — STACKS 4"]

### ROUND 9: THE WAITING TAX (6:25)
[ON SCREEN: Flash on a beach chair. "I'll invest when I'm older" sign.]
FLASH: Aight, I'll do your boring plan. Just not now. In like ten years.
STACKS: Cool. Let's see what waiting costs.
[ON SCREEN: two bars race. "START NOW: $1,941,125" vs "WAIT 10 YEARS: $986,770"]
STACKS: Same two fifty-five. Start now, almost two million. Wait ten years, under one million.
[ON SCREEN: gap flashes red: "-$954,355"]
FLASH: Waiting cost me NINE HUNDRED FIFTY K?!
STACKS: For doing nothing the wrong way.
FLASH: Bro, I did nothing the wrong way?!
STACKS: The last ten years do the heavy lifting. You only get them if you start early.
FLASH: So every year I wait...
STACKS: ...costs you more than the last one. Time is the ingredient you can't buy back.
[ON SCREEN: RE-HOOK text "SO CAN FLASH QUIT HIS JOB?"]

### ROUND 10: LIVING OFF IT (7:15)
[ON SCREEN: Flash in a robe, feet up, remote in hand.]
FLASH: Okay. Two million. So I never work again?
STACKS: There's a rule of thumb people use. Take out about four percent a year.
[ON SCREEN: "$1,941,125 x 4% = $77,645 / YEAR". Small: "a common guideline, not a promise"]
FLASH: Seventy-seven K a year... for doing NOTHING?
STACKS: And the pile keeps working while you spend.
FLASH: Hold on. Even year one, what does two fifty-five make?
[ON SCREEN: "YEAR 1 GROWTH: ~$17,850"]
STACKS: About seventeen K, if it averages seven percent.
FLASH: Seventeen K for sitting there?
STACKS: For sitting there. And it gets bigger every year, because the growth starts growing too.
FLASH: The money is having kids.
STACKS: ...Basically.
FLASH: So the money gets a job and I get the day off.
STACKS: ...Okay that's a good way to say it.
[ON SCREEN: scoreboard "FLASH 3 — STACKS 4"]

### ROUND 11: STACKS GETS EXPOSED (8:00)
[ON SCREEN: Flash stands up on the couch, pointing. Dramatic zoom.]
FLASH: Hold on. Hold on. You said "invest it and do nothing." But he made that money STREAMING.
STACKS: ...Yeah.
FLASH: So the real money machine ain't the check. It's the stream.
[ON SCREEN: Stacks freezes, glasses slide down his nose.]
STACKS: ...Okay. That's actually smart.
[ON SCREEN: Flash's dream: new mic, ring lights, "EDITOR" name tag.]
FLASH: So I'd put some back into the channel. Better setup, editor, bigger guests.
STACKS: Investing in yourself. Fine. If it makes more money than it costs.
FLASH: Scoreboard, bro.
STACKS: Some of it. Not all of it. If the channel flops, you still got the two fifty-five working.
FLASH: So invest in yourself AND the market.
STACKS: Both. That's how you win either way.
[ON SCREEN: scoreboard "FLASH 4 — STACKS 4". RE-HOOK text "TIED. LAST ROUND DECIDES IT."]

### ROUND 12: YOUR VERSION (8:45)
[ON SCREEN: the giant check shrinks into a small one: "$1,000". Text: "YOU, NOT KAI"]
STACKS: Tiebreaker. Most people watching aren't getting five hundred K. So say you get a thousand-dollar bonus after taxes.
FLASH: Same rules?
STACKS: Same rules, smaller numbers.
[ON SCREEN: pie: "FUN $50" / "EMERGENCY $100" / "INVESTED $850"]
STACKS: Fifty fun. A hundred to savings. Eight fifty invested.
FLASH: Fifty dollars of fun? That's one pizza.
STACKS: A good pizza. Guilt free.
FLASH: Eight fifty don't do nothing.
[ON SCREEN: "10 YEARS: $1,672" ... "30 YEARS: $6,470". Small: "assumes 7% avg yearly"]
STACKS: Ten years, about sixteen seventy. Thirty years, about sixty-four seventy. From one bonus.
FLASH: And if I do it every time I get a bonus?
STACKS: Now you're thinking like me.
FLASH: Don't say that.
STACKS: And that's the real secret. It's not one big check. It's the same boring move, over and over, for years.
[ON SCREEN: scoreboard "FLASH 4 — STACKS 5"]

### THE PAYOFF (9:35)
[ON SCREEN: checklist pops one line at a time: "1. TAXES FIRST" / "2. GIFTS, NOT LOANS" / "3. FUN SLICE" / "4. SAFETY NET" / "5. INVEST THE REST" / "6. DON'T PANIC IN A CRASH" / "7. START NOW" / "8. INVEST IN YOURSELF"]
STACKS: So that's the answer to the two hundred K question. Taxes first. Gifts, not loans. Fun slice. Safety net. Invest the rest. Don't panic. Start now.
FLASH: And invest in yourself. That one's mine.
[ON SCREEN: split screen. "FLASH: DAY 5 = $0" vs "STACKS: YEAR 30 = ~$1.94 MILLION". Final score "FLASH 4 — STACKS 5"]
STACKS: Same five hundred K. You: broke by day five. Me: almost two million.
FLASH: Four points, though. I almost had you.
STACKS: You earned them. Gifts not loans, fun money, investing in the channel. Real points.
FLASH: So next time I win.
STACKS: Next time, bring a budget.
STACKS: Almost don't pay the bills.

### CLOSE (10:20)
[ON SCREEN: back to the couch, giant check. "SUBSCRIBE" button + "NEW MONEY FIGHT EVERY DAY". Fine print: "What if. Nobody knows what Kai actually made. Not financial advice."]
FLASH (grabs camera): Subscribe so you don't end up broke by day five.
STACKS: Five hundred K. Lambo or two million? Tell us in the comments.
[ON SCREEN: end screen, 20 seconds, with the NFL video as the "watch next" box.]

## Chapters (estimates, re-time after render)
00:00 $500K... gone?
00:25 Same check, 12 rounds
00:40 The check isn't the check
01:25 Flash's five days
02:10 The car problem
02:45 The group chat finds out
03:30 Fun money
04:10 The boring slice
04:45 The big move
05:35 The crash test
06:25 The waiting tax
07:15 Living off it
08:00 Stacks gets exposed
08:45 Your version: $1,000
09:35 The 8 rules
10:20 Lambo or two million?
