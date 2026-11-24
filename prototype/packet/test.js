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
    const r = G.gradeReport(c, { verdict: 'scan', ip: T.attackerIp, t: T.incStart + 5, action: 'firewall' }); ok(r.full, '정답 채점');
    ok(!G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).all, '오답 채점');
  } else {
    ok(c.packets.some(p => p.src === '10.7.0.9'), '점검 호스트가 있다');
    ok(G.gradeReport(c, { verdict: 'normal', ip: '', t: null, action: 'none' }).full, '정상 정답');
  }
  const sample = [c.packets[0], c.packets[100], c.packets[c.packets.length >> 1], c.packets[c.packets.length - 1]];
  sample.forEach(p => { const d = B.dissect(p, G.zoneOf); ok(d.bytes.length === p.len, `프레임 길이 ${d.bytes.length} vs ${p.len} (${p.info})`); ok(d.tree.length >= 3, '트리'); ok(d.bytes[12] === 8 && d.bytes[13] === 0, '이더타입'); });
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
