(function () {
  const $ = id => document.getElementById(id), G = window.Game, C = window.CONFIG;
  let s = G.newGame(), readFor = null;

  function hud() {
    $('day').textContent = '날짜 ' + s.day + '일';
    $('money').textContent = '소지금 ' + s.money;
    $('rep').textContent = '평판 ' + s.rep + ' (' + G.tierName(s) + ')';
    $('news').textContent = s.news || '';
    const left = C.rentEvery - ((s.day - 1) % C.rentEvery);
    $('rent').textContent = '납부까지 ' + left + '일 (' + G.rentTotal() + ')';
    $('drawer').innerHTML = s.slots.map((p, i) =>
      '<div class="slot' + (p ? ' full' : '') + '">' + (p ? '<span class="' + p.grade + '">' + G.partName(p) + '</span>' : '빈 칸 ' + (i + 1)) + '</div>').join('');
  }
  // 손님 반응 대사. 상황 kind: ok, part, fail, wrong, skip
  function react(kind) {
    const c = G.current(s), T = window.TALK[c.name], arr = (T && T[kind]) || window.TALK_GENERIC[kind]; if (!arr) return '';
    const l = arr[Math.floor(Math.random() * arr.length)];
    return '<div class="say"><b>' + c.name + '</b> "' + l + '"</div>';
  }
  const talk = t => { $('talk').innerHTML = t; };
  const acts = list => {
    $('actions').innerHTML = '';
    list.forEach(([label, fn, cls]) => { const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.onclick = fn; $('actions').appendChild(b); });
  };
  function modal(html) { $('win').innerHTML = html; $('modal').hidden = false; }
  const closeModal = () => { $('modal').hidden = true; $('win').innerHTML = ''; };

  function newDay() {
    $('shutter').classList.remove('down');
    G.startDay(s); hud();
    if (s.stock.length) return merchant();
    nextCustomer(true);
  }
  function merchant() {
    $('customer').style.opacity = 0;
    const draw = (msg) => {
      modal('<h3>상인이 왔다 (' + C.merchantEvery + '일마다)</h3><p>재고는 이번에 가져온 것뿐이다. 보관함 ' + C.slots + '칸.</p>' +
        s.stock.map((p, i) => p ? '<p><button data-i="' + i + '">사기</button> <span class="' + p.grade + '">' + G.partName(p) + '</span> — ' + window.GRADES[p.grade].buy + '</p>' : '<p>(팔림)</p>').join('') +
        '<p class="msg">' + (msg || '') + '</p><button id="done" class="pk">장사 시작</button>');
      $('win').querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { const e = G.buy(s, +b.dataset.i); hud(); draw(e || '샀다.'); });
      $('done').onclick = () => { closeModal(); nextCustomer(true); };
    };
    draw();
  }
  function nextCustomer(first) {
    if (!first && !G.next(s)) return closeDay();
    const c = G.current(s);
    $('customer').style.opacity = 1;
    $('body').style.background = c.look;
    $('who').textContent = c.name + (c.returning ? ' (다시 왔다)' : '');
    G.grant(s, c);
    const L = c.tutorial ? window.LESSONS[c.lesson] : null;
    if (c.complaint) {
      const arr = G.arrive(s, c), T = window.TALK[c.name], cl = (T && T.complain) || window.TALK_GENERIC.complain;
      talk((arr ? '<div class="msg err">' + arr + '</div>' : '') + '<div class="say"><b>' + c.name + '</b> "' + cl[Math.floor(Math.random() * cl.length)] + ' ' + c.say + '"</div>');
      $('papers').classList.remove('pulse');
      offer(c);
      return hud();
    }
    talk('"' + c.say + '"' + (L ? '<div class="hintline">' + L.hint + '</div>' : ''));
    $('papers').classList.toggle('pulse', !!L && readFor !== c.id);
    if (L && c.lesson === 0 && !readFor) setTimeout(() => openGuide(L.page), 300);
    offer(c);
    hud();
  }
  // 손님 앞에서 고르는 일. 불만 손님은 일을 고르는 대신 다시 확인하거나 수리하거나 거절한다.
  function offer(c) {
    if (c.complaint) {
      return acts([['패킷 분석으로 다시 확인', () => job('packet'), 'pk'], ['수리', () => job('repair')],
                   ['죄송합니다, 더 큰 곳에서 받아 보세요 (거절)', () => finish(G.refuse(s, c), 'refuse')]]);
    }
    acts([
      ['커스터마이징', () => job('custom')],
      ['간단한 수리', () => job('repair')],
      ['패킷 분석', () => job('packet'), 'pk'],
      ['돌려보내기', () => job('skip')]
    ]);
  }
  function job(kind) {
    const cc = G.current(s);
    if (cc.complaint) return ({ packet: packetWin, repair: repairWin })[kind]({});
    const r = G.choose(s, kind); hud();
    if (r.retry) { talk(r.msg); return; }
    if (!r.ok) { talk(react(kind === 'skip' ? 'skip' : 'wrong') + r.msg); return acts([['다음 손님', () => nextCustomer()]]); }
    ({ custom: customWin, repair: repairWin, packet: packetWin })[kind](r);
  }
  function finish(msg, kind) {
    const c = G.current(s); G.lessonDone(s, c);
    if (c.tutorial) msg += '<div class="coach"><p>' + window.LESSONS[c.lesson].after + '</p></div>';
    closeModal(); hud(); talk((kind ? react(kind) : '') + msg); acts([['다음 손님', () => nextCustomer()]]); }

  function customWin() {
    const c = G.current(s), want = window.PARTS.find(p => p.kind === c.want).name;
    const draw = msg => {
      modal('<h3>부품 창</h3><p>손님이 원하는 것: <b>' + want + '</b></p>' +
        s.slots.map((p, i) => p ? '<p><button data-i="' + i + '">달기</button> <span class="' + p.grade + '">' + G.partName(p) + '</span></p>' : '').join('') +
        '<p class="msg err">' + (msg || '') + '</p><button id="no">달 부품이 없다 (돌려보냄)</button>');
      $('win').querySelectorAll('button[data-i]').forEach(b => b.onclick = () => {
        const r = G.install(s, +b.dataset.i); if (typeof r === 'string') return draw(r); finish(r.msg, 'ok');
      });
      $('no').onclick = () => finish('돌려보냈다.', 'skip');
    };
    draw();
  }

  function repairWin(opt) {
    const c = G.current(s), motor = !!c.inspect || (c.complaint && c.complaint.kind === 'slow');
    const N = 20; let dirty = new Set(); while (dirty.size < 6) dirty.add(Math.floor(Math.random() * N));
    let t = C.repairSeconds, over = false;
    modal('<h3>수리 창: ' + (motor ? '관절 모터 조정' : '단자 닦기') + '</h3><p>' + (motor ? '느슨한 칸을 눌러 조인다.' : '더러운 칸을 눌러 닦는다.') + ' <span id="t"></span>초 안에.</p><div class="grid" id="g"></div><p class="msg" id="rm"></p>');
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
    const go = id => { const e = $(id); return e; };
    if ($('gp')) { const i = GD.findIndex(g => g.id === gpage); $('gp').onclick = () => { gpage = GD[i - 1].id; guideRender(); }; $('gn').onclick = () => { gpage = GD[i + 1].id; guideRender(); }; $('gt').onclick = () => { gpage = null; guideRender(); }; }
    $('gx').onclick = () => { $('modal2').hidden = true; };
  }
  function openGuide(page) {
    const c = G.current(s); if (c) readFor = c.id; $('papers').classList.remove('pulse');
    if (page !== undefined) gpage = page;
    guideRender(); $('modal2').hidden = false;
  }
  $('papers').onclick = () => { if ($('modal').hidden) { const c = G.current(s), L = c && c.tutorial ? window.LESSONS[c.lesson] : null; openGuide(L && readFor !== c.id ? L.page : gpage); } };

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
      return '<div id="pins" class="box"><b>' + (tut ? '증거' : '근거 보여 주기 (선택)') + ' ' + A.pins.size + '/' + pinMax + '</b>' + (tut ? '' : '<div style="font-size:12px;color:#8fa0d0">손님에게 대표 줄을 보여 주면 납득해서 평판이 조금 더 오른다. 안 보여 줘도 된다.</div>') +
        [...A.pins.values()].map(r => '<div class="pin"><button data-x="' + r.no + '">✕</button>No.' + r.no + ' ' + r.time + ' ' + r.src + ' → ' + r.dst + ' ' + r.info + '</div>').join('') + '</div>';
    }
    function drawPins() {
      $('pins').outerHTML = pinsHtml();
      $('win').querySelectorAll('#pins button[data-x]').forEach(b => b.onclick = () => {
        A.pins.delete(+b.dataset.x); const tr = $('win').querySelector('tr[data-n="' + b.dataset.x + '"]'); if (tr) tr.classList.remove('sel'); drawPins();
      });
    }
    function draw() {
      const cell = x => x === inst.ip ? '<td style="color:var(--cy);font-weight:bold">' + x + '</td>' : (tut && !x.startsWith('10.7.') ? '<td style="color:var(--pk);font-weight:bold">' + x + '</td>' : '<td>' + x + '</td>');
      const used = A.asked.filter(q => q !== 'prev').length;
      const qs = base.map(q => '<button data-q="' + q + '"' + (A.asked.includes(q) || used >= qMax ? ' disabled' : '') + '>' + window.ASK_LABEL[q] + '</button>').join(' ') + (cmp ? ' <button data-q="prev"' + (A.asked.includes('prev') ? ' disabled' : '') + '>' + window.ASK_LABEL.prev + ' (질문 수에 안 들어감)</button>' : '');
      modal('<h3>분석 창 / 손님 ' + c.name + ' / 기기 IP <span style="color:var(--cy)">' + inst.ip + '</span></h3>' +
        (tut ? '<div class="coach">' + window.LESSONS[c.lesson].steps.map(x => '<p>' + x + '</p>').join('') + '</div>' : '') +
        '<p><button id="gd">가이드 펼치기</button></p>' +
        '<div class="box"><b>인터뷰</b>' + (tut ? '' : ' (남은 질문 ' + (qMax - used) + ')') + '<div class="qa">' + A.dialog.map(d => '<p class="q">▶ ' + d[0] + '</p><p>"' + d[1] + '"</p>').join('') + '</div><p>' + qs + '</p></div>' +
        '<div class="box"><b>기록 열기</b>' + (tut ? '' : ' (남은 횟수 <span id="op">' + A.opens + '</span>)') + '<p>날짜 <select id="rd">' + opt(Array.from({ length: J.DAYS }, (_, i) => [i, J.dayWord(i)]), A.range.d) + '</select> ' +
        '시작 <select id="rf">' + opt(hours(23), A.range.from) + '</select> 끝 <select id="rt">' + opt(hours(24).slice(1), A.range.to) + '</select> <button id="ro"' + (A.opens <= 0 ? ' disabled' : '') + '>열기</button></p>' +
        '<div class="scroll">' + (A.rows.length ? '<table><tr><th>No.</th><th>Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th>Length</th><th>Info</th></tr>' +
          A.rows.map(r => '<tr data-n="' + r.no + '" class="' + (A.pins.has(r.no) ? 'sel' : '') + '" style="cursor:pointer"><td>' + r.no + '</td><td>' + r.time + '</td>' + cell(r.src) + cell(r.dst) + '<td>' + r.proto + '</td><td>' + r.len + '</td><td>' + r.info + '</td></tr>').join('') + '</table>' : '<p style="padding:6px">아직 열지 않았다.</p>') + '</div>' +
        '<p class="msg" id="rowhint">' + (A.rows.length ? A.rows.length + '줄. 줄을 누르면 증거로 고른다.' : '') + '</p></div>' +
        pinsHtml() +
        '<p>판정 <select id="v">' + window.VERDICTS.map(v => '<option' + (v === A.v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select> 조치 <select id="a">' + window.ACTIONS_ALL.map(v => '<option' + (v === A.a ? ' selected' : '') + '>' + v + '</option>').join('') + '</select>' + (tut ? '' : ' <span style="color:var(--yl)">제출하면 되돌릴 수 없다</span>') + '</p>' +
        '<p class="msg err" id="h">' + A.hint + '</p><button id="sub" class="pk">제출</button> <button id="bk">문제가 보이지 않는다 (되돌아가기)</button>' + (cmp ? ' <button id="rf2">죄송합니다, 더 큰 곳에서 받아 보세요 (거절)</button>' : ''));
      if (cmp) $('rf2').onclick = () => finish(G.refuse(s, c), 'refuse');
      $('bk').onclick = () => {
        const cost = G.backFromAnalysis(s, c); closeModal(); hud();
        talk('<div class="msg">통신 쪽에는 문제가 보이지 않는다.' + (cost ? ' 분석 장비 사용료 ' + cost + '.' : '') + ' 다른 일을 골라 본다.</div><div class="say"><b>' + c.name + '</b> "' + c.say + '"</div>');
        offer(c);
      };
      $('gd').onclick = () => openGuide(undefined);
      $('win').querySelectorAll('button[data-q]').forEach(b => b.onclick = () => { const q = b.dataset.q; A.asked.push(q); A.dialog.push([window.ASK_LABEL[q], J.ask(inst.id, q, c)]); if (tut && q === 'when') A.range = J.suggestRange(inst.id); draw(); });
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
      $('sub').onclick = () => {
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
    $('customer').style.opacity = 0; acts([]); $('shutter').classList.add('down');
    const note = G.endDay(s); hud();
    if (s.over) { talk('<b>실패.</b> ' + s.over); return acts([['처음부터', restart, 'pk']]); }
    talk('셔터를 내렸다. ' + note);
    acts([['다음 날', newDay, 'pk']]);
  }
  function restart() { s = G.newGame(); readFor = null; newDay(); }
  window.__dbg = { get s() { return s; }, newDay, nextCustomer };  // 시험용
  newDay();
})();
