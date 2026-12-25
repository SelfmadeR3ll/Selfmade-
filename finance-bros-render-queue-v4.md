# PASTE THIS WHOLE FILE INTO THE TERMINAL (FinanceBros folder)
# QUEUE v4: replaces v3 and the single ten-best-days / AI files. Adds the ENGAGEMENT RULES to the template.

## Instructions for terminal Claude
0. Add to CLAUDE.md (permanent, every Short):
   ENGAGEMENT RULES:
   a) Loop beat (~0:15 to end card): big bottom-third "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Never over money numbers.
   b) Under the "FLASH 0 — STACKS 1" slam: running "SEASON 1: FLASH x — STACKS y" that ticks up. Keep a file season_score.json with the episode list and score. Episode numbers are in each script's POST line.
   c) Number races show ONLY verified numbers: no invented year-by-year amounts. Count straight to the verified final.
1. ALREADY RENDERED (same-salary = ep 1, ten-best-days = ep 2): don't rebuild. Patch overlays only:
   - same-salary: re-record Flash's first line (new line in script), fix race so year 10 = exactly $86,542, add season score + engagement text.
   - ten-best-days: remove race year labels and in-between amounts, add season score + engagement text.
2. Then render in episode order: ai-100-a-day (3), crash-hold (4), tax-refund (5), car-payment (6), ten-a-day (7), start-early (8).
3. Every Short: template = fake_rich_short_1080.mp4, 1080x1920, ~20s, end card at 0:18 "NEW MONEY FIGHT EVERY DAY". Fine print on a dark box, final number pops, nothing at the very top edge, no logos.
4. Run tools/shortcheck.py first. After each: ffprobe + screenshots at 0:00, 0:04, 0:14, 0:16. Do NOT upload.

---

# SCRIPT: finance-bros-short-same-salary
```
TITLE: Why Your Paycheck Is Gone by Friday
COVER: WHO GOT RICH?
POST: daily slot, same time every day. SEASON 1 EPISODE 1 (post in episode order so the season score is right)
FORMAT: winning format (Fake Rich Short: 51.4% stayed to watch)

[0:00] ON SCREEN: HUGE "$4,000/MONTH" fills the top third + "SAME PAY. 2 BROS.". Two paychecks slam down, cash flying, sound hit.
FLASH (to camera): You make four thousand dollars a month and still have zero by Friday?
[0:02] ON SCREEN: 3 hard cuts, 0.6s each: rent, new phone, food delivery bags. Flash's bank: red "$0 LEFT".
FLASH: Rent. Phone. Food. Zero.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks. $500 slides off his paycheck into a jar: "INVEST $500 FIRST". Glasses flash.
STACKS: Same four K. Five hundred goes first. Automatic.
[0:07] ON SCREEN: years race 1 to 10, number races to "$86,542". Small: "assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: Ten years. About eighty-six K.
[0:10] ON SCREEN: Flash checks his paycheck, then Stacks's, flipping them back and forth.
FLASH: Wait, we make the SAME money!
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 0" → "STACKS 1" (episode 1). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$4,000/MONTH" vs "$86,542". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same four thousand a month. Zero, or eighty-six K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-ten-best-days
```
TITLE: Why Missing 10 Days Cost $35,000
COVER: IN OR OUT?
POST: daily slot, same time every day. SEASON 1 EPISODE 2 (post in episode order so the season score is right)
FORMAT: winning recipe (call-out hook + same money + twist by 0:05 + loop)
TOPIC: short-term (jumping in and out) vs long-term (staying invested)
HOOK (hookscore.py 71, The Statistic): a tiny cause (10 days) + a painful cost ($35,000) + a question the viewer can't answer.
SOURCE: J.P. Morgan Asset Management, S&P 500 Jan 2003 - Dec 2022: $10,000 fully invested = $64,844; missed the 10 best days = $29,708 (difference $35,136). Same source: 7 of the 10 best days came within 2 weeks of the 10 worst days.

[0:00] ON SCREEN: HUGE "-$35,000" fills the top third + "MISSED 10 DAYS?". Flash and Stacks each slam $10,000 into a jar, a calendar explodes with 20 years of pages flying, sound hit. Flash talks OVER the action.
FLASH (to camera): You miss ten days in twenty years and lose thirty-five thousand? Which ten days?
[0:03] ON SCREEN: Flash yanks his money OUT of the jar ("SCARY DAY!"), shoves it back IN ("SAFE NOW!"), out, in. A chart behind him jumps up while his money is out.
FLASH: Out. In. Out.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks asleep on the couch, jar untouched, sign "NEVER SOLD". Glasses flash.
STACKS: Same ten K. I never left.
[0:06] ON SCREEN: two jars race "2003 → 2022" (NO year labels, NO in-between amounts, count straight to the verified finals). Stacks: "$64,844". Flash: "$29,708". Fine print on a dark box: "S&P 500, Jan 2003 - Dec 2022, J.P. Morgan Asset Management. Past results don't guarantee future results. Not financial advice."
STACKS: Me, sixty-four K. Flash, twenty-nine.
[0:09] ON SCREEN: calendar shows the "WORST DAYS" in red, and right next to them the "BEST DAYS" in green. Flash's money is out on every green day.
STACKS: Best days come right after the worst. He was out.
[0:12] ON SCREEN: Flash staring at the calendar, eye twitching.
FLASH: I sold right before the GOOD part?
[0:14] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 1" → "STACKS 2" (episode 2). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "-$35,000 / MISSED 10 DAYS?" vs "STAYED IN: $64,844". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Ten days. Thirty-five thousand. Jump out, or stay in?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-ai-100-a-day
```
TITLE: Why AI Won't Make You $100 a Day
COVER: SCAM OR RAISE?
POST: daily slot, same time every day. SEASON 1 EPISODE 3 (post in episode order so the season score is right)
FORMAT: winning recipe (call-out hook + same tool, two results + twist by 0:05 + loop)
HOOK (hookscore.py 74 STRONG, The Question): same tool, two bros, a loss and a gain, then "How?"
RULES: $997 course and $5,000 raise are EXAMPLES, labeled on screen. No real AI brand logos or names, no real course or person. We don't say AI can't help you earn; we say get-rich-quick courses aren't the way.

[0:00] ON SCREEN: HUGE "-$997 vs +$5,000" fills the top third + "SAME AI. 2 BROS.". Both bros slam open laptops, a glowing robot icon pops on each screen, cash flying, sound hit. Flash talks OVER the action.
FLASH (to camera): You and your boy use AI. You lose nine ninety-seven. He gets a five thousand dollar raise. How?
[0:03] ON SCREEN: Flash clicks a flashy ad "AI PASSIVE INCOME: $100/DAY WHILE YOU SLEEP!" Card swipe "-$997". Flash asleep on the keyboard. His bank: "$0".
FLASH: Hundred a day? Sign me up!
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks at his laptop, free AI chat open, typing "Fix my resume" then "Practice interview questions". Glasses flash.
STACKS: Same AI. I used it to fix my resume.
[0:07] ON SCREEN: Stacks in an interview, nailing it. Offer letter slams down: "RAISE: +$5,000/YEAR". Fine print on a dark box: "Example only. Results vary. Not financial advice."
STACKS: Five K more a year.
[0:10] ON SCREEN: Flash wakes up, wipes drool, checks his course dashboard: "EARNINGS: $0.00". A tumbleweed rolls past.
FLASH: Zero?!
[0:12] ON SCREEN: text slams: "AI DOESN'T PAY YOU. IT MAKES YOU WORTH MORE."
STACKS: AI won't pay you. It gets you paid.
[0:14] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 2" → "STACKS 3" (episode 3). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "-$997 vs +$5,000 / SAME AI. 2 BROS.". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same AI. Lose nine ninety-seven, or raise?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-crash-hold
```
TITLE: Why Panic Selling Costs You $3,400
COVER: SELL OR HOLD?
POST: daily slot, same time every day. SEASON 1 EPISODE 4 (post in episode order so the season score is right)
FORMAT: winning format WITH the "You..." hook line (bonus test without it: 25% stayed vs 51% with it)
TOPIC: short-term (panic selling) vs long-term (holding)
HOOK (hookscore.py 64, The Statistic; old hook scored 43): the choice and the $3,400 cost are in the first line, the answer is not.

[0:00] ON SCREEN: HUGE "$10,000 INVESTED" fills the top third + "→ CRASH -34%". Two cash stacks slam into two jars as a red arrow dives through the frame, sound hit. Flash talks OVER the action.
FLASH (to camera): You and your boy invest ten thousand dollars. It crashes. Sell and lose thirty-four hundred, or wait?
[0:03] ON SCREEN: Flash's jar drains to "$6,600". He slams a giant red "SELL" button. Receipt prints: "LOSS: -$3,400".
FLASH: SELL!
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks, calm, eating cereal. Big green "HOLD" stamp on his jar. Glasses flash.
STACKS: Same crash. I wait.
[0:06] ON SCREEN: calendar flips fast "MAR 2020 → AUG 2020". Stacks's jar refills past "$10,000: NEW HIGH". Flash's jar frozen at "$6,600 SOLD". Fine print on a dark box: "2020 example: the market fell about 34%, then hit a new high by Aug 2020. Past results don't guarantee future results. Not financial advice."
STACKS: Five months later? Back to a new high.
[0:09] ON SCREEN: Flash stares at his "-$3,400" receipt. It crumbles to dust in his hand.
FLASH: I lost thirty-four hundred for NOTHING?
[0:12] ON SCREEN: Stacks shrugs, spoon in mouth. Text pops: "THE LOSS IS REAL WHEN YOU SELL".
STACKS: You only lock in the loss when you sell.
[0:14] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 3" → "STACKS 4" (episode 4). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$10,000 INVESTED → CRASH -34%" vs "SELL: $6,600 / WAIT: $10,000+". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same ten thousand. Sell and lose thirty-four hundred, or wait?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-tax-refund
```
TITLE: Why Your Tax Refund Keeps You Broke
COVER: WHO WON?
POST: daily slot, same time every day. SEASON 1 EPISODE 5 (post in episode order so the season score is right)
FORMAT: winning format (Fake Rich Short: 51.4% stayed to watch)

[0:00] ON SCREEN: HUGE "$3,000 REFUND" fills the top third + "SAME REFUND. 2 BROS.". Two refund checks slam down, cash flying, sound hit.
FLASH (to camera): You blow your whole three thousand dollar tax refund in a week?
[0:02] ON SCREEN: Flash drags in a giant TV (no logo), sunglasses on. Price tag: "$3,000".
FLASH: Big TV. Let's go!
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks. A credit card bill "OWED: $3,000 @ 22%" gets stamped "PAID OFF". Glasses flash.
STACKS: Same refund. I paid off my card.
[0:07] ON SCREEN: "$3,000 x 22% = $660 A YEAR IN INTEREST... GONE". Small: "example card rate. Not financial advice."
STACKS: That card was costing me six hundred sixty a year.
[0:10] ON SCREEN: Flash's card bill slides under his new TV. "STILL OWED: $3,000 @ 22%". The TV screen flickers.
FLASH: Wait... I still owe my card?
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 4" → "STACKS 5" (episode 5). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$3,000 REFUND" vs "+$660 A YEAR". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same three thousand dollar refund. TV, or six sixty a year?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-car-payment
```
TITLE: Why Your Car Payment Keeps You Broke
COVER: WHO WON?
POST: daily slot, same time every day. SEASON 1 EPISODE 6 (post in episode order so the season score is right)
FORMAT: winning format (same money, two results)

[0:00] ON SCREEN: HUGE "$600/MONTH" fills the top third + "SAME MONEY. 2 BROS.". Flash slams keys on a shiny new car (no logo), Stacks next to a dusty old sedan, cash flying, sound hit.
FLASH (to camera): You pay six hundred dollars a month for a car that loses value every day?
[0:02] ON SCREEN: Flash in the shiny car. Payment slip pops up: "$600 x 72 MONTHS". Flash grinning.
FLASH: New whip. Six years of payments.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks. He pays cash for the old sedan, then $600 drops into a jar labeled "INVESTED". Glasses flash.
STACKS: Same six hundred. Old car, paid cash. I invest the six hundred.
[0:07] ON SCREEN: years race 1 to 6, number races to "$53,497". Small: "assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: Six years. About fifty-three K.
[0:10] ON SCREEN: Flash's car, now dented and old, final payment stamp "PAID: $43,200". The car's bumper falls off.
FLASH: I paid forty-three K for THIS?
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 5" → "STACKS 6" (episode 6). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$600/MONTH" vs "$53,497". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same six hundred a month. New car, or fifty-three K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-ten-a-day
```
TITLE: Why $10 a Day Is Keeping You Broke
COVER: COFFEE MONEY?
POST: daily slot, same time every day. SEASON 1 EPISODE 7 (post in episode order so the season score is right)
FORMAT: winning format (same money, two results)

[0:00] ON SCREEN: HUGE "$10 A DAY" fills the top third + "SAME $10. 2 BROS.". Two $10 bills slam down in front of Flash and Stacks, cash flying, sound hit.
FLASH (to camera): You spend ten dollars a day on snacks and think it's nothing?
[0:02] ON SCREEN: 3 hard cuts, 0.6s each: fancy coffee, energy drink, snack bag. Receipt piles up: "$300/MONTH". Flash's bank: red "$0".
FLASH: Coffee. Drink. Snacks. Every day.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks. A coffee cup turns into a jar labeled "INVEST $300/MO". Glasses flash.
STACKS: Same ten a day. I invest it. About three hundred a month.
[0:07] ON SCREEN: years race 1 to 10, number races to "$51,925". Small: "about $300/month, assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: Ten years. About fifty-two K.
[0:10] ON SCREEN: Flash holding an empty coffee cup, staring into it. A single drop falls out.
FLASH: Fifty-two K? From COFFEE money?
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 6" → "STACKS 7" (episode 7). Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$10 A DAY" vs "$51,925". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same ten dollars a day. Snacks, or fifty-two K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-start-early
```
TITLE: Why Waiting to Invest Costs You $229K
COVER: WHO WAITED?
POST: daily slot, same time every day. SEASON 1 EPISODE 8 (post in episode order so the season score is right)
FORMAT: winning format (same money, two results)

[0:00] ON SCREEN: HUGE "$100/MONTH" fills the top third + "SAME $100. 2 BROS.". Two $100 bills slam down, birthday cake with "18" candles, cash flying, sound hit.
FLASH (to camera): You think you're too young to invest a hundred dollars a month?
[0:02] ON SCREEN: Flash waves it off, playing video games. Calendar flips fast: "18... 22... 28". Flash still on the couch.
FLASH: I'll start later, bro.
[0:04] ON SCREEN: TWIST. Whip-pan to Stacks at 18. $100 drops into a jar labeled "INVESTED AT 18". Glasses flash.
STACKS: Same hundred. I start now. Flash starts at twenty-eight.
[0:07] ON SCREEN: two jars race to age 65. Stacks: "$438,643". Flash: "$209,654". Small: "assumes 7% avg yearly, real returns go up and down. Not financial advice."
STACKS: At sixty-five: me, four thirty-eight K. Flash, two oh nine.
[0:10] ON SCREEN: old Flash with a cane and grey hair, squinting at Stacks's bigger jar.
FLASH: Ten years late cost me HOW much?
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Right under it, smaller, the SEASON SCORE ticks up: "SEASON 1: FLASH 0 — STACKS 7" → "STACKS 8" (episode 8). Old Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$100/MONTH" vs "$438,643". ENGAGEMENT (bottom third, never over the money numbers): big "COMMENT: FLASH or STACKS? 👇" + smaller "TAG YOUR FLASH 😂". Both stay up until the end card.
STACKS: Same hundred a month. Start now, or start later?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```
