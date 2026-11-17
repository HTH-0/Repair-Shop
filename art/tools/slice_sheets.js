// 조합식 손님 재료 시트(art/generated/4A~4E)를 칸으로 자르고 마젠타를 투명하게 딴다.
// 사용: NODE_PATH=<pngjs가 있는 node_modules> node tools/slice_sheets.js   (art/ 에서 실행)
// 결과: art/final/raw/<종류>-<번호>.png  (원본 해상도, 투명, 잘라 냄)
const fs = require('fs'), path = require('path');
const { PNG } = require('pngjs');

const SHEETS = [
  { file: '4A-heads-01.png',  kind: 'head',  cols: 4, rows: 2 },
  { file: '4B-torsos-01.png', kind: 'torso', cols: 3, rows: 2, prefix: 'a' },
  { file: '4B-torsos-02.png', kind: 'torso', cols: 3, rows: 2, prefix: 'b' },
  { file: '4B-torsos-03.png', kind: 'torso', cols: 3, rows: 2, prefix: 'c' },
  { file: '4B-torsos-04.png', kind: 'torso', cols: 3, rows: 2, prefix: 'd' },
  { file: '4C-parts-01.png',  kind: 'part',  cols: 6, rows: 2 },
  { file: '4D-accessories-01.png', kind: 'acc', cols: 6, rows: 2 },
  { file: '4E-arms-01.png',   kind: 'arm',   cols: 6, rows: 2 },
];
const OUT = path.join(__dirname, '..', 'final', 'raw');
fs.mkdirSync(OUT, { recursive: true });

// 마젠타 배경 판정. 엄격(전체 적용)과 느슨(바깥에서 이어진 것만)
const strict = (r, g, b) => g < 95 && r > 190 && b > 190 && Math.abs(r - b) < 50;
const loose = (r, g, b) => g < 130 && r > 150 && b > 150 && Math.abs(r - b) < 75 && (r + b) / 2 - g > 110;

function keyCell(src, x0, y0, w, h) {
  const idx = (x, y) => ((y * src.width + (x0 + x)) + 0) * 4 + 0; // placeholder (아래서 다시 계산)
  const px = (x, y) => (((y0 + y) * src.width) + (x0 + x)) * 4;
  const bg = new Uint8Array(w * h);
  // 엄격 키
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = px(x, y);
    if (strict(src.data[p], src.data[p + 1], src.data[p + 2])) bg[y * w + x] = 1;
  }
  // 느슨 키: 칸 가장자리에서 flood fill
  const stack = [];
  const seen = new Uint8Array(w * h);
  const push = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const i = y * w + x; if (seen[i]) return; const p = px(x, y); if (bg[i] || loose(src.data[p], src.data[p + 1], src.data[p + 2])) { seen[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) { const i = stack.pop(); bg[i] = 1; const x = i % w, y = (i / w) | 0; push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1); }
  // 후광 제거: 투명과 맞닿은 픽셀 중 마젠타가 섞인 것(어두운 선과 섞여 보라색)을 2번 깎는다
  for (let pass = 0; pass < 2; pass++) {
    const kill = [];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (bg[i]) continue;
      if (!(bg[i - 1] || bg[i + 1] || bg[i - w] || bg[i + w])) continue;
      const p = px(x, y), r = src.data[p], g = src.data[p + 1], b = src.data[p + 2];
      // 마젠타 기운: 초록이 낮고 빨강·파랑이 높으며 서로 비슷함
      if (g < 110 && r > 110 && b > 110 && Math.abs(r - b) < 70 && (r + b) / 2 - g > 70) kill.push(i);
    }
    kill.forEach(i => bg[i] = 1);
  }
  // 잘라 낼 영역
  let minx = w, miny = h, maxx = -1, maxy = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!bg[y * w + x]) { if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
  if (maxx < 0) return null;
  const ow = maxx - minx + 1, oh = maxy - miny + 1;
  const out = new PNG({ width: ow, height: oh });
  for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
    const i = (miny + y) * w + (minx + x), p = px(minx + x, miny + y), q = (y * ow + x) * 4;
    if (bg[i]) { out.data[q + 3] = 0; continue; }
    out.data[q] = src.data[p]; out.data[q + 1] = src.data[p + 1]; out.data[q + 2] = src.data[p + 2]; out.data[q + 3] = 255;
  }
  return { png: out, ox: minx, oy: miny };
}

const manifest = {};
for (const s of SHEETS) {
  const src = PNG.sync.read(fs.readFileSync(path.join(__dirname, '..', 'generated', s.file)));
  const cw = src.width / s.cols, ch = src.height / s.rows;
  let n = 0;
  for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
    n++;
    const res = keyCell(src, Math.round(c * cw), Math.round(r * ch), Math.round(cw), Math.round(ch));
    const name = s.kind + '-' + (s.prefix || '') + String(n).padStart(2, '0');
    if (!res) { console.log('빈 칸', name); continue; }
    fs.writeFileSync(path.join(OUT, name + '.png'), PNG.sync.write(res.png));
    manifest[name] = { ox: res.ox, oy: res.oy, w: res.png.width, h: res.png.height, kind: s.kind, sheet: s.file };
  }
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(Object.keys(manifest).length + '개 저장');
