// 게임 규칙. 화면과 분리해 두어 node로 시험할 수 있다.
(function (root) {
  const C = root.CONFIG, PARTS = root.PARTS, GR = root.GRADES, CUS = root.CUSTOMERS;
  const rnd = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rnd(arr.length)];

  function newGame() {
    return { rep: 0, acc: [], pending: [], news: '', lesson: 0, day: 1, money: C.startMoney, slots: Array(C.slots).fill(null),
             returns: [], queue: [], idx: 0, stock: [], over: null, log: [] };
  }
  function isMerchantDay(s) { return s.day % C.merchantEvery === 0; }
  function isRentDay(s) { return s.day % C.rentEvery === 0; }
  function rentTotal() { return Object.values(C.rent).reduce((a, b) => a + b, 0); }

  function makeStock() {
    const n = 3 + rnd(2), out = [];
    for (let i = 0; i < n; i++) {
      const p = pick(PARTS), g = Math.random() < 0.5 ? 'corp' : 'alley';
      out.push({ kind: p.kind, grade: g });
    }
    return out;
  }
  function partName(p) {
    const base = PARTS.find(x => x.kind === p.kind);
    return base.name + ' (' + GR[p.grade].label + ')';
  }
  function buy(s, i) {
    const p = s.stock[i], free = s.slots.indexOf(null);
    if (!p) return '이미 샀다.';
    if (free < 0) return '보관함이 가득 찼다.';
    const cost = GR[p.grade].buy;
    if (s.money < cost) return '돈이 모자라다.';
    s.money -= cost; s.slots[free] = p; s.stock[i] = null; return null;
  }

  // 평판
  const R = C.rep;
  function tierIdx(s) { return R.tiers.filter(t => s.rep >= t).length; }
  function tierName(s) { return R.names[tierIdx(s)]; }
  function mult(s) { return R.mult[tierIdx(s)]; }
  function addRep(s, n) { s.rep = Math.max(R.min, s.rep + n); }
  function pickSense(s) {
    const w = R.sense[tierIdx(s)], tot = w[0] + w[1] + w[2]; let r = Math.random() * tot;
    return r < w[0] ? 'exact' : r < w[0] + w[1] ? 'rough' : 'vague';
  }
  const between = ([a, b]) => a + rnd(b - a + 1);

  function startDay(s) {
    s.stock = isMerchantDay(s) ? makeStock() : [];
    // 입소문: 정답을 받은 손님들의 평판이 하루 뒤에 합쳐서 반영된다 (누가 만족했는지는 알려 주지 않는다)
    const due = s.pending.filter(p => p.day <= s.day); s.pending = s.pending.filter(p => p.day > s.day);
    s.news = '';
    if (due.length) { const sum = due.reduce((a, p) => a + p.amt, 0); addRep(s, sum); s.news = '입소문이 돌았다. 평판 ' + (sum > 0 ? '+' : '') + sum; }
    const q = [];
    s.returns.filter(r => r.day <= s.day).forEach(r => { const base = CUS.find(c => c.id === r.cid); q.push({ ...base, returning: true, say: r.say || base.say, complaint: r.complaint ? { ...r.complaint } : undefined }); });
    s.returns = s.returns.filter(r => r.day > s.day);
    const L = root.LESSONS, lessonCus = CUS.filter(c => c.tutorial);
    for (let i = s.lesson; i < lessonCus.length && q.length < C.customersPerDay; i++) q.push({ ...lessonCus[i] });
    // 튜토리얼 손님이 먼저 오도록 앞으로 정렬한다.
    q.sort((a, b) => (b.tutorial ? 1 : 0) - (a.tutorial ? 1 : 0) || (a.tutorial ? a.lesson - b.lesson : 0));
    // 튜토리얼이 끝나기 전에는 패킷 손님이 무작위로 오지 않는다.
    const pool = CUS.filter(c => !c.tutorial && !c.later && (s.lesson >= L.length || (c.truth !== 'packet' && !c.inspect)));
    while (q.length < C.customersPerDay) { const c = { ...pick(pool) }; if (c.truth === 'packet' && R.senseByTier) c.sense = pickSense(s); q.push(c); }
    s.queue = q; s.idx = 0;
  }
  function current(s) { return s.queue[s.idx]; }
  function next(s) { s.idx++; return s.idx < s.queue.length; }

  // 일을 고른다. 맞으면 null, 틀리면 벌금을 내고 손님이 떠난다.
  function choose(s, job) {
    const c = current(s);
    if (c.tutorial && job === 'skip') return { ok: false, retry: true, fee: 0, msg: '이 손님은 지금 돌려보낼 수 없다. 서류 더미의 노트대로 해 본다.' };
    if (job === 'skip') return { ok: false, fee: 0, msg: '돌려보냈다.' };
    if (c.truth === job) return { ok: true };
    if (c._back && c.truth === 'packet' && job === 'repair') return { ok: true, misrepair: true };   // 통신 문제를 놓치고 기계만 고침 → 증상이 남아 다시 온다
    if (job === 'packet' && c.inspect) return { ok: true };   // 원인이 모호한 증상은 분석으로 먼저 확인해 볼 수 있다
    if (c.tutorial) return { ok: false, retry: true, fee: 0, msg: root.LESSONS[c.lesson].wrong };
    s.money -= C.wrongPickFee;
    return { ok: false, fee: C.wrongPickFee, msg: '일을 잘못 짚었다. 손님이 화를 내며 떠났다. -' + C.wrongPickFee };
  }
  function install(s, slotIdx) {
    const c = current(s), p = s.slots[slotIdx];
    if (!p || p.kind !== c.want) return '이 손님이 원하는 부품이 아니다.';
    const gain = Math.floor((C.fee.custom + GR[p.grade].sell) * mult(s));
    s.money += gain; s.slots[slotIdx] = null;
    let msg = '달아 주었다. +' + gain;
    if (p.grade === 'alley' && p.kind === 'comm') {
      const d = C.returnDelay[0] + rnd(C.returnDelay[1] - C.returnDelay[0] + 1);
      const back = CUS.find(x => x.truth === 'packet' && x.kind === 'scan' && x.grade === 'alley' && !x.tutorial && !x.later);
      if (p.kind === 'comm' && back) s.returns.push({ day: s.day + d, cid: back.id, say: '지난번에 단 통신 모듈 이후로 이상해요. 팔이 가끔 멈칫해요.' });
    }
    return { msg, gain };
  }
  function repairPay(s, cleanedAll) {
    const gain = Math.floor((cleanedAll ? C.fee.repair : Math.floor(C.fee.repair / 2)) * mult(s));
    s.money += gain; return gain;
  }
    // 튜토리얼 손님을 한 명 끝냈다. 부품 지급도 여기서 한다.
  function lessonDone(s, c) { if (c.tutorial) s.lesson = Math.max(s.lesson, c.lesson + 1); }
  function grant(s, c) {
    const g = c.tutorial && root.LESSONS[c.lesson].give;
    if (!g) return;
    const free = s.slots.indexOf(null);
    if (free >= 0 && !s.slots.some(p => p && p.kind === g.kind)) s.slots[free] = { ...g };
  }
  function tutDone(s) { return s.lesson >= root.LESSONS.length; }
  function packetPay(s, res) {
    const gain = Math.floor((res.full ? C.fee.packet : (res.verdict && res.action ? Math.floor(C.fee.packet * 2 / 3) : 0)) * mult(s));
    s.money += gain; return gain;
  }
  // ---- 본게임 패킷 분석: 진단을 말하면 값은 바로 받고, 맞았는지는 모른다 ----
  function recentAcc(s) { const a = s.acc.slice(-10); return a.length ? a.filter(Boolean).length / a.length : 1; }
  function firstVisit(s, c, res) {
    const gain = Math.floor(C.fee.packet * mult(s)); s.money += gain;
    const accNow = recentAcc(s); s.acc.push(!!res.all);
    if (res.all) {
      s.pending.push({ day: s.day + 1, amt: R.correct + (res.proof ? R.proof : 0) });
      if (Math.random() < C.bBase * accNow) s.returns.push({ day: s.day + between(C.bDelay), cid: c.id, complaint: { type: 'B', kind: c.kind === 'scan' ? 'slow' : 'scan', orig: c.kind } });
    } else {
      s.returns.push({ day: s.day + between(C.complaintDelay), cid: c.id, complaint: { type: 'A', kind: c.kind, orig: c.kind } });
    }
    return gain;
  }
  // 불만 손님이 도착했을 때: 오진의 평판 손실이 이때 반영된다 (A만)
  function arrive(s, c) {
    if (c.complaint && c.complaint.type === 'A' && !c.complaint.arrived) { c.complaint.arrived = true; addRep(s, R.wrong); return '가게 이야기가 좋지 않게 돌고 있었다. 평판 ' + R.wrong; }
    return '';
  }
  function compensation(c) { return Math.floor(C.fee.packet * (C.compensation[c.complaint.orig] || 1)); }
  function complaintVisit(s, c, res) {
    const comp = compensation(c);
    if (c.complaint.type === 'A') {
      if (res.all) { const pay = Math.floor(comp * C.compShare); s.money -= pay; addRep(s, R.complaintOk); return { ok: true, text: '이번에는 제대로 짚었다. 배상금 ' + pay + '만 내고 마무리했다. 평판 +' + R.complaintOk };
      }
      s.money -= comp; addRep(s, R.complaintFail); return { ok: false, text: '또 틀렸다. 배상금 ' + comp + ' 지불. 평판 ' + R.complaintFail + ' (이 손님은 다시 오지 않는다)' };
    }
    if (res.all) {
      const gain = Math.floor(C.fee.packet * mult(s)), bonus = res.proof ? Math.floor(C.fee.packet * C.bBonus) : 0;
      s.money += gain + bonus; addRep(s, R.complaintOk);
      return { ok: true, text: '새로운 문제였다. ' + (res.proof ? '기록을 보여 주어 오해가 풀렸다. 사례금 ' + bonus + ' 포함 +' + (gain + bonus) : '+' + gain) + '. 평판 +' + R.complaintOk };
    }
    s.money -= comp; addRep(s, R.complaintFail); return { ok: false, text: '이번에도 틀렸다. 배상금 ' + comp + ' 지불. 평판 ' + R.complaintFail };
  }
  function refuse(s, c) {
    addRep(s, R.refuse);
    const refund = c.complaint.type === 'A' ? C.fee.packet : 0; s.money -= refund;
    return '"죄송합니다, 더 큰 곳에서 받아 보세요." ' + (refund ? '기본료 ' + refund + ' 환불. ' : '') + '평판 ' + R.refuse;
  }
  // 분석 창에서 통신 문제가 안 보여 되돌아간다. 장비 사용료를 한 번 낸다.
  function backFromAnalysis(s, c) { if (c._back) return 0; c._back = true; s.money -= C.backCost; return C.backCost; }
  function missedRepair(s, c) {
    s.acc.push(false);
    s.returns.push({ day: s.day + between(C.complaintDelay), cid: c.id, complaint: { type: 'A', kind: c.kind, orig: c.kind } });
  }
  function packetFail(s) { s.money -= C.wrongPickFee; return C.wrongPickFee; }

  // 하루 끝. 납부일이면 낸다. 못 내면 실패.
  function endDay(s) {
    let note = '';
    if (isRentDay(s)) {
      const due = rentTotal();
      if (s.money < due) { s.over = '납부일(' + s.day + '일)에 ' + due + '를 내지 못했다. 가게를 잃었다.'; return s.over; }
      s.money -= due; note = '자리세와 자격증 유지비 ' + due + ' 납부.';
    }
    s.day++; return note;
  }
  root.Game = { newGame, startDay, current, next, isMerchantDay, isRentDay, rentTotal,
                buy, partName, backFromAnalysis, missedRepair, tierName, tierIdx, mult, firstVisit, arrive, complaintVisit, refuse, lessonDone, grant, tutDone, choose, install, repairPay, packetPay, packetFail, endDay };
})(typeof window !== 'undefined' ? window : globalThis);
