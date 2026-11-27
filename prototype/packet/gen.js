/* 회선 청진기: 사건 생성기(직접 작성). 합성 트래픽을 흐름 조각(핸드셰이크, DNS, NTP, TLS, HTTP, 스캔)으로 조립한다.
   모든 값은 시드로 재현되고, 외부 캡처 파일은 쓰지 않는다. 주소는 문서용 예약 대역(RFC 5737)과 사설 대역만 쓴다.
   세계관: 10.7.x.x = 중계소 내부, 198.51.100.x = 기업망, 192.0.2.x = 구역 공용망, 203.0.113.x = 뒷골목망(가상). */
(function (root) {
  'use strict';
  const B = (typeof module !== 'undefined' && module.exports) ? require('./build.js') : root.PacketBuild;
  const rng = seed => B.prng(seed);
  const HOURS = 72;
  const ZONES = [['중계소 내부', ip => ip.startsWith('10.7.')], ['기업망', ip => ip.startsWith('198.51.100.')], ['구역 공용망', ip => ip.startsWith('192.0.2.')], ['뒷골목망', ip => ip.startsWith('203.0.113.')]];
  const zoneOf = ip => { const z = ZONES.find(z => z[1](ip)); return z ? z[0] : ''; };
  const HOST = {
    gw: { ip: '10.7.0.1', name: 'relay-gw.city-net.example' }, dns: { ip: '10.7.0.2', name: 'dns.city-net.example' }, ntp: { ip: '10.7.0.3', name: 'time.city-net.example' },
    monitor: { ip: '10.7.0.9', name: 'line-check.city-net.example' }, telemetry: { ip: '198.51.100.20', name: 'telemetry.hanul-corp.example' },
    fw: { ip: '198.51.100.21', name: 'fw.hanul-corp.example' }, ads: { ip: '203.0.113.80', name: 'ads.neonmart.example' },
  };
  const PORTS = [21, 22, 23, 25, 53, 80, 110, 135, 139, 443, 445, 3306, 3389, 9000];
  const VERDICTS = [['normal', '이상 없음 (정상 트래픽)'], ['scan', '포트 스캔 (정찰만 당함)'], ['beacon', '비콘 (주기적 외부 접속)'], ['exfil', '정보 유출'], ['intrusion', '원격 침입']];
  const ACTIONS = [['none', '아무것도 하지 않는다 (정상 확인)'], ['firewall', '방화벽 규칙을 추가해 접근을 막는다'], ['block', '해당 IP를 차단한다'], ['replace', '통신 모듈을 새로 교체한다'], ['cut', '회선을 끊는다']];

  function fmtTime(t) {
    const d = Math.floor(t / 86400), s = t - d * 86400, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `D${d + 1} ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${sec.toFixed(3).padStart(6, '0')}`;
  }
  const DAYWORD = ['그저께', '어제', '오늘'];
  const period = h => h < 6 ? '새벽' : h < 11 ? '아침' : h < 17 ? '낮' : h < 21 ? '저녁' : '밤';

  /* ── 패킷 만들기 ── */
  function tcpInfo(p) {
    const f = p.flags, n = [];
    if (f.syn) n.push('SYN'); if (f.fin) n.push('FIN'); if (f.rst) n.push('RST'); if (f.psh) n.push('PSH'); if (f.ack) n.push('ACK');
    return `${p.sport} → ${p.dport} [${n.join(', ')}] Seq=${p.rseq}${f.ack ? ' Ack=' + p.rack : ''} Win=${p.win} Len=${p.plen}${f.syn ? ' MSS=1460' : ''}`;
  }
  function infoOf(p) {
    const m = p.meta || {};
    if (p.transport === 'icmp') return `Echo (ping) ${p.icmp.type === 8 ? 'request' : 'reply'}  id=0x${p.icmp.id.toString(16).padStart(4, '0')}, seq=${p.icmp.seq}/${p.icmp.seq * 256}, ttl=${p.ttl}`;
    if (p.app === 'dns') return `Standard query${m.resp ? ' response' : ''} 0x${m.id.toString(16).padStart(4, '0')} A ${m.qname}${m.resp ? ' A ' + m.ip : ''}`;
    if (p.app === 'ntp') return `NTP Version 4, ${m.resp ? 'server' : 'client'}`;
    if (p.app === 'tls') return m.kind === 'client_hello' ? `Client Hello (SNI=${m.sni})` : m.kind === 'server_hello' ? 'Server Hello' : 'Application Data';
    if (p.app === 'http') return m.resp ? `HTTP/1.1 ${m.code} OK` : `${m.method} ${m.uri} HTTP/1.1`;
    return tcpInfo(p);
  }
  let ipidState = {}, ipidR = Math.random;                                  // 사건마다 시드로 초기화(재현 가능)
  function mk(sink, o) {
    const p = Object.assign({ app: '', meta: null, ttl: 64, win: 0, flags: {}, seq: 0, ackn: 0, rseq: 0, rack: 0, plen: 0 }, o);
    ipidState[p.src] = ((ipidState[p.src] == null ? Math.floor(ipidR() * 60000) : ipidState[p.src]) + 1) & 0xffff; p.ipid = ipidState[p.src];
    p.plen = p.transport === 'tcp' ? B.payloadOf(p).length : (p.transport === 'udp' ? B.payloadOf(p).length : 0);
    p.len = B.frameLen(p); p.info = infoOf(p); sink.push(p); return p;
  }

  class Flow {
    constructor(sink, R, t, a, b) {
      this.s = sink; this.R = R; this.t = t; this.a = a; this.b = b;
      const r32 = () => Math.floor(R() * 0xffffffff) >>> 0; this.init = { a: r32(), b: r32() }; this.snd = { a: this.init.a, b: this.init.b };
      this.win = { a: 64240, b: 65535 };
    }
    pkt(side, flags, app, meta) {
      const me = side === 'a' ? this.a : this.b, pe = side === 'a' ? this.b : this.a, o = side === 'a' ? 'b' : 'a';
      const probe = { transport: 'tcp', app: app || '', meta: meta || null }, plen = flags.syn ? 0 : B.payloadOf(probe).length;
      const seq = this.snd[side], ackn = flags.ack ? this.snd[o] : 0;
      const p = mk(this.s, { t: this.t, src: me.ip, dst: pe.ip, transport: 'tcp', app: app || '', meta: meta || null, sport: me.port, dport: pe.port, flags, seq, ackn, win: this.win[side], ttl: me.ttl });
      p.rseq = (seq - this.init[side]) >>> 0; p.rack = flags.ack ? ((ackn - this.init[o]) >>> 0) : 0; p.info = infoOf(p);
      this.snd[side] = (seq + (flags.syn || flags.fin ? 1 : 0) + plen) >>> 0; return p;
    }
    gap(x) { this.t += x; return this; }
    handshake(rtt) { this.pkt('a', { syn: 1 }); this.t += rtt; this.pkt('b', { syn: 1, ack: 1 }); this.t += 0.0004; this.pkt('a', { ack: 1 }); this.t += 0.002; return this; }
    data(side, app, meta, gap) { this.pkt(side, { psh: 1, ack: 1 }, app, meta); this.t += gap || 0.004; this.pkt(side === 'a' ? 'b' : 'a', { ack: 1 }); this.t += 0.003; return this; }
    fin() { this.pkt('a', { fin: 1, ack: 1 }); this.t += 0.003; this.pkt('b', { ack: 1 }); this.t += 0.001; this.pkt('b', { fin: 1, ack: 1 }); this.t += 0.003; this.pkt('a', { ack: 1 }); return this; }
  }

  /* ── 흐름 조각 ── */
  const eph = R => 49152 + Math.floor(R() * 16000);
  function ping(sink, R, t, dev, seq) { const id = 0x0011, rtt = 0.003 + R() * 0.004; mk(sink, { t, src: dev.ip, dst: HOST.gw.ip, transport: 'icmp', icmp: { type: 8, id, seq }, ttl: 64 }); mk(sink, { t: t + rtt, src: HOST.gw.ip, dst: dev.ip, transport: 'icmp', icmp: { type: 0, id, seq }, ttl: 64 }); }
  function dns(sink, R, t, dev, name, ip) { const id = Math.floor(R() * 65535), sp = eph(R); mk(sink, { t, src: dev.ip, dst: HOST.dns.ip, transport: 'udp', app: 'dns', sport: sp, dport: 53, meta: { id, qname: name, resp: false }, ttl: 64 }); mk(sink, { t: t + 0.011 + R() * 0.006, src: HOST.dns.ip, dst: dev.ip, transport: 'udp', app: 'dns', sport: 53, dport: sp, meta: { id, qname: name, resp: true, ip }, ttl: 64 }); }
  function ntp(sink, R, t, dev) { const sp = 123; mk(sink, { t, src: dev.ip, dst: HOST.ntp.ip, transport: 'udp', app: 'ntp', sport: sp, dport: 123, meta: { seed: Math.floor(R() * 1e6), resp: false }, ttl: 64 }); mk(sink, { t: t + 0.012, src: HOST.ntp.ip, dst: dev.ip, transport: 'udp', app: 'ntp', sport: 123, dport: sp, meta: { seed: Math.floor(R() * 1e6), resp: true }, ttl: 64 }); }
  function tls(sink, R, t, dev, srv, sni) {
    const f = new Flow(sink, R, t, { ip: dev.ip, port: eph(R), ttl: 64 }, { ip: srv.ip, port: 443, ttl: 55 });
    f.handshake(0.018 + R() * 0.01).data('a', 'tls', { kind: 'client_hello', sni, seed: Math.floor(R() * 1e6) }, 0.02).data('b', 'tls', { kind: 'server_hello', seed: Math.floor(R() * 1e6) }, 0.01)
      .data('a', 'tls', { kind: 'appdata', len: 60 + Math.floor(R() * 120), seed: Math.floor(R() * 1e6) }, 0.03).data('b', 'tls', { kind: 'appdata', len: 80 + Math.floor(R() * 300), seed: Math.floor(R() * 1e6) }, 0.03).fin();
  }
  function http(sink, R, t, a, b, req, resp) {                           // a가 b에 요청: 평문 HTTP
    const f = new Flow(sink, R, t, { ip: a.ip, port: a.port || eph(R), ttl: a.ttl || 64 }, { ip: b.ip, port: b.port, ttl: b.ttl || 55 });
    const host = req.host, text = `${req.method} ${req.uri} HTTP/1.1\r\nHost: ${host}\r\nUser-Agent: ${req.ua}\r\nAccept: */*\r\nConnection: close\r\n\r\n`;
    f.handshake(0.012 + R() * 0.01).data('a', 'http', { method: req.method, uri: req.uri, ua: req.ua, text }, 0.02)
      .data('b', 'http', { resp: true, code: 200, text: `HTTP/1.1 200 OK\r\nServer: relay-edge\r\nContent-Type: text/plain\r\nContent-Length: ${resp.length}\r\nConnection: close\r\n\r\n${resp}` }, 0.01).fin();
  }
  function scan(sink, R, t, att, tgt, ports, openSet, gapf) {
    const sport = 40000 + Math.floor(R() * 20000); let tt = t; const out = [];
    ports.forEach(port => {
      const seq = Math.floor(R() * 0xffffffff) >>> 0, open = openSet.includes(port);
      const s = mk(sink, { t: tt, src: att.ip, dst: tgt.ip, transport: 'tcp', sport, dport: port, flags: { syn: 1 }, seq, ackn: 0, win: 1024, ttl: att.ttl, rseq: 0, rack: 0 });
      const rs = open ? Math.floor(R() * 0xffffffff) >>> 0 : 0;
      const r = mk(sink, { t: tt + 0.0006 + R() * 0.0004, src: tgt.ip, dst: att.ip, transport: 'tcp', sport: port, dport: sport, flags: open ? { syn: 1, ack: 1 } : { rst: 1, ack: 1 }, seq: rs, ackn: (seq + 1) >>> 0, win: open ? 64240 : 0, ttl: tgt.ttl, rseq: open ? 0 : 1, rack: 1 });
      s.info = infoOf(s); r.info = infoOf(r); out.push(s, r);
      if (open) { const x = mk(sink, { t: tt + 0.0012, src: att.ip, dst: tgt.ip, transport: 'tcp', sport, dport: port, flags: { rst: 1 }, seq: (seq + 1) >>> 0, ackn: 0, win: 0, ttl: att.ttl, rseq: 1, rack: 0 }); x.info = infoOf(x); out.push(x); }
      tt += gapf();
    });
    return out;
  }

  /* ── 사건 ── */
  function makeCase(o) {
    o = o || {}; const seed = (o.seed != null ? o.seed : Math.floor(Math.random() * 1e9)) >>> 0, R = rng(seed), type = o.type || 'scan';
    ipidState = {}; ipidR = R;
    const grade = o.grade || (R() < 0.5 ? 'alley' : 'corp'), model = (m => o.model || m)(R() < 0.5 ? 'CA-7' : 'EY-3'),   /* o.model: 기기를 정해서 만들 때(재방문 손님의 의수). R()는 그대로 불러 시드 재현을 지킨다 */ fw = '2.3.' + (1 + Math.floor(R() * 4));
    const dev = { ip: `10.7.${1 + Math.floor(R() * 8)}.${10 + Math.floor(R() * 200)}`, model, fw, host: `${model.toLowerCase().replace('-', '')}-${Math.floor(R() * 9000 + 1000)}`, zone: '중계소 내부' };
    const sink = [], ua = `${model}/${fw} (line-client)`;
    // 배경 트래픽: 시간마다 ping, DNS+NTP, 기업 서버 TLS 접속. 8시간마다 펌웨어 확인(평문 HTTP), 4시간마다 중계소 점검(내부 호스트가 8080에 접속), 5시간마다 광고 서버 TLS
    for (let h = 0; h < HOURS; h++) {
      const base = h * 3600;
      ping(sink, R, base + 20 + R() * 40, dev, (h % 250) + 1);
      const td = base + 600 + R() * 300; dns(sink, R, td, dev, HOST.ntp.name, HOST.ntp.ip); ntp(sink, R, td + 0.03 + R() * 0.02, dev);
      tls(sink, R, base + 1800 + R() * 900, dev, HOST.telemetry, HOST.telemetry.name);
      if (h % 8 === 3) { const tf = base + 2400 + R() * 600; dns(sink, R, tf, dev, HOST.fw.name, HOST.fw.ip); http(sink, R, tf + 0.05, { ip: dev.ip, ttl: 64 }, { ip: HOST.fw.ip, port: 80, ttl: 55 }, { method: 'GET', uri: `/firmware/check?model=${model}&v=${fw}`, host: HOST.fw.name, ua }, 'up-to-date'); }
      if (h % 4 === 1) { const tm = base + 3000 + R() * 400; http(sink, R, tm, { ip: HOST.monitor.ip, ttl: 64 }, { ip: dev.ip, port: 8080, ttl: 64 }, { method: 'GET', uri: '/health', host: dev.host, ua: 'line-check/1.0' }, 'ok'); }
      if (h % 5 === 2) { const ta = base + 1000 + R() * 500; dns(sink, R, ta, dev, HOST.ads.name, HOST.ads.ip); tls(sink, R, ta + 0.04, dev, HOST.ads, HOST.ads.name); }
    }
    let truth;
    if (type === 'scan') {
      const day = 1 + Math.floor(R() * 2), hh = [1, 2, 3, 22, 23, 12, 14, 19][Math.floor(R() * 8)], mm = Math.floor(R() * 60), start = day * 86400 + hh * 3600 + mm * 60 + Math.floor(R() * 40);
      const n = 6 + Math.floor(R() * 5), pool = PORTS.slice(), ports = []; while (ports.length < n) ports.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
      let open = []; if (grade === 'alley') { const op = [80, 9000][Math.floor(R() * 2)]; if (!ports.includes(op)) ports[Math.floor(R() * ports.length)] = op; open = [op]; }
      const att = { ip: `203.0.113.${10 + Math.floor(R() * 60)}`, ttl: 49 }, spread = !!o.spread, gapf = spread ? () => 25 + R() * 30 : () => 0.015 + R() * 0.2;
      const pk = scan(sink, R, start, att, { ip: dev.ip, ttl: 64 }, ports, open, gapf);
      const end = Math.max(...pk.map(p => p.t));
      truth = { type: 'scan', verdict: 'scan', actions: ['firewall', 'block'], attackerIp: att.ip, ports, openPorts: open, incStart: start, incEnd: end, evidence: pk, spread,
        technique: ['T1046', 'Network Service Discovery (네트워크 서비스 탐색)'],
        story: '뒷골목망의 낯선 주소가 이 기기의 포트를 하나씩 두드려 어느 문이 열려 있는지 알아냈다. 아직 침입한 것은 아니고 정찰이다.',
        hint: 'tcp.flags.syn == 1 && tcp.flags.ack == 0 && ip.src != 10.7.0.0/16', hintWhy: '연결을 시작만 하는 패킷(SYN, ACK 아님) 중에서 중계소 밖 주소가 보낸 것만 남긴다. 한 주소가 짧은 시간에 여러 포트로 시도하면 스캔이다.' };
    } else {
      truth = { type: 'normal', verdict: 'normal', actions: ['none'], attackerIp: null, incStart: null, incEnd: null, evidence: [], technique: null,
        story: '이상은 없었다. 중계소 점검 호스트(10.7.0.9)가 4시간마다 이 기기의 8080 포트로 접속해 상태를 확인한 것이 경고로 보였을 뿐이다. 연결을 끝까지 맺고 한 포트만 확인하며 정해진 주기로 온다.',
        hint: 'ip.src == 10.7.0.9', hintWhy: '의심스러운 접속을 보냈다면 출발지가 누구인지, 연결이 정상적으로 맺어졌는지, 주기가 있는지를 본다.' };
    }
    sink.sort((a, b) => a.t - b.t); sink.forEach((p, i) => { p.no = i + 1; });
    if (truth.evidence) truth.nos = truth.evidence.map(p => p.no);
    const hourly = new Array(HOURS).fill(0); sink.forEach(p => { hourly[Math.min(HOURS - 1, Math.floor(p.t / 3600))]++; });
    return { seed, type, grade, device: dev, packets: sink, hours: HOURS, hourly, truth, statement: statement(R, type, truth, grade, model) };
  }

  /* ── 손님 진술(Claude 초안, 본인 검토 전) ── */
  function timeWords(sense, t) {
    const d = Math.floor(t / 86400), h = Math.floor((t % 86400) / 3600), m = Math.floor((t % 3600) / 60);
    if (sense === 'exact') return `${DAYWORD[d]} ${period(h)} ${h % 12 || 12}시 ${m}분쯤`;
    if (sense === 'rough') return `${DAYWORD[d]} ${period(h)}쯤`;
    const other = d > 0 ? d - 1 : d + 1; return `${DAYWORD[Math.min(d, other)]}나 ${DAYWORD[Math.max(d, other)]}, ${period(h)}쯤`;
  }
  function statement(R, type, T, grade, model) {
    const part = model === 'EY-3' ? '눈앞 화면이' : '팔이';   // 의안(EY-3)은 팔이 아니라 눈앞 화면
    const sense = R() < 0.34 ? 'exact' : R() < 0.5 ? 'rough' : 'vague';
    if (type === 'scan') return {
      sense, say: `${part} 가끔 멈칫해요. 정보창에 접속 시도 경고도 뜨고요. 해킹당한 건 아닌지 무서워요.`,
      ask: { when: `${timeWords(sense, T.incStart)}이었어요.${sense === 'vague' ? ' 정확히는 기억이 안 나요.' : ''}`, part: grade === 'alley' ? '두어 달 전에 싼 통신 모듈로 바꿨어요. 값이 좋더라고요.' : '새로 단 부품은 없어요. 회사 지급 규격품 그대로예요.', what: '그때는 자고 있었어요. 그래서 더 이상하더라고요.' } };
    return {
      sense: 'rough', say: '정보창에 접속 시도 경고가 가끔 떠요. 해킹당한 건가요? 일에 지장이 커서요.',
      ask: { when: '며칠 전부터 가끔요. 딱 언제라고는 말을 못 하겠어요.', part: '새로 단 부품은 없어요.', what: '경고는 일하는 중에도, 쉬는 중에도 떠요.' } };
  }
  function gradeReport(c, r) {
    const T = c.truth, res = { verdict: r.verdict === T.verdict, action: T.actions.includes(r.action) };
    res.ip = T.type === 'normal' ? !r.ip : r.ip === T.attackerIp;
    res.time = T.type === 'normal' ? true : (r.t != null && Math.abs(r.t - T.incStart) <= 600);
    res.all = res.verdict && res.action && res.ip; res.full = res.all && res.time; return res;
  }
  const API = { makeCase, gradeReport, fmtTime, zoneOf, HOST, HOURS, VERDICTS, ACTIONS, DAYWORD, ZONES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.PacketGen = API;
})(typeof window !== 'undefined' ? window : globalThis);
