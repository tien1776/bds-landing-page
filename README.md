# NovaHome — Landing page Bất động sản

Landing page bất động sản (BDS) tiếng Việt, xây dựng bằng React + Vite, sử dụng ảnh thực tế từ Unsplash.

Giao diện đã được tinh chỉnh theo skill [unslop](https://github.com/heydamir/unslop) của Damir Sokolovsky (CC BY 4.0): neutral ấm, accent đất nung, icon và spacing đồng nhất, copy cụ thể, bỏ badge/hype và motion không cần thiết.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở http://localhost:5173

Build production:

```bash
npm run build
npm run preview
```

## Tính năng

- Hero với ảnh nhà thật + thanh tìm kiếm theo loại, khu vực, ngân sách (lọc trực tiếp danh sách dự án)
- Danh sách bất động sản với mã căn mono, nút yêu thích và trạng thái kết quả lọc
- "Phiếu thông tin căn nhà" dựng bằng code, cách làm việc, dịch vụ, khách hàng, CTA và footer
- Nút **Xem chi tiết** mở modal video demo ~19,5s của từng căn, kèm thông tin và CTA liên hệ
- Giao diện responsive, motion tối giản, nút về đầu trang

## Video demo bất động sản

Mỗi card **Xem chi tiết** mở một modal phát video demo 19,5s (1280×720, 30 fps, H.264) gồm ảnh tổng thể, phòng khách, phòng ngủ, bếp, WC, ban công và trang thông tin. Video là ảnh minh họa, không phải video thực tế, được render với chuyển động camera mượt bằng Chromium rồi ghép bằng ffmpeg.

Video phục vụ tại `public/videos/<mã>.mp4` và được Vite copy vào `dist/videos/` khi build. Render lại toàn bộ 6 căn (cần Playwright + Chromium + ffmpeg `libx264`):

```bash
node property-demos/build-tour.mjs all
```

Sau đó copy `property-demos/<mã>/tour.mp4` sang `public/videos/<mã>.mp4` (ví dụ `BT-01.mp4`). Xem một căn riêng: `node property-demos/build-tour.mjs BT-01`.

## Story video unslop

`unslop-story/unslop-story.mp4` — đoạn ~9,2s (1080×1080, 60 fps) cho thấy trang chuyển qua 4 bước: Spacing → Color and icons → Type and copy → Details. Nguồn: `unslop-story/story.html`.

Để render lại (cần Playwright + Chromium + ffmpeg có `libx264`):

```bash
npx playwright install chromium
node "C:\Users\Admin\.agents\skills\unslop\scripts\story.mjs" unslop-story/story.html unslop-story/unslop-story.mp4
```

Xem trực tiếp các bước: thêm `--play` vào lệnh trên.

## Deploy

Production: https://bds-landing-page-two.vercel.app  
Source: https://github.com/tien1776/bds-landing-page

Project Vercel: `bds-landing-page` (team `clone-nguyen-cong-pc`). Cấu hình build nằm ở `vercel.json`; `.vercelignore` loại `node_modules`, `dist`, `property-demos` và `unslop-story` khỏi upload.

Deploy lại:

```bash
npx vercel@latest deploy --prod --yes
```

## Cấu trúc

- `src/App.jsx` — toàn bộ nội dung và logic của landing page
- `src/styles.css` — styling, responsive và animation
- `src/main.jsx` — entry point React
- `property-demos/build-tour.mjs` — cấu hình và dựng video demo cho 6 căn
- `property-demos/smooth-cam.mjs` — render frame với chuyển động camera mượt
- `public/videos/` — video demo được phục vụ trong production
- `unslop-story/story.html` — nguồn story video unslop
