# PASTE THIS WHOLE FILE INTO THE TERMINAL (FinanceBros folder)
# QUEUE v3: replaces the double-down, batch 2 and crash/hold files. Matches the Fake Rich winner (1.2K views, 53% stayed).

## Instructions for terminal Claude
0. Add to CLAUDE.md: "WINNING RECIPE: relatable/emotional topic + Flash's first line is a 'You...' CALL-OUT with a money number, said OVER the action + spending in 2s + Stacks twist by 0:05 + number grows + scoreboard + loop back to frame 1. Never cut the hook line (test: cutting it dropped stayed-to-watch from 51% to 25%)."
1. First, tell me which of these are ALREADY rendered. For an already-rendered Short whose first line changed, re-record ONLY Flash's first line (voice + caption) and re-export. Don't rebuild the rest.
2. Then render the rest in this order: crash-hold, same-salary, tax-refund, car-payment, ten-a-day, start-early.
3. Every Short: template = fake_rich_short_1080.mp4. 1080x1920, ~20s, end card at 0:18 "NEW MONEY FIGHT EVERY DAY". Fine print on a dark box. Final number pops (bounce + gold flash + cha-ching). No caption over money numbers, nothing at the very top edge, no logos.
4. Run tools/shortcheck.py on each script first. After each: ffprobe + screenshots at 0:00, 0:04, 0:14. Do NOT upload.

---

# SCRIPT: finance-bros-short-crash-hold
```
TITLE: Why Panic Selling Costs You $3,400
COVER: SELL OR HOLD?
POST: daily slot, same time every day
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
[0:14] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$10,000 INVESTED → CRASH -34%" vs "SELL: $6,600 / WAIT: $10,000+".
STACKS: Same ten thousand. Sell and lose thirty-four hundred, or wait?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-same-salary
```
TITLE: Why Your Paycheck Is Gone by Friday
COVER: WHO GOT RICH?
POST: daily slot, same time every day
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
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$4,000/MONTH" vs "$86,542".
STACKS: Same four thousand a month. Zero, or eighty-six K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-tax-refund
```
TITLE: Why Your Tax Refund Keeps You Broke
COVER: WHO WON?
POST: daily slot, same time every day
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
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$3,000 REFUND" vs "+$660 A YEAR".
STACKS: Same three thousand dollar refund. TV, or six sixty a year?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-car-payment
```
TITLE: Why Your Car Payment Keeps You Broke
COVER: WHO WON?
POST: daily slot, same time every day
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
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$600/MONTH" vs "$53,497".
STACKS: Same six hundred a month. New car, or fifty-three K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-ten-a-day
```
TITLE: Why $10 a Day Is Keeping You Broke
COVER: COFFEE MONEY?
POST: daily slot, same time every day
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
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$10 A DAY" vs "$51,925".
STACKS: Same ten dollars a day. Snacks, or fifty-two K?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```

# SCRIPT: finance-bros-short-start-early
```
TITLE: Why Waiting to Invest Costs You $229K
COVER: WHO WAITED?
POST: daily slot, same time every day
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
[0:13] ON SCREEN: zoom punch, big "FLASH 0 — STACKS 1" slams across the full width, sound hit. Old Flash's jaw drops.
[0:15] ON SCREEN: hard cut back to the opening frame "$100/MONTH" vs "$438,643".
STACKS: Same hundred a month. Start now, or start later?
[0:18] ON SCREEN: END CARD (2s, no voice): Flash and Stacks pointing at a big bouncing "SUBSCRIBE" + "NEW MONEY FIGHT EVERY DAY". Cha-ching. Last frame matches frame 1. Ends ~0:20.
```
