/* 회선 청진기 화면(M1). 패킷 목록 / 상세 / 바이트 3단, 필터 입력줄(자동완성·이력), 시간별 개요 그래프, 접수 대화, 마크, 진단서, 사후 해설. 직접 작성. */
(function () {
  'use strict';
  const G = PacketGen, F = PacketFilter, B = PacketBuild, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ROW = 28, EMBED = new URLSearchParams(location.search).get('embed') === '1', P0 = new URLSearchParams(location.search);
  const NIGHT = P0.get('night') === '1', WHO = P0.get('who') || '손님', FEE = +(P0.get('fee') || 0), PRE = (P0.get('asked') || '').split(',').filter(Boolean);   // 밤 분석(가게에서 엶): 낮에 물은 질문만 메모에 남는다
  let C, view = [], flt = F.compile(''), matchHourly = [], sel = null, range = null, marks = new Map(), hist = [], hpos = -1, asked = {}, firstEv = null, curD = null, hl = null, sugIdx = -1, sugList = [], openState = new Map(), submitted = false, dragFrom = null;

  // 장비 틀 그림(art/tools/build_analyzer_frame.py가 v3/analyzer-frame.png·.js를 만든다)의 구멍에 분석 패널을 맞춘다
  const FX = 8, FY = 100;
  // 두 가지 보기(본인: "화면 누르면 화면만 볼 수 있게 하던가, 쓸모없는 부분으로 화면 차지하는 게 너무 많음"):
  //  desk   = 책상(노트북 + 진단서 + 접수 메모). 진단서를 쓰고 손님 진술을 볼 때
  //  screen = 화면만 크게. 노트북 화면이 무대를 거의 채우고 진단서·메모는 잠시 치운다(⤢ 버튼, Esc로 돌아옴)
  // entry = 들어온 직후(카메라가 조금 물러나 키보드가 보임), desk = 분석 중(뚜껑이 왼쪽 공간을 채움, 키보드는 아래로 빠짐), screen = 화면만 크게
  let MODE = 'entry';
  function frameRect(F) {
    const [hx, hy, hw, hh] = F.hole;
    if (MODE === 'screen') { const k = Math.min(1840 / hw, 1010 / hh), tw = Math.round(hw * k), th = Math.round(hh * k), tx = Math.round((1920 - tw) / 2), ty = Math.round((1080 - th) / 2); return { k, fx: tx - hx * k, fy: ty - hy * k, sx: tx, sy: ty, sw: tw, sh: th }; }   // 가로·세로 둘 다 무대 안에 들어가게(화면이 3:2가 된 뒤 세로가 넘쳤음)
    const fx = F.pos ? F.pos[0] : FX, fy = F.pos ? F.pos[1] : (F.bottom ? 1080 - F.h : FY);   // pos가 있으면 그 자리(노트북이 무대 밖으로 잘림)
    if (MODE === 'entry') { const k = 0.82, lidW = 1448, ox = 22 + lidW * (1 - k) / 2, ex = ox + (fx - 22) * k, ey = 22 + (fy - 22) * k; return { k, fx: ex, fy: ey, sx: ex + hx * k, sy: ey + hy * k, sw: hw * k, sh: hh * k }; }
    return { k: 1, fx, fy, sx: fx + hx, sy: fy + hy, sw: hw, sh: hh };
  }
  function placeFrame() { const key = P0.get('frame'), F = (key && window.ANALYZER_FRAMES && window.ANALYZER_FRAMES[key]) || window.ANALYZER_FRAME; if (!F) return; const f = $('frame'), sc = $('screen'); if (F.img && !f.src.endsWith(F.img)) f.src = F.img;
    const r = frameRect(F);
    Object.assign(f.style, { left: r.fx + 'px', top: r.fy + 'px', width: F.w * r.k + 'px', height: F.h * r.k + 'px' });
    Object.assign(sc.style, { left: r.sx - 3 + 'px', top: r.sy - 3 + 'px', width: r.sw + 6 + 'px', height: r.sh + 6 + 'px' });
    $('scene').classList.toggle('zoomed', MODE === 'screen'); $('scene').classList.toggle('entrymode', MODE === 'entry'); const zb = $('zoombtn'); if (zb) zb.textContent = MODE === 'screen' ? '⤡ 돌아가기' : '⤢ 자세히 보기'; }
  const startWork = () => { if (MODE === 'entry') setMode('desk'); };   // 화면을 처음 누르면 카메라가 다가가 키보드가 빠짐(본인: "처음엔 키보드가 보였다가 실제 패킷 분석 들어갈 때는 키보드 부분 딱 없어지면")
  function setMode(m) { if (m === MODE) return; MODE = m; placeFrame(); setTimeout(() => { drawOverview(); paintRows(); }, 480); }
  // 진단서 클립보드: 그림의 종이 줄(CLIPBOARD.lines)에 입력칸을 하나씩 얹는다
  function placeClip() { const C2 = window.CLIPBOARD; if (!C2) return; const [cx, cy] = C2.pos, [px0, py0, px1] = C2.paper, m = 18, w = px1 - px0 - 2 * m, at = (el, x, y, ww, hh) => Object.assign($(el).style, { left: x + 'px', top: y + 'px', width: ww + 'px', ...(hh ? { height: hh + 'px' } : {}) });
    Object.assign($('clip').style, { left: cx + 'px', top: cy + 'px', width: C2.w + 'px' }); at('sheet', 0, 0, 0);
    at('stitle', cx + px0 + m, cy + C2.lines[0] - 64, w);
    ['f1', 'f2', 'f3', 'f4'].forEach((id, i) => at(id, cx + px0 + m, cy + C2.lines[i] - 30, w));
    if (C2.box) { const [bx0, by0, bx1, by1] = C2.box; at('stamp', cx + bx0, cy + by0, bx1 - bx0, by1 - by0); } }
  function fit() { const k = Math.min(innerWidth / 1920, innerHeight / 1080), ox = (innerWidth - 1920 * k) / 2, oy = (innerHeight - 1080 * k) / 2; $('scene').style.transform = `translate(${ox}px,${oy}px) scale(${k})`; }
  const say = (who, t) => `<div class="say${who === '나' ? ' me' : ''}">${who === '나' ? '' : '“'}${esc(t)}${who === '나' ? '' : '”'}</div>`;

  /* ── 사건 시작 ── */
  function newCase(type, seed, grade) {
    if (type === 'random') { const x = Math.random(); type = x < 0.5 ? 'scan' : x < 0.75 ? 'upload' : 'normal'; }
    C = G.makeCase({ type, seed, grade, model: NIGHT && P0.get('model') ? P0.get('model') : undefined, variant: P0.get('variant') || undefined });   // variant: 마지막 사건(가게가 기운 쪽) sel = null; range = null; marks = new Map(); asked = {}; firstEv = null; hl = null; curD = null; submitted = false; openState = new Map();
    $('cseed').value = C.seed; $('fin').value = ''; flt = F.compile(''); hist = []; hpos = -1;
    const d = C.device; $('dev').innerHTML = `${d.model} (${esc(d.host)}) · fw ${d.fw}<br>${d.ip} · ${esc(d.zone)}<br>캡처 72시간 · ${C.packets.length.toLocaleString()}개 패킷`;
    $('quote').innerHTML = `<small>${C.type === 'final' ? '메모' : '손님'}</small>“${esc(C.statement.say)}”`; $('status').innerHTML = `<span class="lb">밤 분석 · 마감 후</span><br>사건 #<b>${C.seed}</b> · <b>${d.model}</b><br><span class="lb">D1 그저께 · D2 어제 · D3 오늘</span>`;
    $('talk').innerHTML = say(NIGHT ? WHO : '손님', C.statement.say); $('rmsg').textContent = '';
    $('talk').previousElementSibling.textContent = C.type === 'final' ? '메모 · 내 가게 단말' : '접수 때 손님 진술 · 묻기 (공짜)';
    if (NIGHT) { for (const k of PRE) if (C.statement.ask[k]) { asked[k] = true; $('talk').insertAdjacentHTML('beforeend', (C.type === 'final' ? '' : say('나', Q.find(q => q[0] === k)[1])) + say(WHO, C.statement.ask[k])); } }   // 마지막 사건은 묻는 사람 없이 메모만
    $('sbinfo').innerHTML = `사건 #${C.seed} · 기기 ${d.model} · ${d.ip}<br>기록 72시간 · ${C.packets.length.toLocaleString()}개 패킷<div class="q">“${esc(C.statement.say)}”</div>`;
    if (MODE !== 'entry') setMode('entry');   // 새 사건은 다시 노트북 앞(안내 화면)에서 시작   // 밤이라 손님은 없고, 낮에 접수한 진술이 메모로 남아 있다
    renderQs(); renderMarks(); renderReport(); recompute(); detail(); setStat();
    $('list').scrollTop = 0;
  }
  const Q = [['when', '언제 그랬는지 물어본다'], ['part', '새로 단 부품이 있는지 물어본다'], ['what', '그때 무엇을 하고 있었는지 물어본다']];
  function renderQs() {
    if (NIGHT) { $('qs').innerHTML = `<p class="nq">${C.type === 'final' ? '내 가게 단말이다. 들을 손님은 없고, 메모와 통지서가 전부다.' : `${PRE.length ? '' : '낮에 아무것도 묻지 않았다. '}손님은 낮에 돌아갔다. 더 물을 수 없다.`}</p>`; return; }   // 밤엔 손님이 없다
    $('qs').innerHTML = Q.filter(([k]) => !asked[k]).map(([k, l]) => `<button class="qbtn" data-q="${k}">${l}</button>`).join('');   // 물은 질문은 대화에 남으니 버튼은 없앰
    $('qs').querySelectorAll('button').forEach(b => b.onclick = () => {
      const k = b.dataset.q; asked[k] = true; const lab = Q.find(q => q[0] === k)[1];
      $('talk').insertAdjacentHTML('beforeend', say('나', lab) + say('손님', C.statement.ask[k])); renderQs();
    });
  }

  /* ── 필터와 보기 범위 ── */
  function recompute() {
    const lo = range ? range[0] * 3600 : -1, hi = range ? (range[1] + 1) * 3600 : Infinity;
    view = C.packets.filter(p => p.t >= lo && p.t < hi && flt.match(p));
    matchHourly = new Array(C.hours).fill(0); C.packets.forEach(p => { if (flt.match(p)) matchHourly[Math.min(C.hours - 1, Math.floor(p.t / 3600))]++; });
    $('spacer').style.height = view.length * ROW + 'px'; paintRows(); drawOverview(); setStat(); rangeChip();
  }
  function setStat() {
    const el = $('fstat'), src = $('fin').value.trim();
    if (!flt.ok) { el.className = 'bad'; el.textContent = '필터 오류: ' + flt.error; return; }
    el.className = 'ok'; el.innerHTML = (src ? '필터 적용 · ' : '필터 없음 · ') + `<b id="fcount">${shownCount.toLocaleString()}</b> / ${C.packets.length.toLocaleString()} 패킷` + (range ? ' (보기 범위 안)' : '');
    countTo(view.length);
  }
  let shownCount = 0, countRaf = null, countEnd = null;
  function countTo(n) {                                        // 필터를 걸면 남은 패킷 수가 카운터처럼 줄어든다(11-27). 끝값은 타이머로도 꼭 맞춘다(프레임이 안 도는 환경)
    cancelAnimationFrame(countRaf); clearTimeout(countEnd); const from = shownCount, t0 = performance.now(), dur = Math.abs(n - from) > 20 ? 420 : 0;
    const put = v => { shownCount = v; const b = $('fcount'); if (b) b.textContent = v.toLocaleString(); };
    if (!dur) { put(n); return; }
    const step = () => { const k = Math.max(0, Math.min(1, (performance.now() - t0) / dur)); put(Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) countRaf = requestAnimationFrame(step); };
    countRaf = requestAnimationFrame(step); countEnd = setTimeout(() => { cancelAnimationFrame(countRaf); put(n); }, dur + 60);
  }
  let ftimer = null;
  function applyFilter(src, push) {
    const f = F.compile(src); $('fin').classList.toggle('bad', !f.ok);
    if (f.ok) { const before = view.length; flt = f; recompute(); if (push && view.length !== before) SFX.play('filter'); if (push && src.trim() && hist[hist.length - 1] !== src.trim()) { hist.push(src.trim()); } hpos = -1; }
    else { $('fstat').className = 'bad'; $('fstat').textContent = '필터 오류: ' + f.error; if (push) SFX.play('error'); }
  }
  function setFilter(src) { $('fin').value = src; applyFilter(src, true); showSug(); }
  function addFilter(expr) { const cur = $('fin').value.trim(); setFilter(!cur ? expr : (/\|\|/.test(cur) ? `(${cur}) && ${expr}` : `${cur} && ${expr}`)); }
  const CHIPS = [['tcp', 'tcp'], ['udp', 'udp'], ['icmp', 'icmp'], ['dns', 'dns'], ['ntp', 'ntp'], ['tls', 'tls'], ['http', 'http'], ['연결 시도(SYN)', 'tcp.flags.syn == 1 && tcp.flags.ack == 0'], ['거부(RST)', 'tcp.flags.rst == 1'], ['중계소 밖에서 온 것', 'ip.src != 10.7.0.0/16']];
  function renderChips() {
    $('chips').innerHTML = '<span class="hint" title="버튼은 필터 문장을 만들어 입력줄에 넣는다. 이미 필터가 있으면 && 로 더한다">빠른 필터 <small>(누를 때마다 더해짐)</small></span>' + CHIPS.map(([l, e], i) => `<button class="chip" data-i="${i}" title="${esc(e)}">${esc(l)}</button>`).join('') + '<button class="chip x" id="fclr">필터 지우기</button><span id="rng"></span>';
    $('chips').querySelectorAll('.chip[data-i]').forEach(b => b.onclick = () => { const had = $('fin').value.trim(); addFilter(CHIPS[+b.dataset.i][1]);
      $('sug').style.display = 'none';   // 빠른 필터를 눌렀을 때는 자동완성 상자를 띄우지 않는다(칩을 가렸음)
      if (had && !view.length && $('fstat').className !== 'bad') $('fstat').insertAdjacentHTML('beforeend', ' <span style="color:#ffb36b">· 앞의 필터에 더해져 겹치는 게 없다. [필터 지우기] 뒤 다시 눌러 보자</span>');   // 12-02: 겹쳐서 0개가 된 걸 몰랐음
    });
    $('fclr').onclick = () => { $('fin').value = ''; range = null; applyFilter('', false); };
  }
  function rangeChip() { const r = $('rng'); if (!r) return; r.innerHTML = range ? ` 보기 범위: D${Math.floor(range[0] / 24) + 1} ${String(range[0] % 24).padStart(2, '0')}시 ~ D${Math.floor(range[1] / 24) + 1} ${String(range[1] % 24).padStart(2, '0')}시 <button class="chip x" id="rclr">범위 해제</button>` : ''; if (range) $('rclr').onclick = () => { range = null; recompute(); }; }

  /* 자동완성과 이력 */
  function showSug() {
    const v = $('fin').value, caret = $('fin').selectionStart; sugList = F.suggest(v.slice(0, caret)); sugIdx = sugList.length ? 0 : -1;
    const el = $('sug'); if (!sugList.length) { el.style.display = 'none'; return; }
    el.innerHTML = sugList.map((s, i) => `<div class="${i === sugIdx ? 'on' : ''}" data-i="${i}">${esc(s.name)}<small>${esc(s.desc)}</small></div>`).join(''); el.style.display = 'block';
    el.querySelectorAll('div').forEach(d => d.onmousedown = e => { e.preventDefault(); acceptSug(+d.dataset.i); });
  }
  function acceptSug(i) { const s = sugList[i]; if (!s) return; const inp = $('fin'), caret = inp.selectionStart, head = inp.value.slice(0, caret), tail = inp.value.slice(caret); inp.value = head.slice(0, head.length - s.replace.length) + s.name + ' ' + tail; $('sug').style.display = 'none'; applyFilter(inp.value, false); inp.focus(); }
  function bindFilterInput() {
    const inp = $('fin');
    inp.addEventListener('input', () => { clearTimeout(ftimer); ftimer = setTimeout(() => applyFilter(inp.value, false), 140); showSug(); });
    inp.addEventListener('blur', () => setTimeout(() => { $('sug').style.display = 'none'; }, 120));
    inp.addEventListener('keydown', e => {
      const open = $('sug').style.display === 'block';
      if (e.key === 'Tab' && open) { e.preventDefault(); acceptSug(sugIdx); }
      else if (e.key === 'ArrowDown' && open) { e.preventDefault(); sugIdx = (sugIdx + 1) % sugList.length; paintSug(); }
      else if (e.key === 'ArrowUp' && open) { e.preventDefault(); sugIdx = (sugIdx - 1 + sugList.length) % sugList.length; paintSug(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (hist.length) { hpos = hpos < 0 ? hist.length - 1 : Math.max(0, hpos - 1); inp.value = hist[hpos]; applyFilter(inp.value, false); } }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (hpos >= 0) { hpos++; inp.value = hpos >= hist.length ? '' : hist[hpos]; if (hpos >= hist.length) hpos = -1; applyFilter(inp.value, false); } }
      else if (e.key === 'Enter') { e.preventDefault(); $('sug').style.display = 'none'; clearTimeout(ftimer); applyFilter(inp.value, true); }
      else if (e.key === 'Escape') { $('sug').style.display = 'none'; inp.blur(); }
    });
  }
  function paintSug() { $('sug').querySelectorAll('div').forEach((d, i) => d.classList.toggle('on', i === sugIdx)); }

  /* ── 개요 그래프(회선 맥박) ── */
  function drawOverview() {
    const cv = $('ov'), dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
    cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
    const pad = 46, bw = (W - pad - 14) / C.hours, top = 24, bot = H - 20, max = Math.max(...C.hourly, 1), hot = !flt.empty, dim = 'rgba(244,239,228,.5)';
    g.font = '13px "Pretendard","Apple SD Gothic Neo","Noto Sans KR",sans-serif'; g.fillStyle = dim;
    for (let d = 0; d < 3; d++) { g.fillText(`D${d + 1} ${G.DAYWORD[d]}`, pad + d * 24 * bw + 6, 17); g.fillStyle = 'rgba(244,239,228,.12)'; g.fillRect(pad + d * 24 * bw, 4, 1, bot - 2); g.fillStyle = dim; }
    for (let h = 0; h < C.hours; h += 6) g.fillText(String(h % 24), pad + h * bw + 1, bot + 16);
    g.fillText(String(max), 8, top + 10); g.fillText('0', 24, bot);
    if (range) { g.fillStyle = 'rgba(159,211,255,.16)'; g.fillRect(pad + range[0] * bw, 4, (range[1] - range[0] + 1) * bw, bot); }
    const pts = [];
    for (let h = 0; h < C.hours; h++) {
      const x = pad + h * bw, th = Math.max(1, (C.hourly[h] / max) * (bot - top)), mh = matchHourly[h] ? Math.max(3, (matchHourly[h] / max) * (bot - top)) : 0;
      g.fillStyle = hot ? 'rgba(244,239,228,.13)' : 'rgba(244,239,228,.34)'; g.fillRect(x + 1, bot - th, bw - 2, th);
      if (hot && mh) { g.fillStyle = '#F2B257'; g.fillRect(x + 1, bot - mh, bw - 2, mh); }
      pts.push([x + bw / 2, bot - (hot ? mh : th)]);
    }
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = hot ? 'rgba(244,239,228,.85)' : 'rgba(244,239,228,.55)'; g.lineWidth = 1.5; g.stroke();
    cv._geo = { pad, bw };
  }
  function hourAt(e) { const cv = $('ov'), r = cv.getBoundingClientRect(), g = cv._geo; if (!g) return 0; const sx = r.width / cv.clientWidth; return Math.max(0, Math.min(C.hours - 1, Math.floor(((e.clientX - r.left) / sx - g.pad) / g.bw))); }
  function bindOverview() {
    const cv = $('ov');
    cv.addEventListener('mousedown', e => { dragFrom = hourAt(e); range = [dragFrom, dragFrom]; recompute(); });
    cv.addEventListener('mousemove', e => {
      const h = hourAt(e); $('ovinfo').textContent = `D${Math.floor(h / 24) + 1} ${String(h % 24).padStart(2, '0')}시 · 전체 ${C.hourly[h]} · 필터 일치 ${matchHourly[h] || 0}  (끌어서 범위 선택, 두 번 눌러 해제)`;
      if (dragFrom != null && e.buttons) { range = [Math.min(dragFrom, h), Math.max(dragFrom, h)]; recompute(); }
    });
    window.addEventListener('mouseup', () => { dragFrom = null; });
    cv.addEventListener('dblclick', () => { range = null; recompute(); });
    window.addEventListener('resize', () => { fit(); drawOverview(); paintRows(); });
  }

  /* ── 패킷 목록(필요한 줄만 그림) ── */
  function rowHtml(p, i) {
    const pr = (p.app || p.transport).toUpperCase(), isMk = marks.has(p.no);
    return `<div class="row${sel && sel.no === p.no ? ' sel' : ''}${isMk ? ' mk' : ''}${p.flags && p.flags.rst ? ' rst' : ''}" style="top:${i * ROW}px" data-no="${p.no}"><span>${p.no}</span><span>${G.fmtTime(p.t)}</span><span title="${esc(G.zoneOf(p.src))}">${p.src}</span><span title="${esc(G.zoneOf(p.dst))}">${p.dst}</span><span class="p-${pr}">${pr}</span><span>${p.len}</span><span>${esc(p.info)}</span></div>`;
  }
  function paintRows() {
    const L = $('list'), top = L.scrollTop, h = L.clientHeight, a = Math.max(0, Math.floor(top / ROW) - 6), z = Math.min(view.length, Math.ceil((top + h) / ROW) + 6);
    let html = ''; for (let i = a; i < z; i++) html += rowHtml(view[i], i); $('spacer').innerHTML = html;
  }
  function select(p, scroll) { sel = p; hl = null; openState = new Map(); paintRows(); detail(); if (scroll) { const i = view.indexOf(p); if (i >= 0) { const L = $('list'); if (i * ROW < L.scrollTop || (i + 1) * ROW > L.scrollTop + L.clientHeight - 6) L.scrollTop = Math.max(0, i * ROW - 3 * ROW); } } }
  function bindList() {
    const L = $('list'); L.addEventListener('scroll', paintRows);
    L.addEventListener('click', e => { const r = e.target.closest('.row'); if (r) { select(C.packets[+r.dataset.no - 1]); L.focus(); } });
    L.addEventListener('dblclick', e => { const r = e.target.closest('.row'); if (r) toggleMark(+r.dataset.no); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && MODE === 'screen' && $('sug').style.display !== 'block') { setMode('desk'); return; }
      if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'm' || e.key === 'M') { if (sel) toggleMark(sel.no); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!view.length) return; e.preventDefault(); const i = sel ? view.indexOf(sel) : -1, n = Math.max(0, Math.min(view.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); select(view[n], true); }
    });
  }
  function jumpTo(no) {
    const p = C.packets[no - 1]; if (!p) return;
    if (!view.includes(p)) { $('fin').value = ''; range = null; applyFilter('', false); }
    select(p, true); const i = view.indexOf(p); if (i >= 0) $('list').scrollTop = Math.max(0, i * ROW - 3 * ROW);
  }

  /* ── 상세와 바이트 ── */
  function detail() {
    const dt = $('detail'), keep = dt.scrollTop;
    if (!sel) { dt.innerHTML = '<div class="empty">줄을 눌러 고른다. 필드를 누르면 아래 바이트에서 그 부분이 밝아진다.</div>'; $('bytes').innerHTML = ''; $('selbtns').innerHTML = ''; return; }
    curD = B.dissect(sel, G.zoneOf);
    dt.innerHTML = tree(curD.tree, ''); dt.scrollTop = keep;
    dt.querySelectorAll('.tl').forEach(el => el.onclick = () => {
      const id = el.dataset.id, kids = el.dataset.k === '1'; if (kids) openState.set(id, !(openState.has(id) ? openState.get(id) : defOpen(id)));
      hl = el.dataset.r ? el.dataset.r.split(',').map(Number) : null; detail();
    });
    $('selbtns').innerHTML = `<button data-a="rip" title="진단서의 공격자 IP에 이 줄의 출발지를 적는다">→IP</button><button data-a="rt" title="진단서의 첫 증거 시각에 이 줄을 적는다">→시각</button><button data-a="mk">${marks.has(sel.no) ? '마크 해제' : '마크'}(M)</button><button data-a="src">출발지로 필터</button><button data-a="dst">목적지로 필터</button>` + (sel.sport ? '<button data-a="port">목적지 포트로 필터</button>' : '');
    $('selbtns').querySelectorAll('button').forEach(b => b.onclick = () => {
      const a = b.dataset.a; if (a === 'rip') { if ($('rip').disabled) return; $('rip').value = sel.src; b.textContent = '적었다 ✓'; } else if (a === 'rt') { firstEv = sel; $('rt').textContent = `${G.fmtTime(sel.t)} (No.${sel.no})`; b.textContent = '적었다 ✓'; } else if (a === 'mk') toggleMark(sel.no); else if (a === 'src') addFilter(`ip.src == ${sel.src}`); else if (a === 'dst') addFilter(`ip.dst == ${sel.dst}`); else if (a === 'port') addFilter(`${sel.transport}.dstport == ${sel.dport}`);
    });
    bytes();
  }
  const defOpen = id => id.split('.').length > 1 ? true : (+id >= 2);
  function tree(nodes, path) {
    return nodes.map((n, i) => {
      const id = path + i, k = n.children.length, open = openState.has(id) ? openState.get(id) : defOpen(id), on = hl && n.range && n.range[0] === hl[0] && n.range[1] === hl[1];
      return `<div class="tn"><div class="tl${on ? ' on' : ''}" data-id="${id}" data-k="${k ? 1 : 0}" data-r="${n.range ? n.range.join(',') : ''}">${k ? (open ? '▾' : '▸') : '·'} ${esc(n.title)}</div>${k && open ? `<div class="tc">${tree(n.children, id + '.')}</div>` : ''}</div>`;
    }).join('');
  }
  function bytes() {
    const b = curD.bytes, a = hl ? hl[0] : -1, z = hl ? hl[0] + hl[1] : -1; let out = '';
    for (let o = 0; o < b.length; o += 16) {
      let hx = '', asc = '';
      for (let j = 0; j < 16; j++) {
        const i = o + j; if (i >= b.length) { hx += '   ' + (j === 7 ? ' ' : ''); continue; }
        const inH = i >= a && i < z, h = b[i].toString(16).padStart(2, '0'), c = b[i] >= 32 && b[i] < 127 ? esc(String.fromCharCode(b[i])) : '.';
        hx += (inH ? `<span class="hl">${h}</span>` : h) + ' ' + (j === 7 ? ' ' : ''); asc += inH ? `<span class="hl">${c}</span>` : c;
      }
      out += `<span class="off">${o.toString(16).padStart(4, '0')}</span>  ${hx} ${asc}\n`;
    }
    $('bytes').innerHTML = out;
  }

  /* ── 마크 ── */
  function toggleMark(no) { SFX.play('mark'); if (marks.has(no)) marks.delete(no); else marks.set(no, ''); renderMarks(); paintRows(); if (sel && sel.no === no) detail(); }
  function renderMarks() {
    const el = $('marks'); if (!marks.size) { el.innerHTML = '<div class="dev">줄을 두 번 누르거나 M 키로 마크한다.</div>'; return; }
    el.innerHTML = [...marks.entries()].sort((a, b) => a[0] - b[0]).map(([no, note]) => { const p = C.packets[no - 1]; return `<div class="mrow"><a data-j="${no}">No.${no}</a><span class="dev">${G.fmtTime(p.t).slice(0, 11)}</span><input data-n="${no}" value="${esc(note)}" placeholder="메모"><a data-x="${no}">✕</a></div>`; }).join('');
    el.querySelectorAll('[data-j]').forEach(a => a.onclick = () => jumpTo(+a.dataset.j)); el.querySelectorAll('[data-x]').forEach(a => a.onclick = () => toggleMark(+a.dataset.x));
    el.querySelectorAll('input').forEach(i => i.oninput = () => marks.set(+i.dataset.n, i.value));
  }

  /* ── 진단서와 해설 ── */
  function renderReport() {
    $('rv').innerHTML = '<option value="">— 판정 고르기 —</option>' + G.VERDICTS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
    $('ra').innerHTML = '<option value="">— 조치 고르기 —</option>' + G.ACTIONS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
    $('rip').value = ''; $('rt').textContent = '—';
    fancySelect($('rv')); fancySelect($('ra'));
    $('rv').onchange = syncIp; syncIp();
  }
  function syncIp() {                                            // 12-12: 판정이 '이상 없음'이면 공격자도 없다 → IP 칸을 비우고 흐리게
    const none = $('rv').value === 'normal'; if (none) $('rip').value = '';
    $('rip').disabled = $('rpick').disabled = none; $('f2').style.opacity = none ? 0.4 : '';
    $('rip').placeholder = none ? '이상 없음 · 공격자 없음' : '줄에서 고르거나 직접 적기';
  }
  /* 12-02(외관): 브라우저 기본 선택 상자 대신 진단서 종이 위에 펼쳐지는 목록. 값은 숨긴 <select>에 그대로 둔다(채점 코드는 그대로) */
  function fancySelect(sel) {
    const old = sel.parentElement.querySelector('.fsel'); if (old) old.remove();
    sel.style.display = 'none';
    const box = document.createElement('div'); box.className = 'fsel'; sel.after(box);
    const draw = open => {
      const cur = sel.options[sel.selectedIndex];
      box.innerHTML = `<div class="fv${sel.value ? '' : ' ph'}">${esc(cur ? cur.text : '')}<span class="ar">${open ? '▴' : '▾'}</span></div>`
        + (open ? `<div class="fl">${[...sel.options].filter(o => o.value).map(o => `<div class="fo${o.value === sel.value ? ' on' : ''}" data-v="${o.value}">${esc(o.text)}</div>`).join('')}</div>` : '');
      box.classList.toggle('open', open);
      box.querySelectorAll('.fo').forEach(o => o.onclick = e => { e.stopPropagation(); sel.value = o.dataset.v; sel.dispatchEvent(new Event('change', { bubbles: true })); SFX.play('mark'); draw(false); });
    };
    box.onclick = e => { e.stopPropagation(); const open = !box.classList.contains('open'); document.querySelectorAll('.fsel.open').forEach(b => b !== box && b.click()); SFX.play('click'); draw(open); };
    sel.addEventListener('change', () => draw(box.classList.contains('open')));
    draw(false);
  }
  document.addEventListener('click', () => document.querySelectorAll('.fsel.open').forEach(b => b.click()));
  /* 12-02(외관): 브라우저 기본 말풍선(title) 대신 게임식 말풍선. title은 처음 올릴 때 data-tip으로 옮긴다 */
  (function gameTips() {
    const tip = document.createElement('div'); tip.id = 'gtip'; document.body.appendChild(tip);
    document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('[title],[data-tip]'); if (!el) { tip.style.display = 'none'; return; }
      if (el.hasAttribute('title')) { el.dataset.tip = el.getAttribute('title'); el.removeAttribute('title'); }
      if (!el.dataset.tip) { tip.style.display = 'none'; return; } tip.textContent = el.dataset.tip; tip.style.display = 'block'; });
    document.addEventListener('mousemove', e => { if (tip.style.display !== 'block') return; const w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.min(innerWidth - w - 8, e.clientX + 14) + 'px'; tip.style.top = (e.clientY + 18 + h > innerHeight ? e.clientY - h - 10 : e.clientY + 18) + 'px'; });
    document.addEventListener('mousedown', () => { tip.style.display = 'none'; });
  })();
  function submit() {
    const r = { verdict: $('rv').value, ip: $('rip').value.trim(), t: firstEv ? firstEv.t : null, action: $('ra').value };
    if (!r.verdict || !r.action) { $('rmsg').textContent = '판정과 조치를 골라야 제출할 수 있다.'; return; }
    $('rmsg').textContent = '';
    SFX.play('stamp'); const cl = $('clip'); cl.classList.remove('thud'); void cl.offsetWidth; cl.classList.add('thud');
    submitted = true; const T = C.truth, res = G.gradeReport(C, r), vl = Object.fromEntries(G.VERDICTS), al = Object.fromEntries(G.ACTIONS);
    const mark = ok => ok ? '<span class="ok">맞음</span>' : '<span class="bad">틀림</span>';
    let h = `<h2>${$('cexam').checked ? (res.full ? '정확하다' : res.all ? '진단은 맞았다(시각이 어긋남)' : '틀린 항목이 있다') : '진단서를 제출했다'}</h2>`;
    if (NIGHT) h += FEE ? `<p>분석료 ₩${FEE.toLocaleString()}을 받았다. 맞았는지는 내일 아침 ${esc(WHO)}의 회신으로 안다.</p>` : `<p>다시 보는 건이라 돈은 받지 않는다. 맞았는지는 내일 아침 ${esc(WHO)}의 회신으로 안다.</p>`;
    else if (!$('cexam').checked) h += '<p>값은 받았다. 맞았는지는 며칠 뒤에 알게 된다. (시험 모드를 켜면 바로 보여 준다)</p>';
    else {
      h += `<table><tr><td>판정</td><td>${esc(vl[r.verdict])}</td><td>${mark(res.verdict)}</td></tr><tr><td>공격자 IP</td><td>${esc(r.ip || '(비움)')}</td><td>${mark(res.ip)}${T.attackerIp ? ` · 정답 <code>${T.attackerIp}</code>` : ''}</td></tr>`
        + `<tr><td>첫 증거 시각</td><td>${firstEv ? G.fmtTime(firstEv.t) : '(비움)'}</td><td>${T.incStart != null ? mark(res.time) + ` · 정답 ${G.fmtTime(T.incStart)} 근처(±10분)` : '해당 없음'}</td></tr>`
        + `<tr><td>조치</td><td>${esc(al[r.action])}</td><td>${res.actionPartial ? '<span class="bad">부분</span> · 막았지만 열린 문은 그대로' : mark(res.action)}</td></tr></table>`;
      h += `<h2 class="s">무슨 일이었나</h2><p>${esc(T.story)}</p>`;
      if (T.technique) h += `<p>공격 기법: <code>${T.technique[0]}</code> ${esc(T.technique[1])}</p>`;
      if (T.ports) h += `<p>두드린 포트: ${T.ports.sort((a, b) => a - b).join(', ')}${T.openPorts.length ? ` · 응답한(열린) 포트: <b>${T.openPorts.join(', ')}</b>` : ' · 열린 포트 없음'} · 증거 패킷 ${T.nos.length}개 (No.${Math.min(...T.nos)} ~ ${Math.max(...T.nos)})</p>`;
      h += `<h2 class="s">이렇게 찾을 수 있었다</h2><p>필터 <code>${esc(T.hint)}</code></p><p>${esc(T.hintWhy)}</p><span class="btn" id="mhint">이 필터 적용해 보기</span>`;
    }
    h += NIGHT ? '<span class="btn" id="mclose">다음 ▶</span>' : '<span class="btn" id="mnew">새 사건</span><span class="btn" id="mclose">닫기</span>';
    $('mbox').innerHTML = h; $('modal').style.display = 'block';
    $('mclose').onclick = () => { $('modal').style.display = 'none'; if (EMBED) parent.postMessage({ type: 'packet-done', ok: res.all, full: res.full, timeHit: T.incStart != null && res.full, seed: C.seed, kind: C.type, variant: T.variant || null, verdict: r.verdict, action: r.action }, '*'); }; if ($('mnew')) $('mnew').onclick = () => { $('modal').style.display = 'none'; newCase($('ctype').value, null); };
    if ($('mhint')) $('mhint').onclick = () => { $('modal').style.display = 'none'; range = null; setFilter(T.hint); };
  }

  /* ── 튜토리얼(본인: "패킷 분석 난이도가 좀 어렵게 느껴지는데 튜토리얼도 넣어야 할 듯"): 연습 사건(포트 스캔, 시드 7)을 한 단계씩 ──
     단계마다 할 곳에 호박색 테두리, 노트북 아래 띠에 설명. 조건을 채우면 저절로 다음 단계로, 설명만 있는 단계는 [다음]. */
  let tutStep = -1, tutTimer = null, tutTarget = null;
  const chip = expr => [...document.querySelectorAll('#chips .chip[data-i]')].find(b => CHIPS[+b.dataset.i][1] === expr);
  const TUT = [
    { t: () => '손님의 의수 정보창에 밤마다 접속 경고가 뜬다고 한다. 이 기기의 72시간 회선 기록이 노트북에 들어 있다. 화면의 <b>[분석 시작]</b>을 눌러 기록을 열어 보자.', el: () => $('startbtn'), done: () => MODE !== 'entry' },
    { t: () => `맨 위 그래프는 <b>시간별 패킷 수</b>다(72시간: 그저께·어제·오늘). 지금은 기록 ${C.packets.length.toLocaleString()}개가 전부 보이는 상태다. 평소 기록(ping, DNS, NTP, 회사 서버 접속)은 매시간 비슷한 높이다. 훑어보고 <b>[다음]</b>을 눌러 보자.`, el: () => $('ovwrap'), next: true },
    { t: () => '손님의 말은 사건의 첫 단서다. 오른쪽 아래 <b>"언제 그랬는지 물어본다"</b>를 눌러 <b>언제</b>였는지 물어보자. 질문은 공짜다.', el: () => document.querySelector('#qs button[data-q=when]'), done: () => asked.when },
    { t: () => 'TCP 연결은 <b>SYN(시작) → SYN-ACK(수락) → ACK</b>로 맺는 약속이다. "접속 시도"라면 시작만 한 패킷이 단서다. 빠른 필터 <b>[연결 시도(SYN)]</b>을 눌러 보자. 필터 줄에 <code>tcp.flags.syn == 1 && tcp.flags.ack == 0</code>이 써진다.', el: () => chip('tcp.flags.syn == 1 && tcp.flags.ack == 0'), done: () => $('fin').value.includes('tcp.flags.syn == 1') },
    { t: () => '10.7.x.x는 중계소 안쪽 주소다. 이 기기가 스스로 회사 서버에 거는 연결도 섞여 있다. <b>[중계소 밖에서 온 것]</b>을 눌러 바깥에서 <b>들어온</b> 것만 남겨 보자.', el: () => chip('ip.src != 10.7.0.0/16'), done: () => $('fin').value.includes('ip.src != 10.7.0.0/16') },
    { t: () => { const T = C.truth; return `그래프가 <b>한 시간에만</b> 튀었다. 손님이 말한 시각과 비슷한 때다. 목록에서는 한 주소가 아주 짧은 간격으로 ${T.ports.slice(0, 4).join(', ')}… 포트를 하나씩 두드렸다. 이것이 <b>포트 스캔</b>(열린 문 찾기)이다. 목록의 <b>첫 줄</b>을 눌러 보자.`; }, el: () => $('list'), done: () => sel && sel.src === C.truth.attackerIp },
    { t: () => '출발지는 <b>[뒷골목망]</b> 주소다. 이 주소가 공격자다. 상세 줄의 <b>[→IP]</b>와 <b>[→시각]</b>을 눌러 진단서에 공격자 IP와 첫 증거 시각을 적어 보자.', el: () => $('selbtns'), done: () => $('rip').value === C.truth.attackerIp && !!firstEv },
    { t: () => '이제 진단서를 마무리할 차례다. <b>판정</b>은 "포트 스캔", <b>조치</b>는 "방화벽 규칙을 추가해 접근을 막는다"를 고르고, 아래 칸의 <b>[제출]</b> 도장을 찍어 보자.', el: () => $('clip'), done: () => submitted },
    { t: () => '사건 하나를 풀었다. 순서는 언제였나 → 시작만 한 연결 → 바깥에서 온 것 → 한 주소가 여러 포트다. 해설을 읽어 보고, 같은 순서로 다른 사건도 풀어 보자. 다시 배우려면 필터 줄 오른쪽 <b>[? 튜토리얼]</b>을 누르면 된다.', el: () => null, next: true },
  ];
  function goStep(i) {
    if (tutTarget) tutTarget.classList.remove('coach-target'); tutStep = i; const st = TUT[i];
    $('ctext').innerHTML = st.t(); $('cstep').textContent = `튜토리얼 ${i + 1} / ${TUT.length}`; $('cnext').style.display = st.next ? '' : 'none'; $('cnext').textContent = i === TUT.length - 1 ? '끝내기' : '다음';
    tutTarget = st.el(); if (tutTarget) tutTarget.classList.add('coach-target');
  }
  function startTutorial() {
    $('modal').style.display = 'none'; $('cexam').checked = true; $('ctype').value = 'scan'; newCase('scan', 7, 'corp'); setMode('entry');   // 튜토리얼은 열린 포트가 없는 기업 규격(조치 = 방화벽)
    $('coach').style.display = 'block'; $('scene').classList.add('tutorial'); goStep(0); clearInterval(tutTimer);
    tutTimer = setInterval(() => { const st = TUT[tutStep]; if (!st) return; if (st.done && st.done()) goStep(tutStep + 1); else if (st.el && tutTarget !== st.el()) { if (tutTarget) tutTarget.classList.remove('coach-target'); tutTarget = st.el(); if (tutTarget) tutTarget.classList.add('coach-target'); } }, 300);
  }
  function endTutorial(save) {
    clearInterval(tutTimer); tutTimer = null; tutStep = -1; if (tutTarget) tutTarget.classList.remove('coach-target'); tutTarget = null; $('coach').style.display = 'none'; $('scene').classList.remove('tutorial');
    if (save) { try { localStorage.setItem('lab-tutorial-done', '1'); } catch (e) {} }
  }

  /* ── 시작 ── */
  function savePcap() { const u = B.toPcap(C.packets, 1760000000), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u], { type: 'application/vnd.tcpdump.pcap' })); a.download = `line-stethoscope-${C.seed}.pcap`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  function init() {
    if (P0.get('dev') === '1') document.body.classList.add('dev');   // 개발용 버튼(사건 종류·시드·시험 모드·.pcap)은 ?dev=1일 때만
    placeFrame(); placeClip(); fit(); setTimeout(() => $('scene').classList.add('anim'), 50);   // 첫 배치는 움직이지 않게
    $('startbtn').onclick = () => { SFX.play('power'); startWork(); };   // [분석 시작]을 누르면 카메라가 다가감
    $('zoombtn').onclick = () => setMode(MODE === 'screen' ? 'desk' : 'screen'); if (EMBED) { $('devctl').style.display = 'none'; $('closebtn').style.display = 'block'; $('closebtn').onclick = () => parent.postMessage({ type: 'packet-cancel' }, '*'); }
    renderChips(); bindFilterInput(); bindOverview(); bindList();
    $('cnew').onclick = () => newCase($('ctype').value, $('cseed').value.trim() ? +$('cseed').value : null);
    $('cpcap').onclick = savePcap; $('rsub').onclick = submit;
    $('rpick').onclick = () => { if (sel && !$('rip').disabled) $('rip').value = sel.src; };
    $('rtpick').onclick = () => { if (sel) { firstEv = sel; $('rt').textContent = `${G.fmtTime(sel.t)} (No.${sel.no})`; } };
    if (NIGHT) { $('cexam').checked = false; document.body.classList.add('night'); $('closebtn').textContent = '✕ 이 건은 넘기기'; }   // 밤: 정답을 바로 보여 주지 않는다(core 규칙), 튜토리얼 버튼은 CSS로 숨김
    const type = P0.get('type') || 'scan'; $('ctype').value = type;
    newCase(type, P0.get('seed') ? +P0.get('seed') : null);
    $('ctut').onclick = startTutorial; $('sbtut').onclick = startTutorial; $('cnext').onclick = () => { const st = TUT[tutStep]; if (st && st.next) { if (tutStep === TUT.length - 1) endTutorial(true); else goStep(tutStep + 1); } }; $('coff').onclick = () => endTutorial(true);
    let seen = null; try { seen = localStorage.getItem('lab-tutorial-done'); } catch (e) {}
    if (!NIGHT && (P0.get('tutorial') === '1' || (!seen && P0.get('tutorial') !== '0' && !P0.get('seed')))) startTutorial();   // 처음 오면 튜토리얼부터
    window.__lab = { tut: () => tutStep, startTutorial, setMode, mode: () => MODE, C: () => C, view: () => view, setFilter, select: no => select(C.packets[no - 1]), range: r => { range = r; recompute(); }, submit, jumpTo, state: () => ({ sel, range, marks: [...marks.keys()], flt: flt.ok }) };
  }
  document.fonts && document.fonts.ready ? document.fonts.ready.then(init) : init();
})();
