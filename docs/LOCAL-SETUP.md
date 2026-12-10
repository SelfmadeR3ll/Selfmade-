# Run DIPSh*TS from the terminal on your PC

Everything (bible, art, scripts, voices, scene builds) lives in this repo. Claude Code in your terminal reads `CLAUDE.md` and the skills in `.claude/skills/`, so it already knows the show.

## 1. One-time setup
1. Install Git and Node.js (LTS). On Windows, use PowerShell or WSL.
2. Install Claude Code: `npm install -g @anthropic-ai/claude-code`, then run `claude` and log in.
3. Install FFmpeg (needed to stitch clips and audio): Windows `winget install Gyan.FFmpeg`, Mac `brew install ffmpeg`.
4. Clone the repo and switch to the working branch:
   ```
   git clone https://github.com/SelfmadeR3ll/Selfmade-.git
   cd Selfmade-
   git checkout claude/modest-feynman-u2hcgh
   ```
5. Connect Higgsfield (voices, images, video) to Claude Code. In the terminal: `claude mcp add --transport http higgsfield <Higgsfield MCP URL>` (copy the URL from your Higgsfield account's MCP/integrations page), then start `claude` and run `/mcp` to sign in. If you already connect Higgsfield in claude.ai, use the same connector.
6. Start working: run `claude` inside the repo folder.

## 2. How the pipeline works
1. **Script** in `episodes/NNN-slug/script.md` (a shot table: shot, action, dialogue, sound).
2. **Voices.** `assets/voices/voices.json` maps each character to one saved Higgsfield voice. Claude generates every line with that voice into `episodes/NNN-slug/audio/`.
3. **Stills.** Each shot is built from the model sheets and settings in `assets/`, using the style reference.
4. **Motion.** Stills become short clips (image to video), or get rigged for puppet animation if the test shows that works better.
5. **Assembly.** FFmpeg joins clips, voice, and sound effects into `episodes/NNN-slug/out/`.
6. **Shorts.** 9:16 crops of the best gags.

## 3. Prompts to type in the terminal
- "Read episodes/000-test-scene/script.md and generate every voice line with the voices in assets/voices/voices.json."
- "Build the stills for shots 1 to 10 using the model sheets and the apartment setting."
- "Animate shot 4 and show me."
- "Assemble the test scene with FFmpeg and export a 16:9 and a 9:16 version."

Costs are Higgsfield credits. Ask Claude to estimate before big batches. Commit often (`/lock-decision` for creative decisions).
