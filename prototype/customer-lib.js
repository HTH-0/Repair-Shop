// 손님 합성 공용 코드(customer-compose.html, scene-test.html이 같이 씀). customer-data.js를 먼저 불러온다.
const D = window.CUSTOMER_DATA, DIR = '../art/final/native/';
const FW = 76, FH = 90;           // 한 명의 작업 영역(점 단위)
const cache = {};
function img(name) { return cache[name] || (cache[name] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = DIR + name + '.png'; })); }
let S = 1;
function rng(seed) { let s = (seed * 2654435761) >>> 0; const f = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; for (let i = 0; i < 8; i++) f(); return f; }
const pick = (r, a) => a[Math.floor(r() * a.length)];

const base = k => !k.endsWith('.o');
function makeCustomer(r, o) {
  const head = pick(r, Object.keys(D.heads).filter(base)), H0 = D.heads[head], old = H0.age === 'o';
  const ok = (it, name) => (H0.g === 'N' || it.g.includes(H0.g)) && it.ages.includes(H0.age) && !(it.noHead || []).includes(name);
  const tl = Object.keys(D.torsos).filter(base).filter(k => ok(D.torsos[k], ''));
  const tw = tl.flatMap(k => /^torso-[cd]/.test(k) ? [k, k, k] : [k]); // 일상복 가중치 3배
  const torso = pick(r, tw);
  const c = { head, torso, old, parts: [], accs: [], arms: {} };
  const T = D.torsos[torso];
  if (T.bare && !T.bare.noReplace && o.arms && r() < .7) { // 의수로 바꿈
    const side = pick(r, ['L', 'R', 'LR']);
    c.armMode = side === 'L' ? 'noL' : side === 'R' ? 'noR' : 'none';
    const pool = Object.keys(D.arms).filter(n => D.arms[n].kind === T.bare.kind);
    if (side.includes('L')) c.arms.L = pick(r, pool);
    if (side.includes('R')) c.arms.R = pick(r, pool);
  } else c.armMode = 'both';
  if (o.parts && r() < .6) { const n = Object.keys(D.parts).filter(base).filter(k => ok(D.parts[k], head)); if (n.length) c.parts.push(pick(r, n)); }
  if (o.accs) {
    const n = Object.keys(D.accs).filter(base).filter(k => ok(D.accs[k], head)); const k = pick(r, [0, 1, 1, 1, 2]);
    const used = new Set();
    for (let i = 0; i < k; i++) { const a = pick(r, n); const rule = D.accs[a].rule; if (used.has(rule) || (rule === 'headset' && used.has('hat')) || (rule === 'hat' && used.has('headset')) || (rule === 'hat' && used.has('brow')) || (rule === 'brow' && used.has('hat')) || (rule === 'mouth' && c.parts.some(p => D.parts[p].rule === 'jaw'))) continue; used.add(rule); c.accs.push(a); }
  }
  return c;
}

async function draw(canvas, c) {
  const x = canvas.getContext('2d'); x.imageSmoothingEnabled = false; x.clearRect(0, 0, canvas.width, canvas.height);
  x.save(); x.scale(S, S);
  const nm = n => c.old ? n + '.o' : n;
  const T = D.torsos[nm(c.torso)], H = D.heads[nm(c.head)], hi = D.heads[c.head].skin + 1;
  const tx = Math.round((FW - T.w) / 2), ty = 44 + (c.old ? D.torsos[c.torso].h - T.h : 0);
  const put = (im, px, py, flip) => { if (!im) return; px = Math.round(px); py = Math.round(py); if (flip) { x.save(); x.translate(px + im.width, py); x.scale(-1, 1); x.drawImage(im, 0, 0); x.restore(); } else x.drawImage(im, px, py); };
  // 몸통
  if (T.bare) {
    const key = c.armMode + '.' + hi, v = T.bare.variants[key];
    put(await img(c.torso + '.' + key), tx + v.dx, ty + v.dy);
  } else put(await img(nm(c.torso)), tx, ty);
  // 의수
  for (const side of ['L', 'R']) if (c.arms[side]) {
    const A = D.arms[c.arms[side]], sh = T.bare['shoulder' + side], flip = side === 'R';
    const ax = tx + sh[0] - (flip ? A.w - A.top[0] : A.top[0]);
    put(await img(c.arms[side]), ax, ty + sh[1] - A.top[1], flip);
  }
  // 머리
  const hx = tx + T.collar[0] - H.neck[0], hy = ty + T.collar[1] + T.drop - H.neck[1];
  put(await img(nm(c.head)), hx, hy);
  const P = (name, ax, ay, flip) => { const d = D.parts[nm(name)] || D.accs[nm(name)]; return img(d.skinTint ? nm(name) + '.s' + hi : nm(name)).then(im => { put(im, ax - (flip ? d.w - d.a[0] : d.a[0]), ay - d.a[1], flip); }); };
  const eyeY = (H.eyeL[1] + H.eyeR[1]) / 2, cx = H.cx;
  for (const n of c.parts) {
    const d = D.parts[nm(n)], left = (n.charCodeAt(6) % 2) === 0;
    if (d.rule === 'eye') { const e = left ? H.eyeL : H.eyeR; await P(n, hx + e[0], hy + e[1]); }
    else if (d.rule === 'ear') { const e = left ? H.earL : H.earR; await P(n, hx + e[0], hy + e[1], !left); }
    else if (d.rule === 'jaw') await P(n, hx + cx, hy + H.chin - 1);
  }
  const front = [];
  for (const n of c.accs) {
    const d = D.accs[nm(n)];
    if (d.rule === 'mouth') await P(n, hx + cx, hy + H.mouth);
    else if (d.rule === 'eyes') await P(n, hx + cx, hy + eyeY);
    else if (d.rule === 'brow') await P(n, hx + cx, hy + eyeY - 7);
    else if (d.rule === 'cheek') await P(n, hx + H.eyeR[0], hy + eyeY + 4);
    else if (d.rule === 'faceline') await P(n, hx + cx, hy + eyeY + 3);
    else if (d.rule === 'ear') await P(n, hx + H.earL[0], hy + H.earL[1] + 2);
    else if (d.rule === 'scarf') await P(n, tx + T.collar[0], ty + T.collar[1] + 1);
    else front.push(n);
  }
  for (const n of front) { const d = D.accs[nm(n)];
    if (d.rule === 'headset') { const im = await img(nm(n)); put(im, hx + cx - d.w / 2, hy + eyeY + 3 - d.h * .62); }
    else if (d.rule === 'hat') { const im = await img(nm(n)); put(im, hx + cx - d.w / 2, hy + eyeY - 8 - d.h * .72); } }
  if (c.cal) { x.fillStyle='rgba(255,0,0,.9)'; x.fillRect(Math.round(tx+T.collar[0]),ty,0.3,60); x.fillStyle='lime'; x.fillRect(Math.round(hx+H.neck[0]),hy,0.3,50); }
  x.restore();
}

