// node render.mjs stills   -> one picture for every word, in stills/   (look at these first)
// node render.mjs video    -> video.mp4, with voice.mp3 or voice.wav as the sound if you have one
import puppeteer from 'puppeteer';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url)), mode = process.argv[2] || 'stills', FPS = 25;
const browser = await puppeteer.launch({ args: ['--allow-file-access-from-files', '--disable-gpu', '--hide-scrollbars'], executablePath: process.env.CHROME || undefined });
const page = await browser.newPage(), problems = [];
page.on('pageerror', e => problems.push(e.message));
page.on('requestfailed', r => problems.push('missing file: ' + r.url()));
await page.setViewport({ width: 1080, height: 1920 });
await page.goto(pathToFileURL(path.join(here, 'scene.html')).href + '#render');
await page.evaluate(() => document.fonts.ready.then(() => 0));
const { list, length } = await page.evaluate(() => ({ list: WORDS, length: LENGTH }));
const shot = async (frame, o) => { await page.evaluate(f => new Promise(r => { seek(f); requestAnimationFrame(() => r()); }), frame); return page.screenshot(o); };

if (mode === 'stills') {
  mkdirSync(path.join(here, 'stills'), { recursive: true });
  for (const [word, sec] of list) { const f = Math.round(sec * FPS) + 4, n = `${String(f).padStart(4, '0')}-${word.replace(/[^\w-]/g, '')}.png`; await shot(f, { path: path.join(here, 'stills', n) }); console.log('stills/' + n); }
} else {
  const voice = ['voice.mp3', 'voice.wav'].map(v => path.join(here, v)).find(existsSync), n = Math.round(length * FPS);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...(voice ? ['-i', voice, '-c:a', 'aac', '-b:a', '192k'] : []),
    '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', '-t', String(length), '-movflags', '+faststart', path.join(here, 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise(r => ff.on('close', r));
  for (let f = 0; f < n; f++) if (!ff.stdin.write(await shot(f, { type: 'jpeg', quality: 96, optimizeForSpeed: true }))) await new Promise(r => ff.stdin.once('drain', r));
  ff.stdin.end(); if (await done) problems.push('ffmpeg failed'); else console.log('video.mp4', n, 'frames');
}
await browser.close();
if (problems.length) { console.error('PROBLEMS', [...new Set(problems)]); process.exitCode = 1; }
