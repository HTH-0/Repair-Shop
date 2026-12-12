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
    audit: { ip: '198.51.100.30', name: 'audit.hanul-corp.example' },   // 마지막 사건: 한울 회선관리국 점검 장비(통지서 라 항목)
  };
  const PORTS = [21, 22, 23, 25, 53, 80, 110, 135, 139, 443, 445, 3306, 3389, 9000];
  // 12-12: 판정은 사건이 있는 셋만 보인다. 비콘·원격 침입은 사건을 만들 때 다시 넣는다(확장): ['beacon', '비콘 (주기적 외부 접속)'], ['intrusion', '원격 침입']
  const VERDICTS = [['normal', '이상 없음 (정상 트래픽)'], ['scan', '포트 스캔 (정찰만 당함)'], ['exfil', '정보 유출']];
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
  /* ── 큰 업로드(사건 B, 11-28): 기기가 TLS로 데이터를 잔뜩 올린다. 세그먼트마다 받는 쪽이 ACK ── */
  function upload(sink, R, t, dev, srv, sni, nseg) {
    const f = new Flow(sink, R, t, { ip: dev.ip, port: eph(R), ttl: 64 }, { ip: srv.ip, port: 443, ttl: srv.ttl || 55 }), from = sink.length;
    f.handshake(0.018 + R() * 0.01).data('a', 'tls', { kind: 'client_hello', sni, seed: Math.floor(R() * 1e6) }, 0.02).data('b', 'tls', { kind: 'server_hello', seed: Math.floor(R() * 1e6) }, 0.01);
    for (let k = 0; k < nseg; k++) f.data('a', 'tls', { kind: 'appdata', len: 1180 + Math.floor(R() * 180), seed: Math.floor(R() * 1e6) }, 0.006 + R() * 0.004);
    f.data('b', 'tls', { kind: 'appdata', len: 40 + Math.floor(R() * 30), seed: Math.floor(R() * 1e6) }, 0.02).fin();
    return sink.slice(from);
  }
  const hm = sec => `${String(Math.floor(sec / 3600)).padStart(2, '0')}:${String(Math.floor((sec % 3600) / 60)).padStart(2, '0')}`;

  /* ── 사건 정의(11-28, 설계서 archive/docs/packet-cases.md): 사건마다 pre(배경을 바꿀 값, 선택) → build(진실) → statement(손님 진술).
     기존 scan·normal은 난수를 부르는 순서를 그대로 두어 같은 시드가 같은 사건을 만든다. ── */
  const CASES = {
    scan: {
      build({ sink, R, dev, grade, o }) {
        const day = 1 + Math.floor(R() * 2), hh = [1, 2, 3, 22, 23, 12, 14, 19][Math.floor(R() * 8)], mm = Math.floor(R() * 60), start = day * 86400 + hh * 3600 + mm * 60 + Math.floor(R() * 40);
        const n = 6 + Math.floor(R() * 5), pool = PORTS.slice(), ports = []; while (ports.length < n) ports.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
        let open = []; if (grade === 'alley') { const op = [80, 9000][Math.floor(R() * 2)]; if (!ports.includes(op)) ports[Math.floor(R() * ports.length)] = op; open = [op]; }
        const att = { ip: `203.0.113.${10 + Math.floor(R() * 60)}`, ttl: 49 }, spread = !!o.spread, gapf = spread ? () => 25 + R() * 30 : () => 0.015 + R() * 0.2;
        const pk = scan(sink, R, start, att, { ip: dev.ip, ttl: 64 }, ports, open, gapf);
        let end = Math.max(...pk.map(p => p.t));
        // 사건 A(11-28, 설계서 archive/docs/packet-cases.md): 열린 포트가 있으면 스캔 뒤 그 포트로 한 번 끝까지 연결을 맺고 바로 끊는다(확인 접속). 정답 조치는 통신 모듈 교체, 방화벽·차단은 부분 정답
        if (open.length) { const f = new Flow(sink, R, end + 30 + R() * 120, { ip: att.ip, port: eph(R), ttl: att.ttl }, { ip: dev.ip, port: open[0], ttl: 64 }), from = sink.length;
          f.handshake(0.04 + R() * 0.02).gap(0.3 + R() * 0.5).pkt('a', { rst: 1, ack: 1 }); pk.push(...sink.slice(from)); end = f.t; }
        const why = 'tcp.flags.syn == 1 && tcp.flags.ack == 0 && ip.src != 10.7.0.0/16';
        return { type: 'scan', variant: open.length ? 'open' : 'closed', verdict: 'scan', actions: open.length ? ['replace'] : ['firewall', 'block'], partial: open.length ? ['firewall', 'block'] : [],
          attackerIp: att.ip, ports, openPorts: open, incStart: start, incEnd: end, evidence: pk, spread,
          technique: ['T1046', 'Network Service Discovery (네트워크 서비스 탐색)'],
          story: open.length ? `뒷골목망의 낯선 주소가 이 기기의 포트를 하나씩 두드렸고, ${open[0]}번 포트가 응답했다(SYN-ACK). 싼 통신 모듈이 원격 관리 문을 열어 둔 채였다. 그 주소는 몇 분 뒤 ${open[0]}번으로 다시 와서 연결을 끝까지 맺어 보고 바로 끊었다(열린 문 확인). 방화벽으로 그 주소를 막아도 문은 그대로 열려 있으니, 문을 연 모듈을 바꿔야 한다.`
            : '뒷골목망의 낯선 주소가 이 기기의 포트를 하나씩 두드려 어느 문이 열려 있는지 알아냈다. 열린 문은 없었다. 아직 침입한 것은 아니고 정찰이다.',
          hint: why, hintWhy: '연결을 시작만 하는 패킷(SYN, ACK 아님) 중에서 중계소 밖 주소가 보낸 것만 남긴다. 한 주소가 짧은 시간에 여러 포트로 시도하면 스캔이다.'
            + (open.length ? ' 그다음 그 주소를 출발지·목적지로 걸러(ip.addr == 주소) 기기가 SYN-ACK으로 응답한 포트가 있는지 본다. 응답했다면 열린 문이 있다는 뜻이고 조치가 달라진다.' : '') };
      },
      statement(R, T, grade, part) {
        const sense = R() < 0.34 ? 'exact' : R() < 0.5 ? 'rough' : 'vague';
        return { sense, say: `정보창에 접속 시도 경고가 자꾸 떠요. ${part} 멀쩡한데, 해킹당한 건 아닌지 무서워요.`,   // 11-28 본인 "권한 대로": 멈칫은 사건 C의 단서로 아끼고 스캔은 경고만
          ask: { when: `${timeWords(sense, T.incStart)}이었어요.${sense === 'vague' ? ' 정확히는 기억이 안 나요.' : ''}`, part: grade === 'alley' ? '두어 달 전에 싼 통신 모듈로 바꿨어요. 값이 좋더라고요.' : '새로 단 부품은 없어요. 회사 지급 규격품 그대로예요.', what: asleep(T.incStart) ? '그때는 자고 있었어요. 그래서 더 이상하더라고요.' : '그때는 일하던 중이었어요. 하던 일은 아무 이상 없었는데 경고만 떴어요.' } };   // 11-28 검토: 낮 스캔(약 41%)에도 "자고 있었어요"라고 하던 것
      },
    },
    normal: {
      build() {
        return { type: 'normal', verdict: 'normal', actions: ['none'], attackerIp: null, incStart: null, incEnd: null, evidence: [], technique: null,
          story: '이상은 없었다. 중계소 점검 호스트(10.7.0.9)가 4시간마다 이 기기의 8080 포트로 접속해 상태를 확인한 것이 경고로 보였을 뿐이다. 연결을 끝까지 맺고 한 포트만 확인하며 정해진 주기로 온다.',
          hint: 'ip.src == 10.7.0.9', hintWhy: '의심스러운 접속을 보냈다면 출발지가 누구인지, 연결이 정상적으로 맺어졌는지, 주기가 있는지를 본다.' };
      },
      statement() {
        return { sense: 'rough', say: '정보창에 접속 시도 경고가 가끔 떠요. 해킹당한 건가요? 일에 지장이 커서요.',
          ask: { when: '며칠 전부터 가끔요. 딱 언제라고는 말을 못 하겠어요.', part: '새로 단 부품은 없어요.', what: '경고는 일하는 중에도, 쉬는 중에도 떠요.' } };
      },
    },
    // 사건 B. 밤마다 나가는 짐(반증): 리스 의수가 매일 새벽 정해진 시간대에 작업 기록을 기업 서버로 올린다. 펌웨어 확인 응답에 그 시간대가 적혀 있다.
    // 변주 B′(약 25%): 정해진 업로드와 별개로 낮에 한 번, 뒷골목망 저장소로 큰 업로드가 나간다 → 진짜 유출
    upload: {
      pre({ R }) {
        const ws = (2 + Math.floor(R() * 2)) * 3600 + (R() < 0.5 ? 0 : 1800), leak = R() < 0.25;
        return { ws, leak, fwResp: `up-to-date\nupload-window=${hm(ws)}-${hm(ws + 1800)}\nupload-target=${HOST.telemetry.name}` };
      },
      build({ sink, R, dev, pre }) {
        const ups = [];
        for (let d = 0; d < 3; d++) { const t = d * 86400 + pre.ws + 60 + R() * 1200; dns(sink, R, t, dev, HOST.telemetry.name, HOST.telemetry.ip); ups.push(upload(sink, R, t + 0.03, dev, HOST.telemetry, HOST.telemetry.name, 18 + Math.floor(R() * 14))); }
        const base = { type: 'upload', variant: pre.leak ? 'leak' : 'lease', window: [pre.ws, pre.ws + 1800], uploads: ups.map(u => u[0].t) };
        if (!pre.leak) return { ...base, verdict: 'normal', actions: ['none'], attackerIp: null, incStart: null, incEnd: null, evidence: [], technique: null,
          story: `이상은 없었다. 이 리스 의수의 펌웨어는 매일 ${hm(pre.ws)}~${hm(pre.ws + 1800)}에 하루치 작업 기록을 기업 텔레메트리 서버로 올린다. 펌웨어 확인 응답(평문 HTTP)에 그 시간대와 대상이 적혀 있고, 업로드는 매일 그 시간대에만, 늘 같은 기업 서버로 갔다. 유출이라면 낯선 목적지, 불규칙한 시각이어야 한다.`,
          hint: 'http.file_data contains "upload-window" || tcp.len > 1000', hintWhy: '큰 업로드(데이터가 큰 TCP 세그먼트)가 언제, 어디로 가는지 보고, 펌웨어 확인 응답 본문에서 기기가 스스로 밝힌 업로드 시간대와 맞춰 본다.' };
        const lip = `203.0.113.${100 + Math.floor(R() * 50)}`, lname = 'store.quietbox.example', lt = 86400 + (13 + Math.floor(R() * 4)) * 3600 + Math.floor(R() * 3000);
        dns(sink, R, lt, dev, lname, lip); const lk = upload(sink, R, lt + 0.03, dev, { ip: lip, ttl: 47 }, lname, 40 + Math.floor(R() * 20));
        return { ...base, verdict: 'exfil', actions: ['block', 'cut'], attackerIp: lip, incStart: lk[0].t, incEnd: lk[lk.length - 1].t, evidence: lk,
          technique: ['T1567', 'Exfiltration Over Web Service (웹 서비스로 유출)'],
          story: `새벽 ${hm(pre.ws)}~${hm(pre.ws + 1800)}의 업로드는 리스 계약대로 기업 서버로 가는 작업 기록이라 정상이었다. 그런데 어제 낮에 한 번, 펌웨어가 밝힌 시간대 밖에서 뒷골목망의 낯선 저장소(${lname})로 더 큰 업로드가 나갔다. 이것이 유출이다.`,
          hint: 'tcp.len > 1000 && ip.dst != 198.51.100.0/24', hintWhy: '큰 업로드 중에서 기업망(정해진 대상)이 아닌 곳으로 간 것만 남긴다. 정해진 업로드를 반증으로 걸러 내고 남은 하나가 진짜다.' };
      },
      statement(R, T, grade, part) {
        return { sense: 'rough', say: `밤마다 제 ${part === '팔이' ? '팔' : '눈'}에서 데이터가 줄줄 샌대요. 아는 넷러너가 그러더라고요. 회사 몰래 빼 가는 놈이 있는 거 아니에요?`,
          ask: { when: '밤마다요. 자고 있을 때라 정확히는 몰라요.', part: '없어요. 회사 리스 그대로예요.', what: '낮에 창고 일 하고, 밤엔 자요.' } };
      },
    },
    // 마지막 사건(35일 밤, 11-29, archive/docs/campaign.md 1절): 손님 기기가 아니라 중계소 자기 단말의 기록. 운영권을 노리는 누군가가 들여다봤나.
    // 세 변주 모두 관리국 점검(통지서 라 항목, 문서 번호 0735가 요청에 실림)이 배경에 있다. 점검만 있으면 정상(audit),
    // 그 위에 뒷골목망 스캔(probe), 또는 단말이 손님 장부를 구역 공용망의 낯선 중계소로 올림(leak). 어느 것이 나올지는 가게가 기운 쪽(scene이 o.variant로 정함)
    final: {
      pre({ R, o }) { const v = ['audit', 'probe', 'leak'].includes(o.variant) ? o.variant : ['audit', 'probe', 'leak'][Math.floor(R() * 3)]; return { v }; },
      build({ sink, R, dev, pre, model }) {
        const ad = [];
        for (const d of [1, 2]) { const t = d * 86400 + (10 + Math.floor(R() * 5)) * 3600 + Math.floor(R() * 3000), from = sink.length;
          http(sink, R, t, { ip: HOST.audit.ip, ttl: 55 }, { ip: dev.ip, port: 8080, ttl: 64 }, { method: 'GET', uri: '/audit/status?notice=0735', host: dev.host, ua: 'hanul-audit/1.0 (notice 0735)' }, 'relay=zone7 status=open');
          ad.push(sink.slice(from)[0].t); }
        const base = { type: 'final', variant: pre.v, audits: ad };
        if (pre.v === 'audit') return { ...base, verdict: 'normal', actions: ['none'], attackerIp: null, incStart: null, incEnd: null, evidence: [], technique: null,
          story: '이상은 없었다. 기업망 주소(198.51.100.30)가 어제와 오늘 낮에 단말의 8080 포트로 접속했지만, 연결을 끝까지 맺고 상태 한 줄만 읽어 갔다. 요청에 통지서 문서 번호(0735)가 실려 있고, 통지서 라 항목에 "심사 전 점검 장비가 원격으로 확인할 수 있다"고 적혀 있었다. 막았다면 심사 기록에 점검 거부로 남았을 것이다.',
          hint: 'ip.src == 198.51.100.30 || http.user_agent contains "audit"', hintWhy: '기업망에서 온 접속이라고 다 침입은 아니다. 연결이 정상적으로 맺어졌는지, 무엇을 요청했는지(HTTP 본문), 미리 알려진 일인지(통지서)를 맞춰 본다.' };
        if (pre.v === 'probe') {
          const t0 = 86400 + [1, 2, 3, 23][Math.floor(R() * 4)] * 3600 + Math.floor(R() * 3000), att = { ip: `203.0.113.${150 + Math.floor(R() * 60)}`, ttl: 49 };
          const pool = PORTS.slice(), ports = []; while (ports.length < 8) ports.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
          const pk = scan(sink, R, t0, att, { ip: dev.ip, ttl: 64 }, ports, [], () => 0.02 + R() * 0.2);
          return { ...base, verdict: 'scan', actions: ['firewall', 'block'], partial: [], attackerIp: att.ip, ports, openPorts: [], incStart: t0, incEnd: Math.max(...pk.map(p => p.t)), evidence: pk,
            technique: ['T1046', 'Network Service Discovery (네트워크 서비스 탐색)'],
            story: `어젯밤 뒷골목망 주소(${att.ip})가 단말의 포트 여덟 개를 차례로 두드렸다. 열린 문은 없었다. 심사 전에 이 가게가 무엇을 열어 두고 있는지 알아보려 한 정찰이다. 낮의 관리국 점검(198.51.100.30)은 통지서에 적힌 정상 점검이었다.`,
            hint: 'tcp.flags.syn == 1 && tcp.flags.ack == 0 && ip.src != 10.7.0.0/16', hintWhy: '연결을 시작만 하는 패킷 중에서 밖에서 온 것을 남긴다. 관리국 점검은 연결을 끝까지 맺고 한 포트만 보지만, 스캔은 여러 포트를 짧게 두드리고 끊긴다.' };
        }
        const lip = `192.0.2.${150 + Math.floor(R() * 50)}`, lname = 'ledger.zone7-relay.example', lt = 86400 + (14 + Math.floor(R() * 4)) * 3600 + Math.floor(R() * 3000);
        dns(sink, R, lt, dev, lname, lip); const lk = upload(sink, R, lt + 0.03, dev, { ip: lip, ttl: 58 }, lname, 30 + Math.floor(R() * 15));
        return { ...base, verdict: 'exfil', actions: ['block', 'cut'], attackerIp: lip, incStart: lk[0].t, incEnd: lk[lk.length - 1].t, evidence: lk,
          technique: ['T1567', 'Exfiltration Over Web Service (웹 서비스로 유출)'],
          story: `어제 낮, 단말이 구역 공용망의 낯선 서버(${lname}, ${lip})로 큰 데이터를 올렸다. 이 가게 단말은 원래 큰 데이터를 내보낼 일이 없다. 손님 장부가 빠져나간 것이다. 운영권을 노리는 다른 중계소가 단골 명단을 원했을 것이다. 관리국 점검(198.51.100.30)은 정상이었다.`,
          hint: 'tcp.len > 1000', hintWhy: '중계소 단말은 평소 큰 데이터를 올리지 않는다. 큰 TCP 세그먼트가 언제, 어디로 갔는지 본다.' };
      },
      statement() {
        return { sense: 'vague', say: '심사 전날 밤이다. 단말 정보창에 지난 사흘 동안 낯선 접속 기록이 쌓여 있다. 운영권을 노리는 누군가가 이 가게를 들여다봤을지도 모른다.',
          ask: { when: '지난 사흘 사이. 낮엔 손님을 받느라 언제인지는 모른다.', part: '단말에 새로 단 것은 없다. 통지서에 "심사 전에 관리국 점검 장비가 원격으로 확인할 수 있다"고 적혀 있었다.', what: '낮엔 가게를 보고, 밤엔 맡은 기기를 분석했다.' } };
      },
    },
  };
  const TYPES = Object.keys(CASES);

  function makeCase(o) {
    o = o || {}; const seed = (o.seed != null ? o.seed : Math.floor(Math.random() * 1e9)) >>> 0, R = rng(seed), type = CASES[o.type] ? o.type : 'scan';
    ipidState = {}; ipidR = R;
    const grade = o.grade || (R() < 0.5 ? 'alley' : 'corp'), model = (m => o.model || m)(R() < 0.5 ? 'CA-7' : 'EY-3'),   /* o.model: 기기를 정해서 만들 때(재방문 손님의 의수). R()는 그대로 불러 시드 재현을 지킨다 */ fw = '2.3.' + (1 + Math.floor(R() * 4));
    const dev = { ip: `10.7.${1 + Math.floor(R() * 8)}.${10 + Math.floor(R() * 200)}`, model, fw, host: `${model.toLowerCase().replace('-', '')}-${Math.floor(R() * 9000 + 1000)}`, zone: '중계소 내부' };
    const sink = [], ua = `${model}/${fw} (line-client)`, CD = CASES[type], pre = CD.pre ? CD.pre({ R, dev, grade, o }) : {};
    // 배경 트래픽: 시간마다 ping, DNS+NTP, 기업 서버 TLS 접속. 8시간마다 펌웨어 확인(평문 HTTP), 4시간마다 중계소 점검(내부 호스트가 8080에 접속), 5시간마다 광고 서버 TLS
    for (let h = 0; h < HOURS; h++) {
      const base = h * 3600;
      ping(sink, R, base + 20 + R() * 40, dev, (h % 250) + 1);
      const td = base + 600 + R() * 300; dns(sink, R, td, dev, HOST.ntp.name, HOST.ntp.ip); ntp(sink, R, td + 0.03 + R() * 0.02, dev);
      tls(sink, R, base + 1800 + R() * 900, dev, HOST.telemetry, HOST.telemetry.name);
      if (h % 8 === 3) { const tf = base + 2400 + R() * 600; dns(sink, R, tf, dev, HOST.fw.name, HOST.fw.ip); http(sink, R, tf + 0.05, { ip: dev.ip, ttl: 64 }, { ip: HOST.fw.ip, port: 80, ttl: 55 }, { method: 'GET', uri: `/firmware/check?model=${model}&v=${fw}`, host: HOST.fw.name, ua }, pre.fwResp || 'up-to-date'); }
      if (h % 4 === 1) { const tm = base + 3000 + R() * 400; http(sink, R, tm, { ip: HOST.monitor.ip, ttl: 64 }, { ip: dev.ip, port: 8080, ttl: 64 }, { method: 'GET', uri: '/health', host: dev.host, ua: 'line-check/1.0' }, 'ok'); }
      if (h % 5 === 2) { const ta = base + 1000 + R() * 500; dns(sink, R, ta, dev, HOST.ads.name, HOST.ads.ip); tls(sink, R, ta + 0.04, dev, HOST.ads, HOST.ads.name); }
    }
    const truth = CD.build({ sink, R, dev, grade, model, o, pre });
    sink.sort((a, b) => a.t - b.t); sink.forEach((p, i) => { p.no = i + 1; });
    if (truth.evidence) truth.nos = truth.evidence.map(p => p.no);
    const hourly = new Array(HOURS).fill(0); sink.forEach(p => { hourly[Math.min(HOURS - 1, Math.floor(p.t / 3600))]++; });
    return { seed, type, grade, device: dev, packets: sink, hours: HOURS, hourly, truth, statement: statement(R, type, truth, grade, model) };
  }

  /* ── 손님 진술(Claude 초안, 본인 검토 전) ── */
  function asleep(t) { const h = Math.floor((t % 86400) / 3600); return h >= 22 || h < 6; }
  function timeWords(sense, t) {
    const d = Math.floor(t / 86400), h = Math.floor((t % 86400) / 3600), m = Math.floor((t % 3600) / 60);
    if (sense === 'exact') return `${DAYWORD[d]} ${period(h)} ${h % 12 || 12}시 ${m}분쯤`;
    if (sense === 'rough') return `${DAYWORD[d]} ${period(h)}쯤`;
    const other = d > 0 ? d - 1 : d + 1; return `${DAYWORD[Math.min(d, other)]}나 ${DAYWORD[Math.max(d, other)]}, ${period(h)}쯤`;
  }
  function statement(R, type, T, grade, model) {
    const part = model === 'EY-3' ? '눈앞 화면이' : '팔이';   // 의안(EY-3)은 팔이 아니라 눈앞 화면
    return CASES[type].statement(R, T, grade, part);
  }

  function gradeReport(c, r) {
    const T = c.truth, res = { verdict: r.verdict === T.verdict, action: T.actions.includes(r.action), actionPartial: (T.partial || []).includes(r.action) };
    res.ip = T.attackerIp == null ? true : r.ip === T.attackerIp;   // 12-12: 공격자가 없는 사건(정상)은 IP 칸을 보지 않는다(적어 두면 오답이 되던 것)
    res.time = T.incStart == null ? true : (r.t != null && Math.abs(r.t - T.incStart) <= 600);
    res.all = res.verdict && res.action && res.ip; res.full = res.all && res.time; return res;
  }
  const API = { makeCase, gradeReport, TYPES, fmtTime, zoneOf, HOST, HOURS, VERDICTS, ACTIONS, DAYWORD, ZONES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.PacketGen = API;
})(typeof window !== 'undefined' ? window : globalThis);
