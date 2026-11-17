// 배경(가게, 풍경, 선반)을 절반 크기로 줄이고 마젠타 창 구멍과 선반 배경을 투명하게 따서 art/final/scene/ 에 쓴다.
const fs = require('fs'), path = require('path'); const { PNG } = require('pngjs');
const G = path.join(__dirname, '..', 'generated'), OUT = path.join(__dirname, '..', 'final', 'scene'); fs.mkdirSync(OUT, { recursive: true });
const strict = (r, g, b) => g < 95 && r > 190 && b > 190 && Math.abs(r - b) < 50;
function load(f, key) { const p = PNG.sync.read(fs.readFileSync(path.join(G, f))); if (key) { for (let i = 0; i < p.data.length; i += 4) if (strict(p.data[i], p.data[i + 1], p.data[i + 2])) p.data[i + 3] = 0;
    // 후광 제거: 투명과 닿은 픽셀 중 마젠타 기운이 남은 것을 몇 번 깎는다
    const W = p.width, H = p.height;
    for (let pass = 0; pass < 6; pass++) { const kill = [];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, q = i * 4; if (!p.data[q + 3]) continue;
        if (p.data[q + 7] && p.data[q - 1] && p.data[q + 4 * W + 3] && p.data[q - 4 * W + 3] && p.data[q + 3 - 4] ) continue;
        if (!(p.data[q - 4 + 3] === 0 || p.data[q + 4 + 3] === 0 || p.data[q - 4 * W + 3] === 0 || p.data[q + 4 * W + 3] === 0)) continue;
        const r = p.data[q], g = p.data[q + 1], b = p.data[q + 2]; if (r - g > 35 && b - g > 35 && Math.abs(r - b) < 90) kill.push(q + 3); }
      kill.forEach(k => p.data[k] = 0); } }
  return p; }
function down(p, f) { // f배 줄이기(알파 가중 평균)
  const w = Math.floor(p.width / f), h = Math.floor(p.height / f), o = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let r = 0, g = 0, b = 0, a = 0;
    for (let dy = 0; dy < f; dy++) for (let dx = 0; dx < f; dx++) { const q = ((y * f + dy) * p.width + x * f + dx) * 4; const al = p.data[q + 3]; r += p.data[q] * al; g += p.data[q + 1] * al; b += p.data[q + 2] * al; a += al; }
    const q = (y * w + x) * 4; if (a) { o.data[q] = r / a; o.data[q + 1] = g / a; o.data[q + 2] = b / a; } o.data[q + 3] = a / (f * f) > 127 ? 255 : 0; }
  return o; }
fs.writeFileSync(path.join(OUT, 'shop.png'), PNG.sync.write(down((process.env.SHOP_FILE ? (() => { const p = PNG.sync.read(fs.readFileSync(process.env.SHOP_FILE)); for (let i = 0; i < p.data.length; i += 4) if (strict(p.data[i], p.data[i + 1], p.data[i + 2])) p.data[i + 3] = 0; return p; })() : load('1A-shop-05.png', true)), 2)));
fs.writeFileSync(path.join(OUT, 'view.png'), PNG.sync.write(down(load('1C-view-04.png', false), 2)));
fs.writeFileSync(path.join(OUT, 'ledge.png'), PNG.sync.write(down(load('1D-ledge-01.png', true), 3)));
console.log('scene 완료');
