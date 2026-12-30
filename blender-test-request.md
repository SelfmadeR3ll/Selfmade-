# Blender test request (for the Claude session running on the user's PC)

Goal: a free test of a real 3D character in Blender, to compare with our flat "card" look. One still image only. No video, no paid services, no uploads.

Context (read first): headless-horseman-short-1-script.md, README.md, and the stills in stills/ (for the current look, e.g. stills/llorona-short-v1-contact-sheet.png).

Steps
1. Check Blender works: run `blender --version` (or look in C:\Program Files\Blender Foundation). Confirm the Blender MCP add-on is running, then say what you see.
2. Build the scene in Blender with Python:
   - A rider on a horse (original design, simple stylised shapes with real volume), galloping on a dirt road at night. Second figure behind: a dark rider with no head, holding no head, cape flying.
   - Toon look: flat shading with 2-3 colour steps, thick dark outlines (Freestyle or inverted-hull), saturated blue night, big pale moon, willow trees, mist.
   - Portrait camera 1080x1920, low angle behind the first rider, headless rider closing in behind.
3. Render ONE still (EEVEE is fine) to renders/blender-test-horseman.png in this folder.
4. Tell the user: what rendered, render time, and what looks weak. Do not claim it looks good without looking at the image.
5. Do not change any other file. Do not commit or push.

Then the user sends the PNG to the cloud chat to be compared with the card look.
