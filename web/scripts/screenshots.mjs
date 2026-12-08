// Starts the production build, screenshots the public pages at phone and desktop widths, then stops.
// Usage: npm run build && node scripts/screenshots.mjs [outDir]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
// Uses the machine-wide Playwright install (resolved via NODE_PATH).
const { chromium } = createRequire(import.meta.url)("playwright");

const out = process.argv[2] ?? "screenshots";
mkdirSync(out, { recursive: true });
const PORT = 3457;
const server = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], { stdio: "ignore" });

try {
  const base = `http://127.0.0.1:${PORT}`;
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch();
  const pages = [["home", "/"], ["signup", "/signup"], ["login", "/login"], ["join-invalid", "/join/not-a-real-code"]];
  for (const [w, h, tag] of [[390, 844, "phone"], [1280, 800, "desktop"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    for (const [name, path] of pages) {
      await page.goto(base + path, { waitUntil: "networkidle", timeout: 30000 });
      await page.screenshot({ path: `${out}/${name}-${tag}.png`, fullPage: true });
    }
    // Show validation messages on the sign-up form
    await page.goto(base + "/signup");
    await page.click("button[type=submit]");
    await page.waitForSelector("text=Use at least 8 characters", { timeout: 15000 });
    await page.screenshot({ path: `${out}/signup-errors-${tag}.png`, fullPage: true });
    await page.close();
  }
  await browser.close();
  console.log("screenshots saved to", out);
} finally {
  server.kill();
}
