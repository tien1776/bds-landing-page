// Dựng video demo "7 góc review BĐS" bằng ảnh minh họa.
// Ảnh được Chromium render với chuyển động camera mượt (subpixel), rồi ffmpeg ghép crossfade.
// Chạy: node property-demos/build-tour.mjs all   (hoặc một mã, ví dụ BT-01)
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { renderSmoothSegment } from './smooth-cam.mjs';

const FFMPEG = 'C:\\Users\\Admin\\AppData\\Local\\Programs\\ffmpeg\\bin\\ffmpeg.exe';
const FONT = 'C:\\Windows\\Fonts\\arial.ttf';
const root = resolve('property-demos');

const angles = [
  { key: '01-tong-the', caption: '01 · Tổng thể và vị trí', id: 'photo-1600596542815-ffad4c1539a9' },
  { key: '02-phong-khach', caption: '02 · Phòng khách', id: 'photo-1522708323590-d24dbb6b0267' },
  { key: '03-phong-ngu', caption: '03 · Phòng ngủ chính', id: 'photo-1505693416388-ac5ce068fe85' },
  { key: '04-bep', caption: '04 · Bếp và tiện ích', id: 'photo-1556911220-bff31c812dba' },
  { key: '05-wc', caption: '05 · WC', id: 'photo-1620626011761-996317b8d101' },
  { key: '06-ban-cong', caption: '06 · Ban công / view', id: 'photo-1600607687920-4e2a09cf159d' },
];

const tours = {
  'BT-01': {
    title: 'BT-01 · Biệt thự Vinhomes Riverside',
    image: 'photo-1613490493576-7fde63acd811',
    info: ['320 m² · 5 phòng ngủ · 4 WC', '18,5 tỷ · Long Biên, Hà Nội'],
  },
  'CN-02': {
    title: 'CN-02 · Căn hộ The Metropole',
    image: 'photo-1600607687939-ce8a6c25118c',
    info: ['98 m² · 3 phòng ngủ · 2 WC', '6,2 tỷ · Quận 1, TP. Hồ Chí Minh'],
  },
  'NH-03': {
    title: 'NH-03 · Nhà phố Vinhomes Central Park',
    image: 'photo-1600596542815-ffad4c1539a9',
    info: ['145 m² · 4 phòng ngủ · 3 WC', '9,8 tỷ · Bình Thạnh, TP. Hồ Chí Minh'],
  },
  'BT-04': {
    title: 'BT-04 · Biệt thự biển Phạm Văn Đồng',
    image: 'photo-1613977257363-707ba9348227',
    info: ['260 m² · 4 phòng ngủ · 3 WC', '12,5 tỷ · Ngũ Hành Sơn, Đà Nẵng'],
  },
  'CN-05': {
    title: 'CN-05 · Căn hộ Kim Ma Green',
    image: 'photo-1600566753086-00f18fb6b3ea',
    info: ['76 m² · 2 phòng ngủ · 2 WC', '4,5 tỷ · Ba Đình, Hà Nội'],
  },
  'DN-06': {
    title: 'DN-06 · Đất nền trung tâm Thủ Thiêm',
    image: 'photo-1570129477492-45c003edd2be',
    info: ['210 m² · đất nền', '7,5 tỷ · Quận 2, TP. Hồ Chí Minh'],
  },
};

export async function buildTour(code) {
  const config = tours[code];
  if (!config) throw new Error(`Chưa có cấu hình cho ${code}`);

  const dir = join(root, code);
  const imageDir = join(dir, 'images');
  mkdirSync(imageDir, { recursive: true });
  copyFileSync(FONT, join(dir, 'arial.ttf'));

  const shots = [
    { key: '00-open', caption: config.title, id: config.image, seconds: 5, opening: true },
    ...angles.map((angle) => ({ ...angle, seconds: 2.5, opening: false })),
  ];

  for (const shot of shots) {
    const target = join(imageDir, `${shot.key}.jpg`);
    if (existsSync(target)) continue;
    const url = `https://images.unsplash.com/${shot.id}?auto=format&fit=crop&w=1600&q=85`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${code}/${shot.key}: HTTP ${response.status}`);
    writeFileSync(target, Buffer.from(await response.arrayBuffer()));
  }

  for (const shot of shots) writeFileSync(join(dir, `cap-${shot.key}.txt`), shot.caption, 'utf8');
  const info = [config.title, ...config.info, 'Ảnh minh họa · không phải video thực tế'].join('\n');
  writeFileSync(join(dir, 'cap-07-info.txt'), info, 'utf8');

  const slides = shots.map((shot) => ({
    key: shot.key,
    image: `smooth-${shot.key}.mp4`,
    seconds: shot.seconds,
    captionText: shot.caption,
    opening: shot.opening,
  }));
  slides.push({ key: '07-info', image: null, seconds: 3 });

  for (const slide of slides) {
    if (!slide.image || existsSync(join(dir, slide.image))) continue;
    await renderSmoothSegment({
      dir,
      key: slide.key,
      captionText: slide.captionText,
      seconds: slide.seconds,
      zoom: slide.opening ? 0.06 : 0.04,
      pan: slide.opening ? 48 : 28,
      out: slide.image,
    });
  }

  const fade = 0.5;
  const inputs = [];
  const filters = [];
  slides.forEach((slide, index) => {
    if (slide.image) {
      inputs.push('-i', slide.image);
      filters.push(`[${index}:v]setsar=1,settb=AVTB[v${index}]`);
    } else {
      inputs.push('-f', 'lavfi', '-t', String(slide.seconds), '-i', 'color=c=0xFDFBF7:s=1280x720:r=30');
      filters.push(
        `[${index}:v]drawtext=fontfile=arial.ttf:textfile=cap-07-info.txt:fontcolor=0x211C17:fontsize=38:x=72:y=280:line_spacing=14,setsar=1,settb=AVTB[v${index}]`,
      );
    }
  });

  let graph = filters.join(';');
  let elapsed = 0;
  for (let index = 1; index < slides.length; index += 1) {
    elapsed += slides[index - 1].seconds;
    const offset = (elapsed - index * fade).toFixed(3);
    const previous = index === 1 ? '[v0]' : `[x${index - 1}]`;
    const output = index === slides.length - 1 ? 'out' : `x${index}`;
    graph += `;${previous}[v${index}]xfade=transition=fade:duration=${fade}:offset=${offset}[${output}]`;
  }

  execFileSync(
    FFMPEG,
    [
      '-y', '-loglevel', 'error',
      ...inputs,
      '-filter_complex', graph,
      '-map', '[out]',
      '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-an',
      'tour.mp4',
    ],
    { cwd: dir, stdio: 'inherit' },
  );
  console.log(`saved ${join(dir, 'tour.mp4')}`);
}

if (process.argv[1]?.endsWith('build-tour.mjs')) {
  const arg = process.argv[2] ?? 'BT-01';
  const codes = arg === 'all' ? Object.keys(tours) : [arg];
  for (const code of codes) await buildTour(code);
}
