// 화면. 규칙은 logic.js와 judge.js에 있고 여기서는 부르기만 한다.
// 가게 화면은 시안 C: 버튼 없이 물건을 누른다(CRT 분석, 공구함 수리, 서랍 부품, 벨 다음/돌려보내기, 녹음기 녹취록, 책 가이드).
(function () {
  const $ = id => document.getElementById(id), G = window.Game, C = window.CONFIG, W = window.Stage.W;
  let s = G.newGame(), readFor = null;
  // mode: serve(손님 앞) / done(일을 마침) / closed(셔터 내림) / over(실패) / busy(창이 열림)
  let mode = 'busy', armed = false, log = [];

  // ── 벽 단말기 ──
  function hud() {
    const left = C.rentEvery - ((s.day - 1) % C.rentEvery), tier = G.tierIdx(s);
    const cells = Array.from({ length: 6 }, (_, i) => '<i' + (i < tier ? ' class="f"' : '') + '></i>').join('');
    $('l1').innerHTML = s.day + '일째 <span class="dim">평판</span> ' + cells;
    $('l2').innerHTML = '자리세 ' + G.rentTotal() + ' <span class="dim">· ' + (left === 1 ? '오늘' : left - 1 + '일 뒤') + '</span>';
    $('l3').textContent = '소지금 ' + s.money;
    drawers();
  }
  let lastMoney = null;
  function money() { if (lastMoney !== null && lastMoney !== s.money) { $('hud').classList.remove('blink'); void $('hud').offsetWidth; $('hud').classList.add('blink'); } lastMoney = s.money; }

  // 감열지: 알릴 것이 있으면 단말기 틈에서 나온다. 누르면 찢어 간다.
  function slip(text) {
    const el = $('slip'); el.classList.remove('out');
    if (!text) return;
    $('sliptext').textContent = text;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('out')));
  }
  $('slip').onclick = () => $('slip').classList.remove('out');

  // ── 자막 ── 손님 말(왼쪽, 이름 호박색), 내 말(오른쪽, 파란색), 메모(작은 글씨)
  let typer = null;
  function sub(lines) {
    clearInterval(typer); const box = $('sub'), nb = $('notes'); box.innerHTML = ''; nb.innerHTML = '';
    const typing = [];
    lines.filter(Boolean).forEach(l => {
      const d = document.createElement('div');
      if (l.who) {
        const me = l.who === '나'; d.className = 'say' + (me ? ' me' : '');
        d.innerHTML = me ? '<span></span><b>나</b>' : '<b>' + l.who + '</b><span></span>';
        typing.push([d.querySelector('span'), l.text]);
        log.push([l.who, l.text]);
      } else { d.className = 'note' + (l.cls ? ' ' + l.cls : ''); d.textContent = l.text; return nb.appendChild(d); }
      box.appendChild(d);
    });
    // 한 글자씩 찍는다. 자막을 누르면 바로 다 보인다.
    let i = 0, k = 0;
    const done = () => { typing.forEach(([e, t]) => e.textContent = t); clearInterval(typer); };
    typer = setInterval(() => { if (i >= typing.length) return clearInterval(typer); const [e, t] = typing[i]; e.textContent = t.slice(0, ++k); if (k >= t.length) { i++; k = 0; } }, 28);
    box.onclick = done;
  }
  const say = (who, text) => ({ who, text });
  const note = (text, cls) => ({ text, cls });
  function react(kind) {
    const c = G.current(s), T = window.TALK[c.name], arr = (T && T[kind]) || window.TALK_GENERIC[kind]; if (!arr) return null;
    return say(c.name, arr[Math.floor(Math.random() * arr.length)]);
  }
  const strip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  // ── 서랍장(6열 x 4줄 그림). 위 줄 6칸이 보관함, 아래 세 줄은 잠김 ──
  let selSlot = -1;
  const img = (src, x, y, cls) => { const i = document.createElement('img'); i.src = 'img/' + src; i.alt = ''; if (cls) i.className = cls; Object.assign(i.style, { left: x + 'px', top: y + 'px' }); return i; };
  function drawers() {
    const D = W.drawer, box = $('drawers'); box.innerHTML = '';
    D.rows.forEach((y, r) => { for (let i = 0; i < 6; i++) {
      const x = Math.round(D.x0 + i * D.dx);
      box.appendChild(img('drawer-slot.png', x, y));
      if (r > 0) { box.appendChild(img('drawer-locked.png', x, y)); continue; }
      const p = s.slots[i], open = selSlot === i;
      box.appendChild(img(open ? 'drawer-open.png' : 'drawer-closed.png', x, open ? y - 1 : y));
      const cell = document.createElement('div');
      cell.className = 'cell'; Object.assign(cell.style, { left: x + 'px', top: y + 'px', width: D.w + 'px', height: D.h + 'px' });
      cell.innerHTML = (p ? '<div class="led ' + p.grade + '"></div>' : '') + (open ? '<div class="lamp"></div>' : '');
      cell.onmouseenter = () => tip(x, y, p ? G.partName(p) : '빈 칸', '');
      cell.onmouseleave = () => tip();
      cell.onclick = () => use('drawer');
      box.appendChild(cell);
    } });
  }

  // ── 물건 ──
  function tip(x, y, name, key) {
    const t = $('tip'); if (name == null) { t.style.display = 'none'; return; }
    t.innerHTML = name + (key ? '<span class="k">' + key + '</span>' : '');
    t.style.display = 'block'; t.style.left = Math.max(1, Math.min(x, W.w - t.offsetWidth - 2)) + 'px'; t.style.top = Math.max(1, y - t.offsetHeight - 1) + 'px';
  }
  // 그림이 아직 없는 물건: 자리만 점선으로 표시한다(물건 그림을 뽑으면 img로 바꾼다)
  const ph = (x, y, w, h, name, parent) => { const d = document.createElement('div'); d.className = 'ph'; Object.assign(d.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); d.title = name + ' (그림 예정)'; $(parent).appendChild(d); };
  // 장식 물건(누르지 않음): 분석 장비, 작업등, 자격패 진열장
  W.deco.forEach(([x, y, art, n]) => { const i = img(art, x, y, 'art'); i.title = n; $('decos').appendChild(i); });
  // 빛(코드): 창 위 흰 조명 원뿔(두 단계, 경계가 딱 끊김), 작업등 빛 웅덩이(두 단계). 그림에 굽지 않아 끄고 켤 수 있다.
  (function lights() {
    const L = W.light, box = $('lights'), sp = L.spot;
    [[0, .07], [9, .06]].forEach(([inset, a]) => {
      const d = document.createElement('div'); d.className = 'spot';
      const t = sp.top, bt = sp.bottom, x0 = bt[0] + inset, x1 = bt[2] - inset;
      d.style.clipPath = 'polygon(' + (t[0] + inset / 4) + 'px ' + t[1] + 'px,' + (t[2] - inset / 4) + 'px ' + t[1] + 'px,' + x1 + 'px ' + bt[1] + 'px,' + x0 + 'px ' + bt[1] + 'px)';
      d.style.background = 'rgba(220,235,240,' + a + ')'; box.appendChild(d);
    });
    const [px, py, pw, ph2] = L.lamp.pool;
    [[0, .16], [18, .14]].forEach(([inset, a]) => {
      const d = document.createElement('div'); d.className = 'pool';
      Object.assign(d.style, { left: px + inset + 'px', top: py + inset / 6 + 'px', width: pw - inset * 2 + 'px', height: ph2 - inset / 3 + 'px', background: 'rgba(242,178,87,' + a + ')' });
      box.appendChild(d);
    });
    const g = document.createElement('div'); g.className = 'bulb'; Object.assign(g.style, { left: L.lamp.bulb[0] - 3 + 'px', top: L.lamp.bulb[1] - 2 + 'px' }); box.appendChild(g);
  })();
  Object.values(W.obj).forEach(o => {
    if (!o.art) return ph(...o.r, o.name, 'decos');
    // 바닥 그림자: 받침 아래 어두운 띠(물건이 카운터에 놓여 보이게)
    const sh = document.createElement('div'); sh.className = 'shadow'; Object.assign(sh.style, { left: o.r[0] + 2 + 'px', top: o.r[1] + o.r[3] - 2 + 'px', width: o.r[2] - 4 + 'px' }); $('decos').appendChild(sh);
    const im = document.createElement('img'); im.className = 'art'; im.src = 'img/' + o.art; im.alt = '';
    Object.assign(im.style, { left: o.r[0] + 'px', top: o.r[1] + 'px' }); $('decos').appendChild(im);
    if (o.led) { const d = document.createElement('div'); d.className = 'led'; Object.assign(d.style, { left: o.led[0] + 'px', top: o.led[1] + 'px' }); $('decos').appendChild(d); }
    if (o.screen) { const d = document.createElement('div'); d.id = 'crtscr'; const [x, y, w, h] = o.screen; Object.assign(d.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); $('decos').appendChild(d); }
  });
  const hots = {};
  Object.entries(W.obj).forEach(([k, o]) => {
    const h = document.createElement('div'); h.className = 'hot';
    const [x, y, w, hh] = o.r; Object.assign(h.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: hh + 'px' });
    h.onmouseenter = () => tip(x, y, o.name + (bellJob() && k === 'bell' ? ' · ' + bellJob() : o.job ? ' · ' + o.job : ''), o.key);
    h.onmouseleave = () => tip();
    h.onclick = () => use(k);
    $('hots').appendChild(h); hots[k] = h;
  });
  function bellJob() {
    const c = G.current(s);
    if (mode === 'serve') return c && c.complaint ? '거절' : '돌려보내기';
    if (mode === 'done') return '다음 손님';
    if (mode === 'closed') return '다음 날';
    if (mode === 'over') return '처음부터';
    return '';
  }
  function use(k) {
    if (!$('modal').hidden || !$('modal2').hidden) return;
    tip();
    if (k === 'book') return openBook();
    if (k === 'rec') return transcript();
    if (k === 'bell') return bell();
    if (mode !== 'serve') return sub([note(mode === 'closed' ? '셔터를 내렸다. 벨을 누르면 다음 날.' : '지금은 맡은 손님이 없다. 벨을 누르면 다음 손님.')]);
    const c = G.current(s);
    if (k === 'crt') return job('packet');
    if (k === 'tool') return job('repair');
    if (k === 'drawer') { if (c.complaint) return sub([say(c.name, c.say), note('불만 손님이다. 분석으로 다시 확인하거나 수리한다.', 'hint')]); return job('custom'); }
  }
  function bell() {
    const c = G.current(s);
    if (mode === 'serve') {
      if (!armed) { armed = true; return sub([note(c.complaint ? '벨을 한 번 더 누르면 거절한다("더 큰 곳에서 받아 보세요").' : '벨을 한 번 더 누르면 이 손님을 돌려보낸다.', 'hint')]); }
      armed = false;
      return c.complaint ? finish(G.refuse(s, c), 'refuse') : job('skip');
    }
    if (mode === 'done') return nextCustomer();
    if (mode === 'closed') return newDay();
    if (mode === 'over') return restart();
  }
  // 전체 화면: ` 키(1920x1080 모니터면 딱 4배). 다시 누르면 나온다.
  addEventListener('keydown', e => {
    if (e.key !== '`') return;
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {});
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { $('paper').hidden = true; return; }
    if (!$('modal').hidden || !$('modal2').hidden || e.target.tagName === 'SELECT') return;
    const map = { ' ': 'bell', a: 'crt', f: 'tool', d: 'drawer', g: 'book', r: 'rec' }, k = map[e.key.toLowerCase()];
    if (k) { e.preventDefault(); use(k); }
  });

  // 녹취록: 지금 손님과 나눈 말(인터뷰 포함)
  function transcript() {
    const p = $('paper'); if (!p.hidden) { p.hidden = true; return; }
    const c = G.current(s);
    p.innerHTML = '<div class="h">녹취 · ' + s.day + '일째 · ' + (c ? c.name : '-') + '</div>' +
      (log.length ? log.map(([w, t]) => '<div class="r' + (w === '나' ? ' me' : '') + '"><div class="t">' + w + '</div>' + t + '</div>').join('') : '<div class="r">아직 나눈 말이 없다.</div>');
    p.hidden = false;
  }
  $('paper').onclick = () => { $('paper').hidden = true; };

  function modal(html) { $('win').innerHTML = html; $('modal').hidden = false; }
  const closeModal = () => { $('modal').hidden = true; $('win').innerHTML = ''; };

  // ── 하루 ──
  function customerIn(on) { $('cust').hidden = !on; }
  function newDay() {
    $('shutter').classList.remove('down'); $('lights').classList.remove('off'); $('paper').hidden = true;
    G.startDay(s); hud(); money();
    const rentLeft = C.rentEvery - ((s.day - 1) % C.rentEvery);
    slip(s.news ? '입소문\n' + s.news.replace(/^.*평판 /, '평판 ') : rentLeft === 1 ? '오늘 납부\n' + G.rentTotal() : rentLeft === 2 ? '내일 납부\n' + G.rentTotal() : '');
    if (s.stock.length) return merchant();
    nextCustomer(true);
  }
  function merchant() {
    customerIn(false); mode = 'busy'; sub([note('상인이 왔다. 이번에 가져온 것뿐이다.')]);
    const draw = (msg) => {
      modal('<h3>상인 (' + C.merchantEvery + '일마다)</h3><p>보관함 ' + s.slots.length + '칸 중 빈 칸 ' + s.slots.filter(x => !x).length + '.</p>' +
        s.stock.map((p, i) => p ? '<p><button data-i="' + i + '">사기</button> <span class="' + p.grade + '">' + G.partName(p) + '</span> — ' + window.GRADES[p.grade].buy + '</p>' : '<p>(팔림)</p>').join('') +
        '<p class="msg">' + (msg || '') + '</p><button id="done" class="pk">장사 시작</button>');
      $('win').querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { const e = G.buy(s, +b.dataset.i); hud(); money(); draw(e || '샀다.'); });
      $('done').onclick = () => { closeModal(); nextCustomer(true); };
    };
    draw();
  }
  function nextCustomer(first) {
    if (!first && !G.next(s)) return closeDay();
    const c = G.current(s); log = []; armed = false; selSlot = -1; $('paper').hidden = true;
    customerIn(true); mode = 'serve';
    G.grant(s, c);
    const L = c.tutorial ? window.LESSONS[c.lesson] : null;
    const guideHint = note('물건을 눌러 일을 고른다: CRT 분석 · 공구함 수리 · 서랍 부품');
    if (c.complaint) {
      const arr = G.arrive(s, c), T = window.TALK[c.name], cl = (T && T.complain) || window.TALK_GENERIC.complain;
      hots.book.classList.remove('pulse'); hud(); money();
      return sub([say(c.name + (c.returning ? ' (다시 옴)' : ''), cl[Math.floor(Math.random() * cl.length)] + ' ' + c.say), arr && note(arr, 'err'), note('분석으로 다시 확인하거나 수리한다. 벨 두 번은 거절.')]);
    }
    sub([say(c.name + (c.returning ? ' (다시 옴)' : ''), c.say), L ? note(L.hint, 'hint') : (s.day <= 2 ? guideHint : null)]);
    hots.book.classList.toggle('pulse', !!L && readFor !== c.id);
    if (L && c.lesson === 0 && !readFor) setTimeout(() => openGuide(L.page), 900);
    hud(); money();
  }
  function job(kind) {
    const cc = G.current(s); armed = false;
    if (cc.complaint) return ({ packet: packetWin, repair: repairWin })[kind]({});
    const r = G.choose(s, kind); hud(); money();
    if (r.retry) return sub([say(cc.name, cc.say), note(r.msg, 'hint')]);
    if (!r.ok) { mode = 'done'; customerIn(false); return sub([react(kind === 'skip' ? 'skip' : 'wrong'), note(r.msg, kind === 'skip' ? '' : 'err'), note('벨을 누르면 다음 손님.')]); }
    ({ custom: customWin, repair: repairWin, packet: packetWin })[kind](r);
  }
  function finish(msg, kind) {
    const c = G.current(s); G.lessonDone(s, c);
    closeModal(); mode = 'done'; selSlot = -1; hud(); money();
    sub([kind ? react(kind) : null, note(strip(msg)), c.tutorial ? note(window.LESSONS[c.lesson].after, 'hint') : null, note('벨을 누르면 다음 손님.')]);
  }

  function customWin() {
    const c = G.current(s), want = window.PARTS.find(p => p.kind === c.want).name;
    const draw = msg => {
      modal('<h3>부품 서랍</h3><p>손님이 원하는 것: <b class="msg">' + want + '</b></p>' +
        s.slots.map((p, i) => p ? '<p><button data-i="' + i + '">달기</button> <span class="' + p.grade + '">' + G.partName(p) + '</span></p>' : '').join('') +
        '<p class="msg err">' + (msg || '') + '</p><button id="no">달 부품이 없다 (돌려보냄)</button>');
      $('win').querySelectorAll('button[data-i]').forEach(b => {
        b.onmouseenter = () => { selSlot = +b.dataset.i; drawers(); };
        b.onclick = () => { const r = G.install(s, +b.dataset.i); if (typeof r === 'string') return draw(r); finish(r.msg, 'ok'); };
      });
      $('no').onclick = () => finish('돌려보냈다.', 'skip');
    };
    draw();
  }

  function repairWin(opt) {
    const c = G.current(s), motor = !!c.inspect || (c.complaint && c.complaint.kind === 'slow');
    const N = 20; let dirty = new Set(); while (dirty.size < 6) dirty.add(Math.floor(Math.random() * N));
    let t = C.repairSeconds, over = false;
    modal('<h3>수리: ' + (motor ? '관절 모터 조정' : '단자 닦기') + '</h3><p>' + (motor ? '느슨한 칸을 눌러 조인다.' : '더러운 칸을 눌러 닦는다.') + ' <span id="t"></span>초 안에.</p><div class="grid" id="g"></div><p class="msg" id="rm"></p>');
    const g = $('g'); let timer;
    const end = ok => {
      over = true; clearInterval(timer); $('rm').textContent = ok ? '완료' : '시간 초과';
      setTimeout(() => {
        if (c.complaint) {  // 재방문: 원인이 기계(모터)일 때만 해결된다. 원인이 통신이면 고쳐도 증상이 남는다.
          const r = G.complaintVisit(s, c, { all: ok && c.complaint.kind === 'slow', proof: !!c._opened });
          return finish(r.text, r.ok ? 'ok' : 'fail');
        }
        const gain = G.repairPay(s, ok);
        if (opt && opt.misrepair) G.missedRepair(s, c);   // 통신 문제를 놓침: 값은 받지만 증상이 남아 다시 온다
        finish((ok ? (motor ? '모터를 조였다. +' : '깨끗이 닦았다. +') : '시간이 모자랐다. +') + gain, ok ? 'ok' : 'part');
      }, 500);
    };
    for (let i = 0; i < N; i++) {
      const d = document.createElement('div'); d.className = 'cell' + (dirty.has(i) ? ' dirty' : '');
      d.onclick = () => { if (over || !dirty.has(i)) return; dirty.delete(i); d.classList.remove('dirty'); if (!dirty.size) end(true); };
      g.appendChild(d);
    }
    $('t').textContent = t;
    timer = setInterval(() => { t--; $('t').textContent = Math.max(t, 0); if (t <= 0 && !over) end(false); }, 1000);
  }

  // 회선 기사 가이드: 목차와 페이지를 넘기며 손님 증상에 맞는 항목을 찾는다. modal2라서 분석 창 위에서도 열린다.
  let gpage = null;
  function guideRender() {
    const GD = window.GUIDE;
    let h;
    if (gpage == null) {
      h = '<h3>' + window.GUIDE_TITLE + '</h3><p>목차</p>' + GD.map(g => '<p><button class="toc" data-id="' + g.id + '">' + g.title + (g.locked ? ' (개정판 수록)' : '') + '</button></p>').join('') + '<p><button id="gx" class="pk">덮는다</button></p>';
    } else {
      const i = GD.findIndex(g => g.id === gpage), g = GD[i];
      h = '<h3>' + g.title + '</h3>' + g.body + '<p class="nav"><button id="gp"' + (i <= 0 ? ' disabled' : '') + '>‹ 이전</button><button id="gt">목차</button><button id="gn"' + (i >= GD.length - 1 ? ' disabled' : '') + '>다음 ›</button><button id="gx" class="pk">덮는다</button></p>';
    }
    $('win2').innerHTML = h;
    $('win2').querySelectorAll('.toc').forEach(b => b.onclick = () => { gpage = b.dataset.id; guideRender(); });
    if ($('gp')) { const i = GD.findIndex(g => g.id === gpage); $('gp').onclick = () => { gpage = GD[i - 1].id; guideRender(); }; $('gn').onclick = () => { gpage = GD[i + 1].id; guideRender(); }; $('gt').onclick = () => { gpage = null; guideRender(); }; }
    $('gx').onclick = () => { $('modal2').hidden = true; };
  }
  function openGuide(page) {
    const c = G.current(s); if (c) readFor = c.id; hots.book.classList.remove('pulse');
    if (page !== undefined) gpage = page;
    guideRender(); $('modal2').hidden = false;
  }
  function openBook() {
    const c = G.current(s), L = c && c.tutorial ? window.LESSONS[c.lesson] : null;
    openGuide(L && readFor !== c.id ? L.page : gpage);
  }

  // 패킷 분석: 인터뷰 → 기록 구간 열기 → 증거 고르기 → 판정과 조치
  function packetWin() {
    const c = G.current(s), tut = !!c.tutorial, J = window.Judge, inst = c._inst || (c._inst = J.makeCase(c));
    const A = { asked: [], dialog: [], opens: tut ? 99 : C.openLimit, range: { d: 0, from: 0, to: 24 }, rows: [], pins: new Map(),
                v: window.VERDICTS[0], a: window.ACTIONS_ALL[0], left: tut ? 99 : 1, hint: '' };
    if (c._A) Object.assign(A, c._A, { hint: '' }); c._A = A;   // 되돌아갔다가 다시 들어와도 질문과 열기 횟수가 이어진다
    const qMax = tut ? 99 : C.askLimit, pinMax = tut ? C.pinLimit : C.proofPins, cmp = !!c.complaint;
    const base = Object.keys(window.ASK_LABEL).filter(q => q !== 'prev');
    const opt = (arr, sel) => arr.map(([v, l]) => '<option value="' + v + '"' + (v == sel ? ' selected' : '') + '>' + l + '</option>').join('');
    const hours = n => Array.from({ length: n + 1 }, (_, i) => [i, i + '시']);
    function pinsHtml() {
      return '<div id="pins" class="box"><b>' + (tut ? '증거' : '근거 보여 주기 (선택)') + ' ' + A.pins.size + '/' + pinMax + '</b>' + (tut ? '' : '<p class="memo">손님에게 대표 줄을 보여 주면 납득해서 평판이 조금 더 오른다. 안 보여 줘도 된다.</p>') +
        [...A.pins.values()].map(r => '<div class="pin"><button data-x="' + r.no + '">✕</button>No.' + r.no + ' ' + r.time + ' ' + r.src + ' → ' + r.dst + ' ' + r.info + '</div>').join('') + '</div>';
    }
    function drawPins() {
      $('pins').outerHTML = pinsHtml();
      $('win').querySelectorAll('#pins button[data-x]').forEach(b => b.onclick = () => {
        A.pins.delete(+b.dataset.x); const tr = $('win').querySelector('tr[data-n="' + b.dataset.x + '"]'); if (tr) tr.classList.remove('sel'); drawPins();
      });
    }
    function draw() {
      const cell = x => x === inst.ip ? '<td style="color:#fff">' + x + '</td>' : (tut && !x.startsWith('10.7.') ? '<td style="color:var(--amber)">' + x + '</td>' : '<td>' + x + '</td>');
      const used = A.asked.filter(q => q !== 'prev').length;
      const qs = base.map(q => '<button data-q="' + q + '"' + (A.asked.includes(q) || used >= qMax ? ' disabled' : '') + '>' + window.ASK_LABEL[q] + '</button>').join(' ') + (cmp ? ' <button data-q="prev"' + (A.asked.includes('prev') ? ' disabled' : '') + '>' + window.ASK_LABEL.prev + ' (질문 수에 안 들어감)</button>' : '');
      modal('<h3>CRT · 회선 기록 · ' + c.name + ' · 기기 ' + inst.ip + '</h3>' +
        (tut ? '<div class="coach">' + window.LESSONS[c.lesson].steps.map(x => '<p>' + x + '</p>').join('') + '</div>' : '') +
        '<p><button id="gd">가이드 펼치기</button></p>' +
        '<div class="box"><b>인터뷰</b>' + (tut ? '' : ' (남은 질문 ' + (qMax - used) + ')') + '<div class="qa">' + A.dialog.map(d => '<p class="q">' + d[0] + '</p><p>"' + d[1] + '"</p>').join('') + '</div><p>' + qs + '</p></div>' +
        '<div class="box"><b>기록 열기</b>' + (tut ? '' : ' (남은 횟수 <span id="op">' + A.opens + '</span>)') + '<p>날짜 <select id="rd">' + opt(Array.from({ length: J.DAYS }, (_, i) => [i, J.dayWord(i)]), A.range.d) + '</select> ' +
        '시작 <select id="rf">' + opt(hours(23), A.range.from) + '</select> 끝 <select id="rt">' + opt(hours(24).slice(1), A.range.to) + '</select> <button id="ro"' + (A.opens <= 0 ? ' disabled' : '') + '>열기</button></p>' +
        '<div class="scroll">' + (A.rows.length ? '<table><tr><th>No.</th><th>Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th>Length</th><th>Info</th></tr>' +
          A.rows.map(r => '<tr data-n="' + r.no + '" class="' + (A.pins.has(r.no) ? 'sel' : '') + '" style="cursor:pointer"><td>' + r.no + '</td><td>' + r.time + '</td>' + cell(r.src) + cell(r.dst) + '<td>' + r.proto + '</td><td>' + r.len + '</td><td>' + r.info + '</td></tr>').join('') + '</table>' : '<p style="padding:0 .4em;color:var(--green-dim)">아직 열지 않았다.</p>') + '</div>' +
        '<p class="msg" id="rowhint">' + (A.rows.length ? A.rows.length + '줄. 줄을 누르면 증거로 고른다.' : '') + '</p></div>' +
        pinsHtml() +
        '<p>판정 <select id="v">' + window.VERDICTS.map(v => '<option' + (v === A.v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select> 조치 <select id="a">' + window.ACTIONS_ALL.map(v => '<option' + (v === A.a ? ' selected' : '') + '>' + v + '</option>').join('') + '</select>' + (tut ? '' : ' <span class="msg">제출하면 되돌릴 수 없다</span>') + '</p>' +
        '<p class="msg err" id="h">' + A.hint + '</p><button id="sub2" class="pk">제출</button> <button id="bk">문제가 보이지 않는다 (되돌아가기)</button>' + (cmp ? ' <button id="rf2">죄송합니다, 더 큰 곳에서 받아 보세요 (거절)</button>' : ''));
      if (cmp) $('rf2').onclick = () => finish(G.refuse(s, c), 'refuse');
      $('bk').onclick = () => {
        const cost = G.backFromAnalysis(s, c); closeModal(); hud(); money();
        sub([say(c.name, c.say), note('통신 쪽에는 문제가 보이지 않는다.' + (cost ? ' 분석 장비 사용료 ' + cost + '.' : '') + ' 다른 일을 골라 본다.')]);
      };
      $('gd').onclick = () => openGuide(undefined);
      $('win').querySelectorAll('button[data-q]').forEach(b => b.onclick = () => {
        const q = b.dataset.q, ans = J.ask(inst.id, q, c);
        A.asked.push(q); A.dialog.push([window.ASK_LABEL[q], ans]); log.push(['나', window.ASK_LABEL[q]], [c.name, ans]);
        if (tut && q === 'when') A.range = J.suggestRange(inst.id); draw();
      });
      $('rd').onchange = e => { A.range.d = +e.target.value; }; $('rf').onchange = e => { A.range.from = +e.target.value; }; $('rt').onchange = e => { A.range.to = +e.target.value; };
      $('v').onchange = e => { A.v = e.target.value; }; $('a').onchange = e => { A.a = e.target.value; };
      $('ro').onclick = () => {
        if (A.range.to <= A.range.from) { A.hint = '끝 시각이 시작보다 뒤여야 한다.'; return draw(); }
        c._opened = true; A.opens--; A.rows = J.openRange(inst.id, A.range.d, A.range.from, A.range.to); A.hint = ''; draw();
      };
      $('win').querySelectorAll('tr[data-n]').forEach(tr => tr.onclick = () => {
        const n = +tr.dataset.n;
        if (A.pins.has(n)) { A.pins.delete(n); tr.classList.remove('sel'); }
        else if (A.pins.size >= pinMax) { $('rowhint').textContent = '최대 ' + pinMax + '개다. 하나를 빼야 한다.'; return; }
        else { A.pins.set(n, A.rows.find(r => r.no === n)); tr.classList.add('sel'); }
        drawPins();
      });
      drawPins();
      $('sub2').onclick = () => {
        if (tut && !A.pins.size) { A.hint = '증거로 고른 줄이 없다. 기록을 열고 줄을 골라야 한다.'; return draw(); }
        const res = J.judge(inst.id, { verdict: A.v, rows: [...A.pins.keys()], action: A.a });
        if (!tut) {
          if (cmp) { const r = G.complaintVisit(s, c, res); return finish(r.text, r.ok ? 'ok' : 'fail'); }
          const gain = G.firstVisit(s, c, res);
          return finish('처방을 전했다. 손님은 ' + gain + '을 치르고 돌아갔다.', 'ok');
        }
        if (res.full) return finish('정확하다. +' + G.packetPay(s, res), 'ok');
        A.left--;
        if (A.left <= 0) { const gain = G.packetPay(s, res); const loss = gain ? 0 : G.packetFail(s); return finish(gain ? '근거가 부족했지만 일부는 맞혔다. +' + gain : '풀지 못했다. 손님이 떠났다. -' + loss, gain ? 'part' : 'fail'); }
        const ev = !res.evidence ? (tut ? '근거(고른 ' + res.picked + '줄 중 핵심 ' + res.hit + '줄, 필요 ' + res.need + '줄 / 관계없는 줄 ' + res.wrong + '줄)' : '근거(' + [res.hit < res.need && '핵심이 부족하다', res.wrong > res.maxWrong && '관계없는 줄이 섞였다'].filter(Boolean).join(', ') + ')') : '';
        A.hint = '틀린 항목: ' + [!res.verdict && '판정', ev, !res.action && '조치'].filter(Boolean).join(', ');
        draw();
      };
    }
    draw();
  }

  function closeDay() {
    customerIn(false); mode = 'closed'; $('shutter').classList.add('down'); $('lights').classList.add('off');
    const note1 = G.endDay(s); hud(); money();
    if (s.over) { mode = 'over'; return sub([note('실패. ' + s.over, 'err'), note('벨을 누르면 처음부터.')]); }
    sub([note('셔터를 내렸다. ' + note1), note('벨을 누르면 다음 날.')]);
  }
  function restart() { s = G.newGame(); readFor = null; lastMoney = null; newDay(); }
  window.__dbg = { get s() { return s; }, get mode() { return mode; }, newDay, nextCustomer, use };  // 시험용
  window.Stage.scale();
  document.fonts.ready.then(() => {
    newDay();
    // 시험용: ?t=close,bell,bell 처럼 차례로 실행(close = 열린 창 닫기, 그 밖은 물건 이름). 화면 확인에만 쓴다.
    const steps = (new URLSearchParams(location.search).get('t') || '').split(',').filter(Boolean);
    steps.forEach((st, i) => setTimeout(() => {
      if (st === 'close') { $('modal2').hidden = true; $('modal').hidden = true; }
      else if (st === 'tipcrt') hots.crt.onmouseenter();
      else use(st);
    }, 1200 + i * 700));
  });
})();
