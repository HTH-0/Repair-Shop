/* 회선 청진기: 표시 필터(직접 작성한 작은 언어). 필드 이름과 연산자는 공개 규격과 분석 실무에서 쓰는 형태를 따르되
   외부 도구의 소스나 필드 목록 파일은 가져오지 않았고, 이 게임에서 쓰는 필드만 직접 정리했다.
   문법: 필드 연산자 값, && || !, 괄호, ==  !=  >  <  >=  <=  contains. 필드만 쓰면 "있다/참이다".
   != 는 "어느 값도 같지 않다"(출발·목적지처럼 값이 둘인 필드는 둘 다 달라야 참). */
(function (root) {
  'use strict';
  const ipToNum = s => { const m = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(s); if (!m) return null; const o = m.slice(1).map(Number); if (o.some(x => x > 255)) return null; return ((o[0] * 16777216) + (o[1] * 65536) + (o[2] * 256) + o[3]) >>> 0; };
  function ipMatcher(v) {                       // "10.7.0.1" 또는 "10.7.0.0/16"
    const [a, m] = v.split('/'), base = ipToNum(a); if (base == null) return null;
    const bits = m == null ? 32 : +m; if (!(bits >= 0 && bits <= 32)) return null;
    const mask = bits === 0 ? 0 : ((0xffffffff << (32 - bits)) >>> 0);
    return ip => { const n = ipToNum(ip); return n != null && ((n & mask) >>> 0) === ((base & mask) >>> 0); };
  }
  const tcp = p => p.transport === 'tcp', udp = p => p.transport === 'udp', M = p => p.meta || {};
  const U = (get, desc) => ({ type: 'uint', get, desc }), S = (get, desc) => ({ type: 'string', get, desc }), I = (get, desc) => ({ type: 'ip', get, desc }), Bo = (get, desc) => ({ type: 'bool', get, desc }), Fl = (get, desc) => ({ type: 'float', get, desc });
  const FIELDS = {
    'frame.number': U(p => [p.no], '패킷 번호'),
    'frame.len': U(p => [p.len], '프레임 길이(바이트)'),
    'frame.time_relative': Fl(p => [p.t], '캡처 시작 후 경과 시간(초)'),
    'ip': Bo(p => [true], 'IPv4 패킷'),
    'ip.addr': I(p => [p.src, p.dst], '출발지 또는 목적지 IP (CIDR 가능: 10.7.0.0/16)'),
    'ip.src': I(p => [p.src], '출발지 IP'),
    'ip.dst': I(p => [p.dst], '목적지 IP'),
    'ip.ttl': U(p => [p.ttl], 'TTL(남은 홉 수)'),
    'tcp': Bo(p => tcp(p) ? [true] : [], 'TCP 패킷'),
    'tcp.port': U(p => tcp(p) ? [p.sport, p.dport] : [], 'TCP 출발지 또는 목적지 포트'),
    'tcp.srcport': U(p => tcp(p) ? [p.sport] : [], 'TCP 출발지 포트'),
    'tcp.dstport': U(p => tcp(p) ? [p.dport] : [], 'TCP 목적지 포트'),
    'tcp.flags.syn': U(p => tcp(p) ? [p.flags.syn ? 1 : 0] : [], 'SYN 플래그(연결 시작)'),
    'tcp.flags.ack': U(p => tcp(p) ? [p.flags.ack ? 1 : 0] : [], 'ACK 플래그(수신 확인)'),
    'tcp.flags.rst': U(p => tcp(p) ? [p.flags.rst ? 1 : 0] : [], 'RST 플래그(연결 거부·중단)'),
    'tcp.flags.fin': U(p => tcp(p) ? [p.flags.fin ? 1 : 0] : [], 'FIN 플래그(연결 종료)'),
    'tcp.flags.psh': U(p => tcp(p) ? [p.flags.psh ? 1 : 0] : [], 'PSH 플래그'),
    'tcp.len': U(p => tcp(p) ? [p.plen] : [], 'TCP 데이터 길이'),
    'tcp.window_size': U(p => tcp(p) ? [p.win] : [], 'TCP 윈도 크기'),
    'udp': Bo(p => udp(p) ? [true] : [], 'UDP 패킷'),
    'udp.port': U(p => udp(p) ? [p.sport, p.dport] : [], 'UDP 출발지 또는 목적지 포트'),
    'udp.srcport': U(p => udp(p) ? [p.sport] : [], 'UDP 출발지 포트'),
    'udp.dstport': U(p => udp(p) ? [p.dport] : [], 'UDP 목적지 포트'),
    'icmp': Bo(p => p.transport === 'icmp' ? [true] : [], 'ICMP 패킷(ping 등)'),
    'icmp.type': U(p => p.transport === 'icmp' ? [p.icmp.type] : [], 'ICMP 종류(8=요청, 0=응답)'),
    'dns': Bo(p => p.app === 'dns' ? [true] : [], 'DNS 패킷'),
    'dns.qry.name': S(p => p.app === 'dns' ? [M(p).qname] : [], 'DNS로 물어본 이름'),
    'ntp': Bo(p => p.app === 'ntp' ? [true] : [], 'NTP(시각 동기) 패킷'),
    'tls': Bo(p => p.app === 'tls' ? [true] : [], 'TLS(암호화 통신) 패킷'),
    'tls.handshake.extensions_server_name': S(p => p.app === 'tls' && M(p).kind === 'client_hello' ? [M(p).sni] : [], 'TLS가 접속하려는 서버 이름(SNI)'),
    'http': Bo(p => p.app === 'http' ? [true] : [], 'HTTP(평문 웹) 패킷'),
    'http.request.method': S(p => p.app === 'http' && !M(p).resp ? [M(p).method] : [], 'HTTP 요청 방식'),
    'http.request.uri': S(p => p.app === 'http' && !M(p).resp ? [M(p).uri] : [], 'HTTP 요청 경로'),
    'http.user_agent': S(p => p.app === 'http' && !M(p).resp ? [M(p).ua] : [], 'HTTP 요청이 밝힌 기기 이름'),
    'http.response.code': U(p => p.app === 'http' && M(p).resp ? [M(p).code] : [], 'HTTP 응답 코드'),
    'http.file_data': S(p => p.app === 'http' && M(p).resp ? [(M(p).text || '').split('\r\n\r\n').slice(1).join('')] : [], 'HTTP 응답 본문(평문)'),
  };
  const FIELD_LIST = Object.keys(FIELDS).map(name => ({ name, type: FIELDS[name].type, desc: FIELDS[name].desc }));
  const OPS = ['==', '!=', '>=', '<=', '>', '<', 'contains'];

  function tokenize(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const two = s.substr(i, 2);
      if (['&&', '||', '==', '!=', '>=', '<='].includes(two)) { t.push({ k: 'op', v: two, pos: i }); i += 2; continue; }
      if (c === '=') throw { msg: "비교는 '=='를 씁니다 ('=' 하나는 안 됩니다)", pos: i };
      if ('()!<>'.includes(c)) { t.push({ k: c === '(' || c === ')' ? c : 'op', v: c, pos: i }); i++; continue; }
      if (c === '"') { const e = s.indexOf('"', i + 1); if (e < 0) throw { msg: '따옴표가 닫히지 않았습니다', pos: i }; t.push({ k: 'str', v: s.slice(i + 1, e), pos: i }); i = e + 1; continue; }
      if (/\d/.test(c)) {
        const ip = /^\d+\.\d+\.\d+\.\d+(\/\d+)?/.exec(s.slice(i)); if (ip) { t.push({ k: 'ip', v: ip[0], pos: i }); i += ip[0].length; continue; }
        const nm = /^(0x[0-9a-fA-F]+|\d+(\.\d+)?)/.exec(s.slice(i)); t.push({ k: 'num', v: nm[0].startsWith('0x') ? parseInt(nm[0], 16) : parseFloat(nm[0]), pos: i }); i += nm[0].length; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        const w = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(s.slice(i))[0], lw = w.toLowerCase();
        const map = { and: '&&', or: '||', not: '!', eq: '==', ne: '!=', contains: 'contains' };
        if (map[lw]) t.push({ k: 'op', v: map[lw], pos: i }); else if (lw === 'true' || lw === 'false') t.push({ k: 'num', v: lw === 'true' ? 1 : 0, pos: i }); else t.push({ k: 'word', v: w, pos: i });
        i += w.length; continue;
      }
      throw { msg: `이해할 수 없는 문자입니다: ${c}`, pos: i };
    }
    return t;
  }

  function parse(tokens) {
    let i = 0; const peek = () => tokens[i], eat = () => tokens[i++];
    const err = (msg, pos) => { throw { msg, pos: pos != null ? pos : (tokens[i] ? tokens[i].pos : 1e9) }; };
    function or() { let l = and(); while (peek() && peek().k === 'op' && peek().v === '||') { eat(); const r = and(); const a = l; l = p => a(p) || r(p); } return l; }
    function and() { let l = not(); while (peek() && peek().k === 'op' && peek().v === '&&') { eat(); const r = not(); const a = l; l = p => a(p) && r(p); } return l; }
    function not() { if (peek() && peek().k === 'op' && peek().v === '!') { eat(); const f = not(); return p => !f(p); } return cmp(); }
    function cmp() {
      const t = peek(); if (!t) err('조건이 비어 있습니다');
      if (t.k === '(') { eat(); const f = or(); if (!peek() || peek().k !== ')') err("')'가 빠졌습니다"); eat(); return f; }
      if (t.k !== 'word') err(`필드 이름이 와야 합니다: ${t.v}`, t.pos);
      eat(); const def = FIELDS[t.v]; if (!def) err(`알 수 없는 필드입니다: ${t.v}`, t.pos);
      const o = peek();
      if (!o || o.k !== 'op' || !OPS.includes(o.v)) {          // 필드만: 있다 / 참이다
        return p => { const v = def.get(p); return v.length > 0 && (def.type === 'bool' ? true : v.some(x => x === 1 || x === true)); };
      }
      eat(); const val = peek(); if (!val || !['num', 'ip', 'str'].includes(val.k)) err(`'${o.v}' 뒤에 값이 필요합니다`, o.pos); eat();
      if (o.v === 'contains') { if (def.type !== 'string') err(`'contains'는 문자열 필드에만 쓸 수 있습니다: ${t.v}`, o.pos); if (val.k !== 'str') err("contains 뒤에는 따옴표로 감싼 문자열이 와야 합니다", val.pos); const needle = val.v; return p => def.get(p).some(x => String(x).includes(needle)); }
      if (def.type === 'ip') {
        if (!['==', '!='].includes(o.v)) err(`IP 필드에는 ==, !=만 쓸 수 있습니다`, o.pos); if (val.k !== 'ip') err(`IP 주소가 와야 합니다 (예: 10.7.0.1 또는 10.7.0.0/16)`, val.pos);
        const m = ipMatcher(val.v); if (!m) err(`올바르지 않은 IP입니다: ${val.v}`, val.pos);
        return o.v === '==' ? p => def.get(p).some(m) : p => !def.get(p).some(m);
      }
      if (def.type === 'string') { if (!['==', '!='].includes(o.v)) err('문자열 필드에는 ==, !=, contains만 쓸 수 있습니다', o.pos); if (val.k !== 'str') err('문자열은 따옴표로 감싸야 합니다 (예: "time.city-net.example")', val.pos); const sv = val.v; return o.v === '==' ? p => def.get(p).some(x => x === sv) : p => !def.get(p).some(x => x === sv); }
      if (val.k !== 'num') err(`숫자 값이 와야 합니다: ${t.v}`, val.pos);
      const n = val.v, cmpf = { '==': x => x === n, '!=': x => x !== n, '>': x => x > n, '<': x => x < n, '>=': x => x >= n, '<=': x => x <= n }[o.v];
      return o.v === '!=' ? p => !def.get(p).some(x => x === n) : p => def.get(p).some(cmpf);
    }
    const f = or(); if (i < tokens.length) err(`조건 뒤에 남은 부분이 있습니다: ${tokens[i].v}`, tokens[i].pos); return f;
  }

  function compile(src) {
    src = (src || '').trim(); if (!src) return { ok: true, empty: true, match: () => true };
    try { return { ok: true, match: parse(tokenize(src)) }; } catch (e) { if (e && e.msg) return { ok: false, error: e.msg, pos: e.pos }; throw e; }
  }
  // 입력 중인 마지막 단어로 필드 이름 자동완성 후보를 낸다
  function suggest(src, limit) {
    const m = /[A-Za-z_][A-Za-z0-9_.]*$/.exec(src); if (!m) return []; const w = m[0].toLowerCase();
    return FIELD_LIST.filter(f => f.name.toLowerCase().startsWith(w) && f.name.toLowerCase() !== w).slice(0, limit || 8).map(f => ({ ...f, replace: m[0] }));
  }
  const API = { compile, suggest, FIELD_LIST, ipMatcher };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.PacketFilter = API;
})(typeof window !== 'undefined' ? window : globalThis);
