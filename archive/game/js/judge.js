// 사건 생성과 정답 판정. 정답과 숨은 값(사건 시각, 정답 줄)은 이 파일의 registry에만 있다.
// 서버로 옮길 때는 이 파일 전체를 서버로 옮기고, 클라이언트는 makeCase/ask/openRange/judge를 호출만 한다.
(function (root) {
  const DAYS = 7;                       // 화면에서 열 수 있는 날짜 수 (기록 보관은 약 한 달이지만 손님은 최근 7일 안의 일만 가져온다)
  const REG = new Map();
  let seq = 0;
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const pad = n => String(n).padStart(2, '0');
  const GW = '10.7.0.1';

  const PORTS = [21, 22, 23, 25, 53, 80, 110, 135, 139, 443, 445, 3306, 3389, 8080, 9000];
  function dayWord(d) { return d === 0 ? '오늘' : d === 1 ? '어제' : d === 2 ? '그저께' : d + '일 전'; }
  function period(h) { return h < 6 ? '새벽' : h < 11 ? '아침' : h < 17 ? '낮' : h < 21 ? '저녁' : '밤'; }
  // 손님의 시간 표현. 정확도가 곧 난이도다.
  function timeWords(sense, d, h, m) {
    if (sense === 'exact') return dayWord(d) + ' ' + period(h) + ' ' + (h % 12 || 12) + '시 ' + m + '분쯤';
    if (sense === 'rough') return dayWord(d) + ' ' + period(h) + '쯤';
    const other = d + 1 <= DAYS - 1 ? d + 1 : d - 1;
    const pair = Math.random() < 0.5 ? [d, other] : [other, d];
    return dayWord(pair[0]) + '나 ' + dayWord(pair[1]) + ', ' + period(h) + '쯤';
  }

  // 하루치 배경 기록: 매시간 ping, DNS, NTP, keep-alive
  function noiseRows(ip, light) {
    const out = [];
    for (let d = 0; d < DAYS; d++) for (let h = 0; h < 24; h++) {
      const base = (d * 86400) + h * 3600;
      const rtt = 3 + rnd(3);
      out.push({ t: base, day: d, src: ip, dst: GW, proto: 'ICMP', len: 74, info: 'Echo (ping) request id=0x0011', tag: '' });
      out.push({ t: base + 0.004, day: d, src: GW, dst: ip, proto: 'ICMP', len: 74, info: 'Echo (ping) reply id=0x0011 (rtt ' + rtt + ' ms)', tag: 'ping' });
      if (light) { out.push({ t: base + 2800 + rnd(300), day: d, src: ip, dst: GW, proto: 'TCP', len: 66, info: '50222 → 443 [ACK] Seq=1 Ack=1 Len=0 (keep-alive)', tag: '' }); continue; }
      const m1 = 600 + rnd(300);
      out.push({ t: base + m1, day: d, src: ip, dst: GW, proto: 'DNS', len: 74, info: 'Standard query A time.city-net.example', tag: '' });
      out.push({ t: base + m1 + 0.012, day: d, src: GW, dst: ip, proto: 'DNS', len: 90, info: 'Standard query response A 10.7.0.2', tag: '' });
      const m2 = 1800 + rnd(300);
      out.push({ t: base + m2, day: d, src: ip, dst: GW, proto: 'NTP', len: 90, info: 'NTP Version 4, client', tag: '' });
      out.push({ t: base + m2 + 0.013, day: d, src: GW, dst: ip, proto: 'NTP', len: 90, info: 'NTP Version 4, server', tag: '' });
      out.push({ t: base + 2800 + rnd(300), day: d, src: ip, dst: GW, proto: 'TCP', len: 66, info: '50222 → 443 [ACK] Seq=1 Ack=1 Len=0 (keep-alive)', tag: '' });
    }
    return out;
  }
  // 시각은 "daysAgo일 전 hh:mm"을 기록상의 절대 초로 바꾼다 (d=0이 가장 최근 날, 로그는 d가 클수록 과거).
  const at = (d, h, m, s) => d * 86400 + h * 3600 + m * 60 + s;
  function scanRows(inc, grade, spread, easy) {
    const n = easy ? 4 : 5 + rnd(4), ports = [];
    while (ports.length < n) { const p = pick(PORTS); if (!ports.includes(p)) ports.push(p); }
    const open = grade === 'alley' ? pick([80, 9000]) : null;
    if (open && !ports.includes(open)) ports[rnd(ports.length)] = open;
    const att = '203.0.113.' + (10 + rnd(200)), sp = 40000 + rnd(2000);
    const gap = spread ? 25 + rnd(30) : 0.02;
    const rows = []; let t = inc;
    ports.forEach(p => {
      rows.push({ t, src: att, dst: null, proto: 'TCP', len: 60, info: sp + ' → ' + p + ' [SYN] Seq=0 Win=1024', tag: 'k' });
      rows.push({ t: t + 0.001, src: null, dst: att, proto: 'TCP', len: 60, info: p + ' → ' + sp + (p === open ? ' [SYN, ACK] Seq=0 Ack=1' : ' [RST, ACK] Seq=1 Ack=1'), tag: 'k' });
      t += gap;
    });
    return rows;
  }
  function slowRows(inc) {
    return [
      { t: inc, src: 'M', dst: '10.7.0.30', proto: 'TCP', len: 90, info: '50340 → 9000 [PSH, ACK] Len=24 (motor cmd: grip)', tag: 'k' },
      { t: inc + 0.004, src: '10.7.0.30', dst: 'M', proto: 'TCP', len: 90, info: '9000 → 50340 [PSH, ACK] Len=24 (motor ack, torque low)', tag: 'k' }
    ];
  }

  function fmt(t) { const s = t % 86400, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return pad(h) + ':' + pad(m) + ':' + sec.toFixed(3).padStart(6, '0'); }

  // c = 손님 틀. 반환: 화면에 줄 공개 정보. 정답과 시각은 registry에만 남는다.
  function makeCase(c) {
    const comp = c.complaint; if (comp) c = { ...c, kind: comp.kind };
    const id = ++seq, ip = '10.7.' + (1 + rnd(8)) + '.' + (10 + rnd(200));
    const f = c.fixed || {};
    const d = f.d != null ? f.d : (comp ? rnd(2) : rnd(5)), h = f.h != null ? f.h : pick([1, 2, 3, 22, 23, 12, 14, 19]), m = f.m != null ? f.m : rnd(60);
    const inc = at(d, h, m, rnd(40));
    const spread = c.kind === 'scan' && !c.tutorial && Math.random() < 0.4;
    let rows = noiseRows(ip, !!c.tutorial);
    let inc_rows = c.kind === 'scan' ? scanRows(inc, c.grade, spread, !!c.tutorial) : slowRows(inc);
    inc_rows = inc_rows.map(r => ({ ...r, day: d, src: r.src === 'M' || r.src == null ? ip : r.src, dst: r.dst === 'M' || r.dst == null ? ip : r.dst }));
    rows = rows.concat(inc_rows);
    // 로그는 d가 클수록 과거. 시간순으로 정렬해 번호를 매긴다.
    rows.sort((a, b) => (b.day - a.day) || (a.t % 86400) - (b.t % 86400));
    rows.forEach((r, i) => { r.no = i + 1; r.tod = r.t % 86400; r.day = r.day; });
    const key = new Set(c.kind === 'scan' ? rows.filter(r => r.tag === 'k').map(r => r.no) : []);
    const ans = c.kind === 'scan'
      ? { verdict: '포트 스캔 (정찰만 당함)', action: '열린 포트를 닫고 방화벽을 설정한다', need: c.tutorial ? 2 : 3 }
      : { verdict: null, action: null, need: 0 };   // 통신 문제가 없는 사건: 정답은 판정이 아니라 되돌아가 수리하는 것
    ans.maxWrong = c.tutorial ? 2 : 1;
    REG.set(id, { rows, key, ans, d, h, m, sense: c.sense, spread, grade: c.grade, comp });
    return { id, ip, kind: c.kind, days: DAYS };
  }
  // 인터뷰. 시간 감각에 따라 정확하거나 흐릿하게 말한다.
  function ask(id, q, c) {
    const r = REG.get(id), A = root.ASK[c.name]; if (!A) return '…';
    if (q === 'prev') return root.ASK_PREV[r.comp.type];
    if (q === 'part') return A.part[r.grade === 'corp' ? 'corp' : 'alley'];
    if (q === 'when') return A.when.replace('{t}', timeWords(r.sense, r.d, r.h, r.m));
    return A[q];
  }
  // 날짜 d의 [from, to)시 구간의 기록을 연다. 정답 표시(tag)는 넘기지 않는다.
  function openRange(id, d, from, to) {
    const r = REG.get(id);
    return r.rows.filter(x => x.day === d && x.tod >= from * 3600 && x.tod < to * 3600)
      .map(x => ({ no: x.no, time: fmt(x.tod), src: x.src, dst: x.dst, proto: x.proto, len: x.len, info: x.info }));
  }
  // answer = { verdict, rows: [번호], action } → 항목별 맞고 틀림만 돌려준다 (정답 자체는 돌려주지 않는다).
  function judge(id, a) {
    const r = REG.get(id), picked = a.rows;
    if (r.ans.verdict === null) return { verdict: false, evidence: false, action: false, all: false, full: false, proof: false, hit: 0, wrong: picked.length, need: 0, maxWrong: 0, picked: picked.length };
    const hit = picked.filter(n => r.key.has(n)).length, wrong = picked.length - hit;
    const res = { verdict: a.verdict === r.ans.verdict, evidence: hit >= r.ans.need && wrong <= r.ans.maxWrong, action: a.action === r.ans.action, hit, wrong, need: r.ans.need, maxWrong: r.ans.maxWrong, picked: picked.length };
    res.all = res.verdict && res.action;       // 진단이 맞다 (본게임의 기준)
    res.full = res.all && res.evidence;        // 튜토리얼의 기준: 근거까지 맞아야 한다
    res.proof = picked.length >= 1 && wrong === 0;  // 본게임: 보여 준 줄이 모두 핵심이면 근거로 인정
    return res;
  }
  // 튜토리얼 전용: 손님이 정확한 시각을 말했을 때 기록 구간을 미리 채워 준다.
  function suggestRange(id) { const r = REG.get(id); return { d: r.d, from: r.h, to: r.h + 1 }; }
  root.Judge = { makeCase, ask, openRange, judge, suggestRange, DAYS, dayWord };
  if (typeof module !== 'undefined') module.exports = root.Judge;
})(typeof window !== 'undefined' ? window : globalThis);
