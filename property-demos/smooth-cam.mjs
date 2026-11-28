// Render ảnh tĩnh thành đoạn camera mượt bằng Chromium (subpixel transform).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const FFMPEG = 'C:\\Users\\Admin\\AppData\\Local\\Programs\\ffmpeg\\bin\\ffmpeg.exe';

export async function renderSmoothSegment({
  dir,
  key,
  captionText,
  seconds,
  zoom = 0.04,
  pan = 28,
  out,
}) {
  const frames = join(dir, `.frames-${key}`);
  const image = readFileSync(join(dir, 'images', `${key}.jpg`)).toString('base64');
  const count = Math.round(seconds * 30);

  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });

  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;overflow:hidden;background:#111}
.stage{position:relative;width:1280px;height:720px;overflow:hidden}
.stage img{position:absolute;top:50%;left:50%;width:1280px;height:720px;object-fit:cover;
  transform-origin:center center;will-change:transform;
  transform:translate(-50%,-50%) scale(var(--s,1)) translate(var(--x,0px),var(--y,0px))}
.caption{position:absolute;left:72px;bottom:120px;color:#fff;font:500 40px Arial,sans-serif;
  text-shadow:0 2px 6px rgba(0,0,0,.6);white-space:pre}
.credit{position:absolute;left:72px;bottom:60px;color:rgba(255,255,255,.72);font:400 20px Arial,sans-serif}
</style></head><body><div class="stage">
<img src="data:image/jpeg;base64,${image}">
<div class="caption">${captionText}</div>
<div class="credit">Ảnh minh họa · NovaHome</div>
</div></body></html>`;

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await page.setContent(html);
    await page.waitForFunction(() => document.querySelector('img')?.complete);
    const target = await page.$('.stage img');
    for (let index = 0; index < count; index += 1) {
      const p = index / (count - 1);
      await target.evaluate(
        (el, values) => {
          el.style.setProperty('--s', values.scale);
          el.style.setProperty('--x', `${values.x}px`);
          el.style.setProperty('--y', `${values.y}px`);
        },
        {
          scale: 1 + zoom * p,
          x: (-pan / 2 + pan * p).toFixed(3),
          y: (Math.sin(p * Math.PI) * -3).toFixed(3),
        },
      );
      await page.screenshot({
        path: join(frames, `${String(index).padStart(5, '0')}.jpg`),
        type: 'jpeg',
        quality: 95,
      });
    }
  } finally {
    await browser.close();
  }

  execFileSync(
    FFMPEG,
    ['-y', '-loglevel', 'error', '-framerate', '30', '-i', join(frames, '%05d.jpg'),
      '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-an',
      join(dir, out)],
    { stdio: 'inherit' },
  );
  rmSync(frames, { recursive: true, force: true });
}

if (process.argv[1]?.endsWith('smooth-cam.mjs')) {
  const code = process.argv[2] ?? 'BT-01';
  const key = process.argv[3] ?? '02-phong-khach';
  const dir = join(resolve('property-demos'), code);
  const opening = key.startsWith('00');
  await renderSmoothSegment({
    dir,
    key,
    captionText: readFileSync(join(dir, `cap-${key}.txt`), 'utf8'),
    seconds: opening ? 5 : 2.5,
    zoom: opening ? 0.06 : 0.04,
    pan: opening ? 48 : 28,
    out: `smooth-${key}.mp4`,
  });
  console.log(`saved ${join(dir, `smooth-${key}.mp4`)}`);
}
