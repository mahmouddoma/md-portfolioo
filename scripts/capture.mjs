// Capture a looping scroll-through clip of a live site for the portfolio.
// Usage: node scripts/capture.mjs <url> <id> [seconds=6]
// Needs: puppeteer-core, Chrome (CHROME env or /usr/bin/google-chrome), ffmpeg.
// Output: public/media/<id>.mp4 (1280x736, H.264, no audio, seamless loop) and public/media/<id>.jpg (poster).
import puppeteer from 'puppeteer-core';
import { mkdirSync, rmSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
const [url, id, secs = '6'] = process.argv.slice(2);
if (!url || !id) { console.error('usage: node scripts/capture.mjs <url> <id> [seconds]'); process.exit(1); }
const FPS = 15, W = 1280, H = 736, frames = Math.round(+secs * FPS);
const dir = `/tmp/cap-${id}`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); mkdirSync('public/media', { recursive: true });
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true });
const p = await b.newPage(); await p.setViewport({ width: W, height: H });
await p.goto(url, { waitUntil: 'networkidle2', timeout: 60000 }); await new Promise((r) => setTimeout(r, 2500));
const max = Math.min(await p.evaluate(() => document.documentElement.scrollHeight - innerHeight), H * 4);
const half = Math.floor(frames / 2); let n = 0;
const snap = async () => p.screenshot({ path: `${dir}/${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 80 });
await p.screenshot({ path: `public/media/${id}.jpg`, type: 'jpeg', quality: 82 });
// down then back up (eased), so the loop has no jump
for (let i = 0; i < frames; i++) {
  const t = i < half ? i / half : 1 - (i - half) / (frames - half); const e = t * t * (3 - 2 * t);
  await p.evaluate((y) => scrollTo(0, y), Math.round(max * e)); await new Promise((r) => setTimeout(r, 60)); await snap();
}
await b.close();
execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 29 -preset slow -an -movflags +faststart public/media/${id}.mp4`);
console.log(`public/media/${id}.mp4 + ${id}.jpg done (${frames} frames)`);
