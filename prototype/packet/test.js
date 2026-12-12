// node test.js : 생성기, 필터, 바이트 조립, 정답 도달 가능성을 자동으로 확인한다
const assert = require('assert'), G = require('./gen.js'), F = require('./filter.js'), B = require('./build.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
for (const type of ['scan', 'normal']) for (let seed = 1; seed <= 25; seed++) {
  const c = G.makeCase({ type, seed }), c2 = G.makeCase({ type, seed });
  ok(c.packets.length > 1500 && c.packets.length < 4000, `패킷 수 ${c.packets.length}`);
  ok(JSON.stringify(c.packets.slice(0, 50).map(p => [p.t, p.src, p.info, p.ipid])) === JSON.stringify(c2.packets.slice(0, 50).map(p => [p.t, p.src, p.info, p.ipid])), '같은 시드는 같은 사건');
  ok(c.packets.every((p, i) => p.no === i + 1 && (i === 0 || p.t >= c.packets[i - 1].t)), '번호와 시간순');
  const T = c.truth;
  if (type === 'scan') {
    const f = F.compile(T.hint); ok(f.ok, '정답 필터 문법: ' + f.error);
    const hit = c.packets.filter(f.match), att = hit.filter(p => p.src === T.attackerIp);
    ok(hit.length === att.length, `정답 필터 결과는 공격자 패킷뿐이어야 한다 (${hit.length} vs ${att.length}) seed ${seed}`);
    ok(att.length >= T.ports.length, '모든 포트 시도가 보인다');
    ok(new Set(att.map(p => p.dport)).size === T.ports.length, '포트 수 일치');
    const bad = F.compile('tcp.flags.syn == 1 && tcp.flags.ack == 0').match; ok(c.packets.filter(bad).some(p => p.src === '10.7.0.9'), '점검 호스트(오탐)가 섞여 있다');
    const r = G.gradeReport(c, { verdict: 'scan', ip: T.attackerIp, t: T.incStart + 5, action: T.actions[0] }); ok(r.full, '정답 채점');
    if (T.openPorts.length) {                                  // 사건 A(11-28): 열린 포트 → 확인 접속, 조치는 모듈 교체, 방화벽은 부분
      const cf = c.packets.filter(p => p.src === T.attackerIp && p.dport === T.openPorts[0] && p.flags.ack && !p.flags.syn);
      ok(cf.length >= 2 && cf.some(p => p.flags.rst), '확인 접속(연결 완료 후 끊기)');
      ok(c.packets.some(p => p.src === c.device.ip && p.dst === T.attackerIp && p.flags.syn && p.flags.ack && p.sport === T.openPorts[0]), '열린 포트의 SYN-ACK');
      const fw = G.gradeReport(c, { verdict: 'scan', ip: T.attackerIp, t: T.incStart + 5, action: 'firewall' }); ok(!fw.all && fw.actionPartial, '방화벽 = 부분 정답');
      ok(T.variant === 'open' && T.actions[0] === 'replace', '변주 open');
    } else ok(T.variant === 'closed' && T.actions.includes('firewall'), '변주 closed');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).all, '오답 채점');
  } else {
    ok(c.packets.some(p => p.src === '10.7.0.9'), '점검 호스트가 있다');
    ok(G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).full, '정상 정답');
  }
  const sample = [c.packets[0], c.packets[100], c.packets[c.packets.length >> 1], c.packets[c.packets.length - 1]];
  sample.forEach(p => { const d = B.dissect(p, G.zoneOf); ok(d.bytes.length === p.len, `프레임 길이 ${d.bytes.length} vs ${p.len} (${p.info})`); ok(d.tree.length >= 3, '트리'); ok(d.bytes[12] === 8 && d.bytes[13] === 0, '이더타입'); });
}
// 사건 B(밤마다 나가는 짐, 11-28): 정해진 업로드는 펌웨어가 밝힌 시간대에만 기업 서버로, 유출 변주는 그 밖에서 뒷골목으로 하나
let leaks = 0;
for (let seed = 1; seed <= 40; seed++) {
  const c = G.makeCase({ type: 'upload', seed }), T = c.truth, m = s => c.packets.filter(F.compile(s).match);
  ok(JSON.stringify(G.makeCase({ type: 'upload', seed }).packets.slice(-30).map(p => [p.t, p.info])) === JSON.stringify(c.packets.slice(-30).map(p => [p.t, p.info])), '같은 시드는 같은 사건(B)');
  ok(c.packets.every((p, i) => p.no === i + 1 && (i === 0 || p.t >= c.packets[i - 1].t)), '번호와 시간순(B)');
  const fw = m('http.file_data contains "upload-window"'); ok(fw.length >= 8, '펌웨어 응답에 업로드 시간대');
  ok(fw[0].meta.text.includes(`upload-window=`), '본문');
  const big = m('tcp.len > 1000'), corp = big.filter(p => p.dst === '198.51.100.20');
  ok(T.uploads.slice(0, 3).every(t => { const s = t % 86400; return s >= T.window[0] && s < T.window[1]; }), '정해진 업로드는 시간대 안');
  ok(corp.every(p => { const s = p.t % 86400; return s >= T.window[0] && s < T.window[1] + 60; }), '기업 서버로 가는 큰 세그먼트는 모두 시간대 안');
  ok(!m('tcp.len > 1000 && ip.src != 10.7.0.0/16').length, '큰 세그먼트는 기기가 보낸 것뿐');
  if (T.variant === 'leak') {
    leaks++; const h = m(T.hint); ok(h.length >= 40 && h.every(p => p.dst === T.attackerIp), '유출 힌트는 유출 흐름만');
    ok(G.gradeReport(c, { verdict: 'exfil', ip: T.attackerIp, t: T.incStart + 1, action: 'block' }).full, '유출 정답');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).all, '유출을 정상으로 = 오답');
  } else {
    ok(big.length === corp.length, '정상 변주: 큰 업로드는 모두 기업 서버로');
    ok(G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).full, '정상 정답(B)');
    ok(!G.gradeReport(c, { verdict: 'exfil', ip: '198.51.100.20', t: T.uploads[0], action: 'cut' }).all, '정상을 유출로 = 오답');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'replace' }).all, '정상인데 교체 = 조치 틀림');
  }
  const s = [c.packets[0], big[0], fw[0], c.packets[c.packets.length - 1]];
  s.forEach(p => { const d = B.dissect(p, G.zoneOf); ok(d.bytes.length === p.len, `프레임 길이(B) ${d.bytes.length} vs ${p.len}`); });
}
ok(leaks >= 4 && leaks <= 18, `유출 변주 비율 ${leaks}/40`);
// 마지막 사건(35일 밤, 11-29): 세 변주 모두 관리국 점검이 배경에 있고, 정답은 변주마다 다르다
for (const v of ['audit', 'probe', 'leak']) for (let seed = 1; seed <= 15; seed++) {
  const c = G.makeCase({ type: 'final', seed, variant: v, model: 'RT-1', grade: 'corp' }), T = c.truth, m = q => c.packets.filter(F.compile(q).match);
  ok(T.variant === v, '변주 지정(final)');
  ok(JSON.stringify(G.makeCase({ type: 'final', seed, variant: v, model: 'RT-1', grade: 'corp' }).packets.slice(-20).map(p => [p.t, p.info])) === JSON.stringify(c.packets.slice(-20).map(p => [p.t, p.info])), '같은 시드는 같은 사건(final)');
  ok(c.packets.every((p, i) => p.no === i + 1 && (i === 0 || p.t >= c.packets[i - 1].t)), '번호와 시간순(final)');
  const au = m('ip.src == 198.51.100.30'); ok(au.length >= 10 && au.some(p => p.app === 'http' && p.meta.uri.includes('0735')), '관리국 점검(문서 번호 0735)');
  const hit = m(T.hint); ok(hit.length > 0, '정답 필터가 무언가를 보인다(final)');
  if (v === 'audit') { ok(G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).full, '점검 = 정상');
    ok(G.gradeReport(c, { verdict: 'normal', ip: '198.51.100.30', t: null, action: 'none' }).full, '점검 = 정상(IP를 적어 두어도)');
    ok(!G.gradeReport(c, { verdict: 'intrusion', ip: '198.51.100.30', t: T.audits[0], action: 'block' }).all, '점검을 막으면 오답');
    ok(!m('tcp.len > 1000').length, '점검 변주에는 큰 업로드가 없다'); }
  if (v === 'probe') { const sc = hit.filter(p => p.src === T.attackerIp); ok(hit.every(p => p.src === T.attackerIp || p.src === '198.51.100.30') && new Set(sc.map(p => p.dport)).size === 8, '스캔 힌트 = 스캔 8포트 + 점검 SYN 2(함정)');
    ok(hit.filter(p => p.src === '198.51.100.30').length === 2, '점검은 SYN 두 번(어제·오늘 낮)');
    ok(G.gradeReport(c, { verdict: 'scan', ip: T.attackerIp, t: T.incStart + 2, action: 'firewall' }).full, '스캔 정답(final)');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).all, '스캔을 정상으로 = 오답(final)'); }
  if (v === 'leak') { ok(hit.length >= 30 && hit.every(p => p.dst === T.attackerIp), '유출 힌트는 유출 흐름만(final)');
    ok(G.gradeReport(c, { verdict: 'exfil', ip: T.attackerIp, t: T.incStart + 1, action: 'cut' }).full, '유출 정답(final)');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).all, '유출을 정상으로 = 오답(final)'); }
  [c.packets[0], au[0], hit[0]].forEach(p => { const d = B.dissect(p, G.zoneOf); ok(d.bytes.length === p.len, `프레임 길이(final) ${d.bytes.length} vs ${p.len}`); });
}
// 필터 엔진
const c = G.makeCase({ type: 'scan', seed: 7 }), P = c.packets;
const cnt = s => { const f = F.compile(s); assert(f.ok, s + ' → ' + f.error); return P.filter(f.match).length; };
ok(cnt('') === P.length, '빈 필터');
ok(cnt('icmp') === P.filter(p => p.transport === 'icmp').length, 'icmp');
ok(cnt('dns && !dns.qry.name contains "ads"') < cnt('dns'), 'contains');
ok(cnt('tcp.port == 443') + cnt('!(tcp.port == 443)') === P.length, '== 와 !');
ok(cnt('ip.addr == 10.7.0.0/16') === P.length - cnt('!(ip.addr == 10.7.0.0/16)'), 'CIDR');
ok(cnt('frame.number >= 10 && frame.number <= 19') === 10, '범위');
ok(cnt('tls.handshake.extensions_server_name == "ads.neonmart.example"') > 0, 'SNI');
ok(cnt('http.user_agent contains "CA-7" || http.user_agent contains "EY-3"') > 0, '기기 모델명이 패킷에 나온다');
ok(cnt('tcp.flags.syn') === cnt('tcp.flags.syn == 1'), '필드만 쓰면 참');
ok(cnt('(tcp.flags.rst == 1)') > 0 && cnt('not icmp and not tcp and not udp') === 0, '키워드 and/or/not');
['tcp.xyz == 1', 'ip.addr ==', 'tcp.port == "a"', '(tcp', 'tcp.port == 1 )', 'dns.qry.name == abc', 'ip.addr > 1.2.3.4', 'tcp contains "a"', '@'].forEach(s => ok(!F.compile(s).ok, '오류여야 한다: ' + s));
ok(F.suggest('tcp.fl').length > 0 && F.suggest('ip.a')[0].name === 'ip.addr', '자동완성');
// pcap
const pc = B.toPcap(P.slice(0, 20), 1760000000); ok(pc[0] === 0xd4 && pc[1] === 0xc3 && pc.length > 24 + 20 * 16, 'pcap 헤더');
console.log('통과', n, '건');
