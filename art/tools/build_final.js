// final/raw/*.png (slice_sheets.js 결과)를 공통 점 격자(1점=원본 U px)로 줄이고,
// 맨팔 몸통의 팔 제거 변형과 피부색 변형을 만들어 art/final/native/ 와 prototype/customer-data.js 에 쓴다.
// 사용: NODE_PATH=<pngjs> node tools/build_final.js   (art/ 에서 실행)
const fs = require('fs'), path = require('path');
const { PNG } = require('pngjs');
const A = require('./anchors.js');
const RAW = path.join(__dirname, '..', 'final', 'raw');
const OUT = path.join(__dirname, '..', 'final', 'native');
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f));
const U = A.U;
const MAN = JSON.parse(fs.readFileSync(path.join(RAW, 'manifest.json'), 'utf8'));
const ld = n => PNG.sync.read(fs.readFileSync(path.join(RAW, n + '.png')));
const clone = p => { const q = new PNG({ width: p.width, height: p.height }); p.data.copy(q.data); return q; };
const px = (p, x, y) => (y * p.width + x) * 4;

// 피부색 판정(복숭아~갈색 계열: 빨강 > 초록 > 파랑, 노랑/주황 네온은 제외)
function isSkin(r, g, b) { return r > 150 && r - b > 55 && r > g && g > b && g > 95 && (r - g) > 18 && (r - g) < 95 && (g - b) > 8 && (g - b) < 80; }

// 블록 대표색(최빈 색 묶음의 평균)으로 줄이기. 원본 점 경계에 맞추려고 위상을 골라 순도가 높은 쪽을 쓴다.
function toNative(src, block, fixed) {
  let best = fixed ? { purity: 0, px: fixed[0], py: fixed[1] } : null;
  if (!fixed) for (let py = 0; py < block; py += Math.max(1, block / 5)) for (let pxx = 0; pxx < block; pxx += Math.max(1, block / 5)) {
    const r = sample(src, block, Math.round(pxx), Math.round(py), true);
    if (!best || r.purity > best.purity) best = { purity: r.purity, px: Math.round(pxx), py: Math.round(py) };
  }
  const r = sample(src, block, best.px, best.py, false);
  r.padX = block - best.px; r.padY = block - best.py; r.block = block; r.phase = [best.px, best.py];
  return r;
}
function sample(src, block, ox, oy, onlyPurity) {
  // 격자선이 ox,oy + k*block 에 오도록. 칸 k=0 은 [-block+ox, ox)
  const gw = Math.ceil((src.width - ox) / block) + 1, gh = Math.ceil((src.height - oy) / block) + 1;
  const out = onlyPurity ? null : new PNG({ width: gw, height: gh });
  let pur = 0, n = 0;
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const x0 = Math.round(ox - block + gx * block), y0 = Math.round(oy - block + gy * block);
    const x1 = Math.round(ox - block + (gx + 1) * block), y1 = Math.round(oy - block + (gy + 1) * block);
    let op = 0, tot = 0; const bk = new Map();
    for (let y = Math.max(0, y0); y < Math.min(src.height, y1); y++) for (let x = Math.max(0, x0); x < Math.min(src.width, x1); x++) {
      tot++; const q = px(src, x, y); if (!src.data[q + 3]) continue; op++;
      const k = (src.data[q] >> 4) << 8 | (src.data[q + 1] >> 4) << 4 | (src.data[q + 2] >> 4);
      let e = bk.get(k); if (!e) bk.set(k, e = { c: 0, r: 0, g: 0, b: 0 }); e.c++; e.r += src.data[q]; e.g += src.data[q + 1]; e.b += src.data[q + 2];
    }
    const full = (x1 - x0) * (y1 - y0);
    if (!op || op * 2 < Math.min(full, tot)) continue;
    let m = null;
    if (MEAN) { m = { c: 0, r: 0, g: 0, b: 0 }; for (const e of bk.values()) { m.c += e.c; m.r += e.r; m.g += e.g; m.b += e.b; } }
    else for (const e of bk.values()) if (!m || e.c > m.c) m = e;
    pur += m.c / op; n++;
    if (out) { const q = (gy * gw + gx) * 4; out.data[q] = m.r / m.c; out.data[q + 1] = m.g / m.c; out.data[q + 2] = m.b / m.c; out.data[q + 3] = 255; }
  }
  return { purity: n ? pur / n : 0, png: out };
}
function trimNative(res) {
  const p = res.png; let minx = p.width, miny = p.height, maxx = -1, maxy = -1;
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) if (p.data[px(p, x, y) + 3]) { minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); }
  const w = maxx - minx + 1, h = maxy - miny + 1, o = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = px(p, minx + x, miny + y), d = (y * w + x) * 4; o.data[d] = p.data[s]; o.data[d + 1] = p.data[s + 1]; o.data[d + 2] = p.data[s + 2]; o.data[d + 3] = p.data[s + 3]; }
  res.png = o; res.trimX = minx; res.trimY = miny; return res;
}
// 원본 좌표 → 최종(줄인 뒤) 좌표
const mapPt = (res, x, y) => [(x + res.padX) / res.block - res.trimX, (y + res.padY) / res.block - res.trimY];
function save(name, res) { fs.writeFileSync(path.join(OUT, name + '.png'), PNG.sync.write(res.png)); return { w: res.png.width, h: res.png.height }; }
let SUF = '', M = 1, MEAN = false; // MEAN: 잔무늬가 많은 조각(의수, 파츠, 소품)은 평균색으로 줄여 잡음을 줄인다
 // 노인용 변형(.o)은 전체를 M배로 줄여서 만든다
function convert(name, rawPng, scale) { // scale: 원본 크기 배율(파츠 등은 작게)
  const r = trimNative(toNative(rawPng, U / ((scale || 1) * M)));
  const dim = save(name + SUF, r);
  return { res: r, dim };
}

// ---------- 피부색 ----------
function medianSkin(p, boxes) {
  const rs = [], gs = [], bs = [];
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) {
    const q = px(p, x, y); if (!p.data[q + 3]) continue;
    if (boxes && !boxes.some(b => x >= b[0] && y >= b[1] && x <= b[2] && y <= b[3])) continue;
    if (isSkin(p.data[q], p.data[q + 1], p.data[q + 2])) { rs.push(p.data[q]); gs.push(p.data[q + 1]); bs.push(p.data[q + 2]); }
  }
  const med = a => { a.sort((x, y) => x - y); return a[a.length >> 1]; };
  return rs.length > 30 ? [med(rs), med(gs), med(bs)] : null;
}
function cheekSkin(head, a) { // 눈 아래 볼 한 조각
  const rs = [], gs = [], bs = [];
  for (const [ex, ey] of [a.eyeL, a.eyeR]) for (let y = ey + 40; y < ey + 56; y++) for (let x = ex - 12; x < ex + 12; x++) {
    const q = px(head, x, y); if (head.data[q + 3]) { rs.push(head.data[q]); gs.push(head.data[q + 1]); bs.push(head.data[q + 2]); }
  }
  const med = a => { a.sort((x, y) => x - y); return a[a.length >> 1]; };
  return [med(rs), med(gs), med(bs)];
}
function recolorSkin(p, from, to) { // 피부 판정 픽셀을 from→to 비율로 바꿈
  const k = [0, 1, 2].map(i => to[i] / from[i]);
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) {
    const q = px(p, x, y); if (!p.data[q + 3]) continue;
    if (isSkin(p.data[q], p.data[q + 1], p.data[q + 2])) for (let i = 0; i < 3; i++) p.data[q + i] = Math.min(255, Math.round(p.data[q + i] * k[i]));
  }
}
// 팔 제거: 영역 안 피부 픽셀 제거 + 인접한 어두운 윤곽선 제거 + (손목 붕대)
function removeArm(p, box, wraps) {
  const [x0, y0, x1, y1] = box; const rm = new Uint8Array(p.width * p.height);
  for (let y = y0; y <= y1 && y < p.height; y++) for (let x = x0; x <= x1 && x < p.width; x++) {
    const q = px(p, x, y); if (!p.data[q + 3]) continue;
    const r = p.data[q], g = p.data[q + 1], b = p.data[q + 2];
    if (isSkin(r, g, b)) rm[y * p.width + x] = 1;
    else if (wraps && y > y0 + 200 && r > 200 && g > 200 && b > 200) rm[y * p.width + x] = 1;
  }
  // 윤곽선: 제거 영역에서 14px 이내의 어두운(휘도<70) 픽셀을 두 번 번지며 제거(몸통 옷 색은 남김)
  for (let pass = 0; pass < 14; pass++) {
    const add = [];
    for (let y = y0; y <= y1 && y < p.height; y++) for (let x = x0; x <= x1 && x < p.width; x++) {
      const i = y * p.width + x; if (rm[i]) continue; const q = i * 4; if (!p.data[q + 3]) continue;
      const lum = p.data[q] * .3 + p.data[q + 1] * .59 + p.data[q + 2] * .11;
      if (lum > 62) continue;
      if (x > 0 && rm[i - 1] || x < p.width - 1 && rm[i + 1] || y > 0 && rm[i - p.width] || y < p.height - 1 && rm[i + p.width]) add.push(i);
    }
    add.forEach(i => rm[i] = 1);
  }
  for (let i = 0; i < rm.length; i++) if (rm[i]) p.data[i * 4 + 3] = 0;
}

const meta = { U, heads: {}, torsos: {}, arms: {}, parts: {}, accs: {}, skins: [] };

const headRaw = {}, skinOf = {};
for (const [SUF_, M_] of [['', 1], ['.o', 0.875]]) { SUF = SUF_; M = M_;
// ---------- 머리 ----------
Object.keys(A.heads).forEach((n, idx) => {
  const a = A.heads[n]; if (SUF && a.age !== 'o') return; const raw = ld(n); headRaw[n] = raw;
  // 목을 잘라 낸다: 턱 아래 중앙(목 폭)을 지우고 턱 끝에서 끝낸다. 긴 머리는 아랫단 테두리도 지운다.
  if (!a._cut) { a._cut = 1; a.neckX = a.neck[0]; a.neck = [a.neck[0], a.chin + (A.chinKeep || 3)]; }
  { const lim = a.neck[1];
    for (let y = lim + 1; y < raw.height; y++) for (let x = 0; x < raw.width; x++) { const q = px(raw, x, y); if (raw.data[q + 3] && Math.abs(x - a.neckX) < (A.neckHalf || 58)) raw.data[q + 3] = 0; }
    if (a.longHair) for (let y = raw.height - 15; y < raw.height; y++) for (let x = 0; x < raw.width; x++) { const q = px(raw, x, y); if (!raw.data[q + 3]) continue; const lum = raw.data[q] * .3 + raw.data[q + 1] * .59 + raw.data[q + 2] * .11; if (lum < 80) raw.data[q + 3] = 0; } }
  if (!SUF) { skinOf[n] = cheekSkin(raw, a); meta.skins.push(skinOf[n]); }
  const { res, dim } = convert(n, raw, 1);
  const m = p => mapPt(res, p[0], p[1]);
  const ear = y => { let lo = 1e9, hi = -1; for (let x = 0; x < raw.width; x++) if (raw.data[px(raw, x, y) + 3]) { lo = Math.min(lo, x); hi = Math.max(hi, x); } return [lo, hi]; };
  const ey = Math.round((a.eyeL[1] + a.eyeR[1]) / 2) + 30; const [lo, hi] = ear(ey);
  meta.heads[n + SUF] = { age: a.age, g: a.g, w: dim.w, h: dim.h, eyeL: m(a.eyeL), eyeR: m(a.eyeR), neck: m(a.neck), chin: m([0, a.chin])[1], mouth: m([0, a.chin - 45])[1],
    cx: m([(a.eyeL[0] + a.eyeR[0]) / 2, 0])[0], earL: m([lo + 12, ey]), earR: m([hi - 12, ey]), top: m([0, 0])[1], skin: idx, longHair: !!a.longHair };
});

// ---------- 몸통 ----------
Object.keys(A.torsos).forEach(n => {
  const a = A.torsos[n]; if (a.auto) a.collar = [256 - MAN[n].ox, 60 - MAN[n].oy]; if (SUF && (!(a.ages || 'ymo').includes('o') || a.bare)) return; const raw = ld(n);
  const { res, dim } = convert(n, raw, 1);
  const base = res;
  const m = p => mapPt(res, p[0], p[1]);
  const t = { w: dim.w, h: dim.h, collar: m(a.collar), drop: a.drop === undefined ? (a.auto ? (n === 'torso-c06' || n === 'torso-d04' ? 1 : 2) : 0) : a.drop, g: a.g || 'MFN', ages: a.ages || 'ymo' };
  if (a.bare) {
    t.bare = { kind: a.bare.kind, noReplace: !!a.bare.noReplace, shoulderL: m(a.bare.shoulderL), shoulderR: m(a.bare.shoulderR), variants: {} };
    const tSkin = medianSkin(raw, [a.bare.armBox.L, a.bare.armBox.R]);
    // 변형: 머리 8 × 팔 상태(both=사람 팔 둘, noL, noR, none)
    for (const mode of ['both', 'noL', 'noR', 'none']) for (let hi = 0; hi < 8; hi++) {
      const hn = 'head-0' + (hi + 1); const q = clone(raw);
      if (mode === 'noL' || mode === 'none') removeArm(q, a.bare.armBox.L, a.bare.wraps);
      if (mode === 'noR' || mode === 'none') removeArm(q, a.bare.armBox.R, a.bare.wraps);
      if (mode !== 'none') recolorSkin(q, tSkin, skinOf[hn]);
      const r = trimNative(toNative(q, U, base.phase));
      // 변형끼리 위치가 같아야 하므로 원본 몸통의 자른 위치를 쓰지 않고 별도 좌표를 저장
      save(n + '.' + mode + '.' + (hi + 1), r);
      t.bare.variants[mode + '.' + (hi + 1)] = { dx: m([0, 0])[0] - mapPt(r, 0, 0)[0], dy: m([0, 0])[1] - mapPt(r, 0, 0)[1] };
    }
  }
  meta.torsos[n + SUF] = t;
});

// ---------- 의수 ----------
// kind: full(위쪽 어깨 ~ 손), fore(아래 팔뚝). 모두 위 중앙이 붙는 점.
const ARM_SCALE = 0.85, FORE_SCALE = 0.85;
for (let i = 1; i <= 12 && !SUF; i++) {
  const n = 'arm-' + String(i).padStart(2, '0'); const raw = ld(n);
  const sc = i <= 6 ? ARM_SCALE : FORE_SCALE;
  const { res, dim } = convert(n, raw, sc); MEAN = false;
  // 위쪽 중심: 첫 8행 불투명 x 평균
  let sx = 0, c = 0; for (let y = 0; y < Math.min(4, dim.h); y++) for (let x = 0; x < dim.w; x++) if (res.png.data[px(res.png, x, y) + 3]) { sx += x; c++; }
  meta.arms[n] = { w: dim.w, h: dim.h, top: [sx / c, 1], kind: i <= 6 ? 'full' : 'fore' };
}

// ---------- 파츠 / 소품 ----------
const PS = A.parts || {};
const partTable = require('./anchors_parts.js');
for (const [n, d] of Object.entries(partTable)) {
  if (SUF && !(d.ages || 'ymo').includes('o')) continue;
  const raw = ld(n); const { res, dim } = convert(n, raw, d.s);
  const ap = d.a ? mapPt(res, d.a[0], d.a[1]) : [dim.w / 2, dim.h / 2];
  const rec = { w: dim.w, h: dim.h, a: ap, rule: d.rule, g: d.g || 'MFN', ages: d.ages || 'ymo', noHead: d.noHead || [], skinTint: !!d.skinTint, layer: d.layer || 'front' };
  if (d.skinTint) { // 피부색 덮개: 머리별 피부 변형
    const base = medianSkin(raw, null);
    for (let hi = 0; hi < 8; hi++) { const q = clone(raw); if (base) recolorSkin(q, base, skinOf['head-0' + (hi + 1)]); save(n + SUF + '.s' + (hi + 1), trimNative(toNative(q, U / (d.s * M)))); }
  }
  MEAN = false;
  (n.startsWith('part') ? meta.parts : meta.accs)[n + SUF] = rec;
}
}

fs.writeFileSync(path.join(__dirname, '..', '..', 'prototype', 'customer-data.js'), 'window.CUSTOMER_DATA = ' + JSON.stringify(meta) + ';\n');
console.log('완료', fs.readdirSync(OUT).length, '개 PNG');
