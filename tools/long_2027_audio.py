"""Fetch and tighten the voice lines for the first long video (Flash = Andre, Stacks = Sterling, Higgsfield seed_audio).
python -I scripts/long_2027_audio.py <ROOT>   Long form is spoken a little slower than Shorts (atempo 1.06)."""
import sys, os, wave, array, subprocess, urllib.request
ROOT = sys.argv[1]
D = f"{ROOT}/audio/long_2027"
SR, STEP, TEMPO = 48000, 480, 1.06
JOBS = {
    1: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_77f4ea94-e553-42ea-be0c-deb84ca33455.wav",
    2: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_990234df-6db7-45cd-90e5-5fe0f6ced902.wav",
    3: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_5a316306-2e56-44bb-9031-8940dbfc58c8.wav",
    4: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_9c0d98dd-2e2f-4157-ac1e-092ec1a5cbe1.wav",
    5: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_146713a4-6bf2-46d2-9698-904ea7ef25bd.wav",
    6: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_5bf0f480-3a4f-4832-976e-90b564f64951.wav",
    7: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_6ad7e74d-6a8a-4959-b04d-1daeb339e812.wav",
    8: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190223_e807354a-6447-48bd-8df6-b2efaba76c41.wav",
    9: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_4b9cce4b-9952-4f8c-b4d1-85d42b5e26a5.wav",
    10: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_5e88cfc2-6fb6-41f4-baa2-4f92d18463e6.wav",
    11: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_4210210b-9321-4ed1-8b59-9e3496e5615c.wav",
    12: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_6cf35b68-62d5-4ba0-b5e9-1892f300c16c.wav",
    13: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190343_42111bd9-31cc-4c85-8fac-fa14c31d9c8d.wav",
    14: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190343_3c970fbf-5449-4b49-bdd4-46d92d59db3f.wav",
    15: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_7bd659b3-cc38-43a2-a834-d7d5d28c830b.wav",
    16: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190342_78803dbe-b079-4bc6-933e-692f7846d70a.wav",
    17: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_5d75ae62-edf5-4a74-be5e-b2aac4fb4e5b.wav",
    18: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_b707ebad-b4d3-4c6b-bfa9-3b8b69af2b60.wav",
    19: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_ab6653f0-2224-4eae-b1e2-43aec542828d.wav",
    20: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_0fb3dc57-ad05-4eb5-b2b1-ea7d49e8436e.wav",
    21: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_294d65f2-561d-4ff8-80b2-19eeb27cc976.wav",
    22: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190434_f8398d15-9afe-4400-a8a3-4486525a6a0a.wav",
    23: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_bacc994e-ca18-4e19-b18e-67210fc8a050.wav",
    24: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190433_ce559cc3-33a6-4619-bec7-ef78d637edb3.wav",
    25: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190542_471f7f8d-5489-4145-b279-7f1c16ad77cf.wav",
    26: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_0e18b108-6723-4e6d-93fe-5499bd6a321d.wav",
    27: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_7599b761-c239-4734-bfa3-aba552931300.wav",
    28: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_ddcda2fb-5ea2-45da-bf26-501517480422.wav",
    29: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_f23fcd5f-47e2-4b8f-8707-7e46fa121e01.wav",
    30: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_e67ad14d-38a9-48d5-9b03-eae87a81b7d4.wav",
    31: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_ee7aa0e5-44b8-43cc-a745-f99faf81a55b.wav",
    32: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_190541_1d4adcc5-28c6-4e86-9136-b7d139bdd95c.wav",
    33: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_9b16583d-e701-44d9-a5bc-02e65510d79b.wav",
    34: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_df5203e7-096c-4269-8153-baa699c72146.wav",
    35: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_1aa471f4-822e-467d-960c-8a8a79219cb2.wav",
    36: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_9f1d5a80-11bd-490d-8629-717b2633c155.wav",
    37: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_46e4762f-3071-4b3b-a732-706a557e185d.wav",
    38: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_bc496869-0a97-4f21-8098-ad93eca270df.wav",
    39: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_44817bf7-aaa4-4b1e-a82d-b127ab80e58a.wav",
    40: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191131_b66bfdaf-ff70-4f8d-ad88-853c519394ca.wav",
    41: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_811a4e36-79e5-41a7-a6bd-9628fc64654d.wav",
    42: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_a5d34898-9833-4dbe-8023-013fdca1c2d8.wav",
    43: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_c10f4c72-efd4-49e8-b81a-781a07821e05.wav",
    44: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_e12f4582-70bc-482b-9977-68d2728a737c.wav",
    45: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_43fe5ec0-412f-4f84-b27c-05881ab58f09.wav",
    46: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_70dd06d3-75ff-49d9-9dd5-9aa610e77427.wav",
    47: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_c2e00f4a-d219-47cf-9d07-ef6418077ea1.wav",
    48: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191239_14a860d6-cac3-46a8-8800-2d9cbe1e14b3.wav",
    49: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_4165b57d-7b0f-4d9c-82f8-a0e90da00b61.wav",
    50: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_cbed52fa-75c1-4828-9ad0-200b595d00e2.wav",
    51: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191537_9819bc44-325c-4842-aa2c-281ff4344b9e.wav",
    52: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_bcdd4901-afce-48eb-a214-62c711e631c5.wav",
    53: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_78acade0-65c3-4eb6-9c01-c719210caac2.wav",
    54: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_f3f9137e-e89e-4841-983c-4b0260812a16.wav",
    55: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_36a711a8-c6f4-4b56-b3a3-63c5f8c1079e.wav",
    56: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191535_85633138-038a-4ffa-9a05-ee53272155f6.wav",
    57: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191634_9ab9c9d2-0c38-4a8e-80a4-b9f3d68315cd.wav",
    58: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191634_cbf7ecc2-83f0-4ad5-b080-10e8e6244878.wav",
    59: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191635_0b42d8b0-77e9-4877-9f65-13090e82b722.wav",
    60: "https://d8j0ntlcm91z4.cloudfront.net/user_3BhRkYAzHxMk4rzqRlbsN85I2Yz/hf_20270101_191634_67ba388e-3c68-4384-aee3-87480a3250d6.wav",
}
LINES = {
    1: ('F', 'Bro. My job just cut my hours. And rent is due in nine days.'),
    2: ('S', 'How much do you have saved?'),
    3: ('F', 'Like... in my account? Or in my heart?'),
    4: ('S', 'In your account, Flash.'),
    5: ('F', 'Zero dollars. And forty cents.'),
    6: ('S', 'If your paycheck stopped tomorrow, Flash lasts zero days. I last ninety. Today we fix that. Thirty days. Five moves. By the end, Flash goes from zero days to seventeen.'),
    7: ('F', "Seventeen days?! That's basically rich."),
    8: ('S', "It's a start. And stay to the end, because move five is the one nobody does."),
    9: ('S', 'Move one. Know your number. Your number is what it costs just to exist for one month.'),
    10: ('F', 'Easy. Like, a hundred bucks?'),
    11: ('S', 'Rent?'),
    12: ('F', 'Nine hundred.'),
    13: ('S', 'Car?'),
    14: ('F', 'Three fifty.'),
    15: ('S', 'Phone?'),
    16: ('F', 'A hundred.'),
    17: ('S', 'Food?'),
    18: ('F', 'A hundred fifty. If I eat sad.'),
    19: ('S', "That's fifteen hundred dollars a month. Divide by thirty, and every single day costs you fifty dollars. Even the days you do nothing."),
    20: ('F', 'So lying in bed costs me fifty bucks?'),
    21: ('S', "Yep. So every fifty dollars you save buys you one more day. From now on we don't count dollars. We count days."),
    22: ('S', 'Move two. Plug the leaks. Show me last month.'),
    23: ('F', "Okay, don't judge. Three streaming apps, a gaming subscription, and a music app I forgot I had."),
    24: ('S', 'Forty-five dollars a month for stuff you barely open.'),
    25: ('F', 'I open them! To cancel them. Eventually.'),
    26: ('S', 'And food delivery?'),
    27: ('F', 'Like, twice. A day.'),
    28: ('S', "Cut the extra apps, cook half your meals, and you free up a hundred fifty dollars a month. That's three days bought back. No raise needed."),
    29: ('F', 'I just made three days by deleting apps? This is a cheat code.'),
    30: ('S', 'Move three. Pay yourself first. Every Friday, before you spend anything, a hundred twenty-five dollars moves to savings. Automatically.'),
    31: ('F', 'But what if I need it for the weekend?'),
    32: ('S', "That's why it's automatic. You can't spend what you never see."),
    33: ('F', "A hundred twenty-five a week. That's like five hundred a month?"),
    34: ('S', 'Exactly. Ten days of bills every month, without thinking about it. Twelve weeks of that is one full month saved.'),
    35: ('F', "Okay, I'm doing it. Don't look at me while I click it."),
    36: ('S', 'Move four. Add one more stream. Not get rich quick. Something real you can do on weekends.'),
    37: ('F', 'I could sell my old shoes!'),
    38: ('S', 'That works once. What skill do you already have?'),
    39: ('F', "I'm good at washing cars. And people say I'm funny."),
    40: ('S', 'Then wash cars on weekends. Four cars at fifty dollars each is two hundred dollars this month. Four more days.'),
    41: ('F', "So my hours got cut, and I'm making it back on my own time? I feel like a boss."),
    42: ('S', "Move five. The one nobody does. Put the cushion somewhere you can't swipe it."),
    43: ('F', 'Like under my mattress?'),
    44: ('S', "No. A separate savings account that isn't linked to your debit card. Out of sight, out of reach."),
    45: ('F', 'So if I see new sneakers at midnight...'),
    46: ('S', "You'd have to move the money first. That pause is what saves you."),
    47: ('S', "And here's the rule. The cushion is only for real emergencies. Lost hours. A car repair. A doctor bill. Not a sale."),
    48: ('F', 'What if the sale is really good?'),
    49: ('S', 'Flash.'),
    50: ('F', 'Okay, okay.'),
    51: ('S', "Day thirty. Let's count. Five hundred from Fridays. A hundred fifty from plugging leaks. Two hundred from car washes. That's eight hundred fifty dollars."),
    52: ('F', 'Divided by fifty a day...'),
    53: ('S', 'Seventeen days. From zero to seventeen in one month.'),
    54: ('F', "I'm not ready for twenty twenty-seven yet. But I'm not at zero anymore."),
    55: ('S', 'Keep this up, and in about five more months you hit ninety days. Same as me.'),
    56: ('S', "Scoreboard don't lie."),
    57: ('S', "Be honest in the comments. A, you'd last zero days. B, you've already got a cushion."),
    58: ('F', 'And if you subscribe, do you guys pay my rent?'),
    59: ('S', "No. But we'll keep teaching you how. New episode every week."),
    60: ('F', 'Wait, is that car wash still open? I need four more days.'),
}
for s in ("raw", "lines"):
    os.makedirs(f"{D}/{s}", exist_ok=True)
with open(f"{D}/lines.txt", "w", encoding="utf-8") as fh:
    fh.writelines(f"B{n}|{w}|{t}\n" for n, (w, t) in LINES.items())
total = 0.0
for n, job in JOBS.items():
    raw = f"{D}/raw/L{n:03d}.wav"
    if not os.path.exists(raw):
        urllib.request.urlretrieve(job, raw)
    tmp = f"{D}/tmp.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", tmp], check=True)
    with wave.open(tmp) as w:
        a = array.array("h", w.readframes(w.getnframes()))
    thr = min(600, max(map(abs, a)) // 12)
    runs = []
    for i in range(len(a) // STEP):
        if max(map(abs, a[i * STEP:(i + 1) * STEP])) > thr:
            if runs and i - runs[-1][1] <= 14:
                runs[-1][1] = i
            else:
                runs.append([i, i])
    runs = [r for r in runs if r[1] - r[0] >= 8] or runs
    out = array.array("h")
    for j, (p, q) in enumerate(runs):
        if j:
            out.extend([0] * int(.12 * SR))
        out.extend(a[max(0, p - 3) * STEP:(q + 8) * STEP])
    with wave.open(tmp, "wb") as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
        w.writeframes(out.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-filter:a", f"atempo={TEMPO}", "-c:a", "pcm_s16le", f"{D}/lines/B{n}.wav"], check=True)
    os.remove(tmp)
    with wave.open(f"{D}/lines/B{n}.wav") as w:
        d = w.getnframes() / w.getframerate()
    total += d
    print(f"B{n} {LINES[n][0]} {d:.2f}s  {LINES[n][1][:60]}")
print(f"TOTAL speech {total:.1f}s = {total / 60:.1f} min")

