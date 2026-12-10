# Model sheet prompts (v1)

Model: nano_banana_2_1, 16:9, 2k. Text-only (reference upload blocked in session).

## Shared style block
Flat 2D adult cartoon character model sheet, thick uniform black outlines with slightly wobbly hand-drawn lines, completely flat bright colors, no gradients, no shading, no texture, simple shapes, odd exaggerated proportions, big expressive half-lidded eyes with tiny pupils, minimalist indie web-cartoon look. Plain pale off-white background. Clean layout, evenly spaced, nothing overlapping. No text except the small name label.

## Dip
Character model sheet of ONE character named DIP (label "DIP" in small bold letters at top left). Top row, four full-body views left to right: front, three-quarter, side profile, back. Bottom row, eight head-only expressions: big confident toothy grin, smug pitch face, wide-eyed excited, nervous sweat, deflated, quietly hurt, scheming, pleased with himself. Character: adult man with a large pale lime-green round pear-shaped head that tapers into a very thin neck, three long thin curved hair lines sticking up from the top of the head, small round ear bumps on the sides, small curved nose bump, heavy half-lidded confident eyes looking slightly sideways and up, a very wide grin showing a single row of four blocky square white teeth, mustard-yellow crew-neck t-shirt with a thick ringed collar, wide rounded shoulders, small body, plain relaxed arms, plain dark pants and sneakers. Same exact character in every view.

## Ship
Character model sheet of ONE character named SHIP (label "SHIP" in small bold letters at top left). Top row, four full-body views left to right: front, three-quarter, side profile, back. Bottom row, eight head-only expressions: flat deadpan, unimpressed side-eye, tired, "no", quietly scared, committed and intense, reluctant yes, rare small smile. Character: tall adult man with a long lavender-purple elongated bean-shaped head, a cloud-shaped mass of curly maroon hair on top, small round ear bumps, heavy half-lidded tired eyes looking sideways, a small tilted eyebrow line, a flat short frown line for a mouth, orange crew-neck t-shirt, narrow sloped shoulders, tall thin body, plain dark pants and sneakers. Same exact character in every view.

## Results v1 (2026-12-10, 2 credits each, Higgsfield)
Job IDs (view in Higgsfield library; session network blocks downloading the PNGs):
- Dip A: ff170a5a-cc8f-4a36-a7e4-aed905722fe9
- Dip B: fe5d906f-8d03-42c6-950c-7daf76b71eaa
- Ship A: 05a5080b-0e38-44e0-a443-583cc8eeb814
- Ship B: 14f2b692-ec32-4568-89d7-063a0b7b4f9a
Not yet reviewed or approved. Next: review, pick winners, then refine using the banner as a style reference (needs upload.higgsfield.ai and the CDN host allowed).

## Results v2 (reference-matched, 2026-12-10)
Reference: the profile-picture art, uploaded to Higgsfield (media c55da8a9-3772-4c51-841d-44444732c4c6). Files saved in this folder.
- dip-v2a.png (798e76f3...), dip-v2b.png (880c5fca...)
- ship-v2a.png (e6f7423c...), ship-v2b.png (e6742864...)
v1 (text-only) was rejected as off-model.

### Review notes (assistant)
- Dip: both close. B has bolder lines, closer to the reference. Shirt reads darker mustard than the reference's bright yellow; eyes smaller than reference.
- Ship: A has no nose (correct) but a shorter head. B has the taller bean head but adds a nose (off-model). Both have thinner lines and smaller eyes than the reference.
- Fixes for v3: brighter yellow (#FFDD1E), Ship explicitly no nose and longer head, bigger round eyes, thicker outlines, remove prop icons (lightbulb/star), dark pants and sneakers colors consistent.

## Results v3 and cast v1 (2026-12-10)
- dip-v3a.png (6c8252bc...), dip-v3b.png (7d8dfa85...): v3a reviewed, strong match to the reference (thick lines, bright yellow shirt, no props).
- ship-v3a.png (b2fd1e06...): longest head, but layout broke (back view clipped, expression grid merged with views, noses appear on some side-facing expressions).
- ship-v3b.png (09201186...): clean layout, no nose, but egg head not as long, and "NO"/"YES" text was drawn on the faces and a sweat drop was added.
- fenwick-v1, carl-v1, brenda-v1, gus-v1, twig-and-nuts-v1: see `show-bible/cast-designs.md`.
Settings: see `assets/settings/`.

## Results v5 and populated scenes (2026-12-10)
- ship-v4a/v4b: failed (near-copies of broken v3a, which had been passed as a reference). Kept for the record.
- ship-v5a.png (e5bce276...), ship-v5b.png (9dfe8e69...): fix pass using clean-layout v3b as reference. Both good: long bean head, no nose, clean layout, real mouths, no text on faces. v5b has the more usable expression set (skeptical, upset, surprised, happy). Candidate for final Ship.
- Extras: pedestrians-v1, workers-v1, beach-and-night-v1 (16 each) in `assets/extras/`; ladder-guy-v1 in `assets/characters/`.
- Populated scenes in `assets/settings/`: sawgrass-plaza-populated-v1 (good), sorry-savings-interior-v1 (good), sunburn-boardwalk-v1 (good; stray duplicate title text in the sky to remove).
