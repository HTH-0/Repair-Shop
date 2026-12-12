/* 시작 화면(11-29). 근거와 참고한 게임은 side-projects/title-screen.md. 글은 Claude 초안(본인 검토 전).
   흐름: (처음 켰을 때만) 설정 → 셔터 위 간판 + "아무 키나 누르세요" → 셔터가 반쯤 올라가고 메뉴 → 고르면 셔터가 다 올라가며 가게로.
   키보드(↑↓ ←→ Enter Esc)와 마우스 둘 다. 진행 기록(엔딩, 최고 기록)과 설정은 이 브라우저(localStorage)에만 남는다.
   쓰는 곳: v3-scene.html이 TITLE.init({...})을 부르고, 엔딩·접음 때 TITLE.record(...)를 부른다. */
window.TITLE = (() => {
  const $ = id => document.getElementById(id);
  const SET = 'rs-settings', REC = 'rs-records', VER = '시제품 v0.3 · 2026-11-29';
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const SPEEDS = [['느리게', 52], ['보통', 34], ['빠르게', 16]], SIZES = ['보통', '크게'];
  let set = get(SET, null), first = !set; set = Object.assign({ size: 0, speed: 1, calm: 0 }, set || {});
  const speed = () => SPEEDS[set.speed][1];
  function apply() { const sc = $('scene'); if (sc) { sc.classList.toggle('tbig', set.size === 1); sc.classList.toggle('calm', set.calm === 1); } }

  // 진행 기록: 본 엔딩(횟수), 최고 기록. 엔딩·접음 때 부른다
  function record(key, o) {
    const r = get(REC, { ends: {}, runs: 0, bestMoney: null, bestDay: 0 });
    r.ends[key] = (r.ends[key] || 0) + 1; r.runs++; r.bestDay = Math.max(r.bestDay, o.day || 0);
    if (key !== 'fold' && (r.bestMoney == null || o.money > r.bestMoney)) r.bestMoney = o.money;
    put(REC, r);
  }
  const recs = () => get(REC, { ends: {}, runs: 0, bestMoney: null, bestDay: 0 });
  // 엔딩 쪽지·기록실 순서와 힌트(힌트는 Claude 초안)
  const END_ORDER = [['mine', '보증금과 두 쪽의 믿음을 모두'], ['clean', '기업 쪽이 믿어 준다면'], ['alley', '골목이 믿어 준다면'], ['line', '두 쪽 다 믿지만 돈이 모자라면'], ['leave', '아무도 믿어 주지 않으면'], ['fold', '자리세를 못 내면']];
  const won = n => '₩' + Math.round(n).toLocaleString();

  let H = null, state = 'press', items = [], fi = 0, sub = 0, modal = null, timers = [], rainOn = false;
  const root = () => $('title');

  function build() {
    const t = root(), r = recs(), lit = !!r.ends.mine;
    t.className = lit ? 'lit' : '';
    const got = END_ORDER.filter(([k]) => r.ends[k]);
    t.innerHTML = `<div class="dim"></div>`
      + `<div class="sh"><div class="tags">${got.map(([k], i) => `<div class="tag" style="left:${i % 2 ? 1460 - (i >> 1) * 200 : (i >> 1) * 200}px; top:${-60 + (i % 3) * 24}px; rotate:${(i % 2 ? 3 : -4)}deg">${H.endings[k][0]}<small>본 엔딩</small></div>`).join('')}</div>`
      + `<div class="sign"><div class="board"><h1>Repair <span>Shop</span></h1></div><div class="sub">뒷골목 의체 수리점</div></div></div>`
      + `<div class="press">아무 키나 누르세요<small>PRESS ANY KEY</small></div>`
      + `<div class="menu" id="tMenu"></div><div class="panel" id="tPanel"></div>`
      + `<div class="foot"><span id="tKeys"></span><span class="ver">${VER}</span></div>`
      + `<div class="modal" id="tModal"></div><div class="first" id="tFirst"></div>`;
    keys('press');
  }
  function keys(k) {
    const K = { press: [['아무 키', '시작']], menu: [['↑↓', '고르기'], ['Enter', '결정']], set: [['↑↓', '항목'], ['←→', '바꾸기'], ['Esc', '뒤로']], view: [['Esc', '뒤로']], first: [['↑↓', '항목'], ['←→', '바꾸기'], ['Enter', '결정']], modal: [['←→', '고르기'], ['Enter', '결정'], ['Esc', '취소']] }[k];
    $('tKeys').innerHTML = K.map(([a, b]) => `<kbd>${a}</kbd>${b}`).join('');
  }

  // 메뉴 항목: 이어하기가 있으면 맨 위·기본 선택(가장 자주 하는 일이 가장 크게, Apple WWDC 2017)
  function menuItems() {
    const sv = H.save();
    return [
      sv && ['load', '이어하기', `${sv.day}일차`],
      ['new', '새로 시작', ''],
      ['practice', '연습 사건', '밤 분석 배우기'],
      ['records', '기록실', ''],
      ['settings', '설정', ''],
      ['credits', '만든 사람', ''],
    ].filter(Boolean);
  }
  function renderMenu() {
    $('tMenu').innerHTML = items.map(([k, n, s], i) => `<div class="mi${i === fi ? ' on' : ''}" data-i="${i}">${n}${s ? `<small>${s}</small>` : ''}</div>`).join('');
    $('tMenu').querySelectorAll('.mi').forEach(el => {
      el.onmouseenter = () => { if (state === 'menu' && fi !== +el.dataset.i) { fi = +el.dataset.i; SFX.play('mark'); renderMenu(); } };
      el.onclick = e => { e.stopPropagation(); if (state !== 'menu') { state = 'menu'; keys('menu'); } fi = +el.dataset.i; choose(); };
    });
    panel();
  }

  // 오른쪽 설명판: 고른 메뉴가 무엇을 하는지 미리 보여 준다
  function panel() {
    const k = items[fi][0], P = $('tPanel'), sv = H.save();
    if (k === 'load' && sv) {
      const w = Math.ceil(sv.day / 7), left = 7 - ((sv.day - 1) % 7), at = sv.at ? new Date(sv.at) : null;
      P.innerHTML = `<h3>이어하기</h3><p>${sv.day}일차 아침부터 다시 연다.</p><div class="kv">`
        + `<span>날짜</span><span>${sv.day}일차 · ${w}주차 「${H.weeks[w - 1] || ''}」</span>`
        + `<span>소지금</span><span class="money">${won(sv.money)}</span>`
        + `<span>다음 자리세</span><span>${left === 7 ? '오늘' : left + '일 뒤'} · ${won(H.rent(w))}</span>`
        + `<span>심사까지</span><span>${H.last - sv.day}일 · 보증금 ${won(H.deposit)}</span>`
        + (at ? `<span>저장한 때</span><span>${at.getMonth() + 1}월 ${at.getDate()}일 ${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}</span>` : '') + `</div>`;
    } else if (k === 'new') {
      P.innerHTML = `<h3>새로 시작</h3><p>1일차 아침, 가게 문에 회선관리국 통지서가 붙어 있다. 35일 뒤 중계소 운영권 심사가 있다.</p>`
        + `<p>낮에는 의수·의안을 고치고 부착물을 달아 주고, 밤에는 맡은 기기의 회선 기록을 읽는다.</p>`
        + (sv ? `<p class="warn">저장된 ${sv.day}일차 판은 지워진다.</p>` : `<p>첫 손님은 안내를 따라가며 고쳐 보자.</p>`);
    } else if (k === 'practice') {
      P.innerHTML = `<h3>연습 사건</h3><p>손님 없이 밤 분석만 해 본다. 돈과 평판, 저장에는 아무 영향이 없다.</p><p>회선 기록에서 시각, 주소, 포트를 찾아 진단서를 쓰는 법을 처음부터 배운다.</p>`;
    } else if (k === 'records') {
      const r = recs();
      P.innerHTML = `<h3>기록실</h3><div class="ends">${END_ORDER.map(([e, hint]) => r.ends[e] ? `<div class="end got">${H.endings[e][0]}<small>${r.ends[e]}번 봄</small></div>` : `<div class="end no">???<small>${hint}</small></div>`).join('')}</div>`
        + `<div class="kv"><span>본 엔딩</span><span>${END_ORDER.filter(([e]) => r.ends[e]).length} / ${END_ORDER.length}</span><span>끝낸 판</span><span>${r.runs}번</span>`
        + `<span>가장 오래 버틴 날</span><span>${r.bestDay ? r.bestDay + '일' : '—'}</span><span>가장 많이 남긴 돈</span><span>${r.bestMoney == null ? '—' : won(r.bestMoney)}</span></div>`;
    } else if (k === 'settings') {
      P.innerHTML = `<h3>설정</h3>${setRows(state === 'set' ? sub : -1)}<p style="font-size:18px;opacity:.6;margin-top:14px">Enter로 들어가 ←→로 바꾼다. 이 브라우저에만 저장된다.</p>`;
      bindSet(P);
    } else if (k === 'credits') {
      P.innerHTML = `<h3>만든 사람</h3><div class="credit"><b>기획 · 디자인</b>하태형<br><b>프로그래밍</b>Claude<br><b>그림</b>GPT<br><b>효과음</b>Claude</div><p class="thx">플레이해 주셔서 고맙습니다.</p>`;   // 11-29 본인: "만든사람에 하태형이고 코드나 작업은 클로드, 그림은 GPT"
    }
  }
  function setRows(on) {
    const v = SFX.vol();
    return `<div class="row${on === 0 ? ' on' : ''}" data-r="0"><b>소리 크기</b><span class="bar">${Array.from({ length: 10 }, (_, i) => `<i class="${i < v ? 'f' : ''}" data-v="${i + 1}"></i>`).join('')}</span><span>${v}</span></div>`
      + `<div class="row${on === 1 ? ' on' : ''}" data-r="1"><b>글자 크기</b>${SIZES.map((s, i) => `<span class="opt${set.size === i ? ' sel' : ''}" data-s="${i}">${s}</span>`).join('')}</div>`
      + `<div class="row${on === 2 ? ' on' : ''}" data-r="2"><b>글 나오는 속도</b>${SPEEDS.map(([s], i) => `<span class="opt${set.speed === i ? ' sel' : ''}" data-p="${i}">${s}</span>`).join('')}</div>`
      + `<div class="row${on === 3 ? ' on' : ''}" data-r="3"><b>깜빡임 줄이기</b>${['끄기', '켜기'].map((s, i) => `<span class="opt${set.calm === i ? ' sel' : ''}" data-c="${i}">${s}</span>`).join('')}</div>`;   // 네온·안내 글 깜빡임(빛에 민감한 사람)
  }
  function bindSet(P) {
    P.querySelectorAll('[data-v]').forEach(el => el.onclick = e => { e.stopPropagation(); SFX.setVol(+el.dataset.v); SFX.play('mark'); refresh(); });
    P.querySelectorAll('[data-s]').forEach(el => el.onclick = e => { e.stopPropagation(); set.size = +el.dataset.s; save(); refresh(); });
    P.querySelectorAll('[data-p]').forEach(el => el.onclick = e => { e.stopPropagation(); set.speed = +el.dataset.p; save(); refresh(); });
    P.querySelectorAll('[data-c]').forEach(el => el.onclick = e => { e.stopPropagation(); set.calm = +el.dataset.c; save(); refresh(); });
  }
  function change(row, d) {
    if (row === 0) SFX.setVol(SFX.vol() + d);
    if (row === 1) set.size = (set.size + d + SIZES.length) % SIZES.length;
    if (row === 2) set.speed = Math.max(0, Math.min(SPEEDS.length - 1, set.speed + d));
    if (row === 3) set.calm = d > 0 ? 1 : 0;
    save(); SFX.play('mark'); refresh();
  }
  function save() { put(SET, set); apply(); }
  function refresh() { if (state === 'first') firstScreen(); else panel(); }

  // 처음 켰을 때(Xbox 접근성 지침 112): 메뉴·영상보다 먼저 소리 크기와 글자 크기
  function firstScreen() {
    const F = $('tFirst'); F.classList.add('on');
    F.innerHTML = `<div class="bx"><h2>시작하기 전에</h2><p>소리와 글자를 먼저 맞춘다. 나중에 시작 화면의 설정에서 바꿀 수 있다.</p>${setRows(sub)}`
      + `<span class="go${sub === 4 ? ' on' : ''}" id="tGo">이대로 시작</span></div>`;
    bindSet(F); F.querySelectorAll('.row').forEach(el => el.onmouseenter = () => { sub = +el.dataset.r; });
    $('tGo').onclick = e => { e.stopPropagation(); endFirst(); };
    keys('first');
  }
  function endFirst() { save(); $('tFirst').classList.remove('on'); state = 'press'; keys('press'); SFX.play('click'); }

  function confirmNew() {
    const sv = H.save(); if (!sv) return go('new');
    state = 'modal'; modal = 1; keys('modal');
    const M = $('tModal'); M.classList.add('on');
    const draw = () => { M.innerHTML = `<div class="bx"><h3>새로 시작할까?</h3><p>저장된 ${sv.day}일차 판(소지금 ${won(sv.money)})이 지워진다.</p>`
      + `<span class="ch${modal === 0 ? ' on' : ''}" data-m="0">새로 시작</span><span class="ch${modal === 1 ? ' on' : ''}" data-m="1">그만두기</span></div>`;
      M.querySelectorAll('[data-m]').forEach(el => { el.onmouseenter = () => { if (modal !== +el.dataset.m) { modal = +el.dataset.m; draw(); } };   /* 12-02: 같은 단추면 다시 그리지 않는다(다시 그릴 때마다 누름이 씹혔음) */ el.onclick = e => { e.stopPropagation(); modal = +el.dataset.m; modalOk(); }; }); };
    M.draw = draw; draw();
  }
  function modalOk() { const M = $('tModal'); M.classList.remove('on'); if (modal === 0) go('new'); else { state = 'menu'; keys('menu'); SFX.play('click'); } }

  function choose() {
    const k = items[fi][0]; SFX.play('click');
    if (k === 'new') return confirmNew();
    if (k === 'load' || k === 'practice') return go(k);
    if (k === 'settings') { state = 'set'; sub = 0; keys('set'); panel(); return; }
    if (k === 'records' || k === 'credits') { state = 'view'; keys('view'); return; }
  }
  function go(k) {
    state = 'gone'; stop();
    if (k === 'practice') { root().style.display = 'none'; return H.onPractice(); }
    root().classList.add('up'); SFX.play('shutter', true); setTimeout(k === 'new' ? H.onNew : H.onLoad, 900);   // 셔터가 다 올라가며 가게로
  }

  function open() {   // 아무 키 → 셔터가 반쯤 올라가고 메뉴
    if (state !== 'press') return;
    state = 'menu'; items = menuItems(); fi = 0; root().classList.add('open'); SFX.play('shutter', true); SFX.amb(true); keys('menu'); renderMenu();
  }

  function onKey(e) {
    if (!root() || root().classList.contains('up') || state === 'gone') return;
    e.stopImmediatePropagation(); const k = e.key;
    if (state === 'first') {
      if (k === 'ArrowUp') sub = Math.max(0, sub - 1); else if (k === 'ArrowDown') sub = Math.min(4, sub + 1);
      else if ((k === 'ArrowLeft' || k === 'ArrowRight') && sub < 4) return change(sub, k === 'ArrowLeft' ? -1 : 1);
      else if (k === 'Enter' && sub === 4) return endFirst();
      SFX.play('mark'); return firstScreen();
    }
    if (state === 'press') return open();
    if (state === 'menu') {
      if (k === 'ArrowUp' || k === 'ArrowDown') { fi = (fi + (k === 'ArrowUp' ? -1 : 1) + items.length) % items.length; SFX.play('mark'); renderMenu(); }
      else if (k === 'Enter' || k === ' ') choose();
      return;
    }
    if (state === 'set') {
      if (k === 'Escape' || k === 'Backspace') { state = 'menu'; keys('menu'); SFX.play('click'); return panel(); }
      if (k === 'ArrowUp' || k === 'ArrowDown') { sub = (sub + (k === 'ArrowUp' ? -1 : 1) + 4) % 4; SFX.play('mark'); return panel(); }
      if (k === 'ArrowLeft' || k === 'ArrowRight') return change(sub, k === 'ArrowLeft' ? -1 : 1);
      return;
    }
    if (state === 'view') { if (k === 'Escape' || k === 'Backspace' || k === 'Enter') { state = 'menu'; keys('menu'); SFX.play('click'); } return; }
    if (state === 'modal') {
      if (k === 'ArrowLeft' || k === 'ArrowRight') { modal = 1 - modal; SFX.play('mark'); $('tModal').draw(); }
      else if (k === 'Enter') modalOk(); else if (k === 'Escape') { modal = 1; modalOk(); }
    }
  }

  // 살아 있는 배경: 골목에 비가 오고, 가끔 사람 그림자가 지나간다(손님 그림을 실루엣으로)
  function rain() {
    const cam = $('cam'), aisle = $('aisle'); if (!cam || !aisle) return;
    const cv = document.createElement('canvas'); cv.id = 'rain'; cv.width = 1920; cv.height = 1080; Object.assign(cv.style, { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' });
    aisle.after(cv); const g = cv.getContext('2d'), drops = Array.from({ length: 220 }, () => [Math.random() * 1920, Math.random() * 1080, 14 + Math.random() * 18]);
    rainOn = true;
    const step = () => { if (!rainOn) { cv.remove(); return; }
      g.clearRect(0, 0, 1920, 1080); g.strokeStyle = 'rgba(170,210,255,.28)'; g.lineWidth = 1.4; g.beginPath();
      for (const d of drops) { g.moveTo(d[0], d[1]); g.lineTo(d[0] - 3, d[1] + d[2]); d[1] += d[2] * .9; d[0] -= 1.5; if (d[1] > 1080) { d[1] = -20; d[0] = Math.random() * 1960; } }
      g.stroke(); requestAnimationFrame(step); };
    step();
  }
  function walker() {
    const ppl = H.people || []; if (!ppl.length || state === 'gone') return;
    const c = ppl[Math.floor(Math.random() * ppl.length)], el = document.createElement('div'), dir = Math.random() < .5 ? 1 : -1, cx = H.cx || 1000;
    el.className = 'walker'; Object.assign(el.style, { left: (cx - c.w / 2) + 'px', top: c.y + 'px' });
    const im = new Image(); im.src = 'v3/' + c.f; el.appendChild(im); $('customer').appendChild(el);
    el.animate([{ transform: `translateX(${-1300 * dir}px)` }, { transform: `translateX(${1300 * dir}px)` }], { duration: 15000 + Math.random() * 5000, easing: 'linear' }).finished.then(() => el.remove()).catch(() => el.remove());
  }
  function stop() { rainOn = false; timers.forEach(clearInterval); timers = []; document.querySelectorAll('.walker').forEach(el => el.remove()); }

  function init(h) {
    H = h; apply(); build(); rain();
    setTimeout(walker, 2500); timers.push(setInterval(walker, 11000));
    addEventListener('keydown', onKey, true);
    root().addEventListener('mousedown', e => e.stopPropagation());
    root().addEventListener('click', e => { e.stopPropagation(); if (state === 'press') open(); });
    if (first) { state = 'first'; sub = 0; firstScreen(); }
  }
  // 연습 사건에서 돌아왔을 때: 메뉴 그대로
  function back() { root().style.display = ''; state = 'menu'; rain(); timers.push(setInterval(walker, 11000)); keys('menu'); renderMenu(); }
  return { init, record, speed, apply, back };
})();
