# Blender production (L26)
Everything is built by Python scripts run headless: `blender -b -P tools/blender/<script>.py`.
Build order: Ship, Dip, apartment set, props (phone, couch, fridge), then the 000 test scene.
Look rules: flat toon shading, no gradients, thick black outlines, characters match the locked sheets (`assets/characters/dip-v3a.png`, `ship-v5b.png`). Faces are swappable expression pieces taken from the sheets.
Renders go to `episodes/NNN-slug/out/`. Keep scripts in this folder so every episode reuses the same characters and sets.
