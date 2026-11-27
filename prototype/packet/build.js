/* 회선 청진기: 패킷 한 줄을 실제 바이트와 계층 트리로 조립한다(직접 작성, 외부 도구 코드 없음).
   패킷 객체(gen.js가 만든다)에서 이더넷 + IPv4 + TCP/UDP/ICMP + 응용(DNS, NTP, TLS, HTTP)을 만들고,
   바이트 창과 상세 창이 쓰는 필드 범위(range)를 같이 돌려준다. 또 .pcap 파일(공개 형식)로 내보낸다. */
(function (root) {
  'use strict';
  const ipb = s => s.split('.').map(Number);
  const macOf = ip => { const o = ipb(ip); return [0x02, 0x42, o[0], o[1], o[2], o[3]]; };   // 가상의 MAC(로컬 관리 주소)
  const macStr = m => m.map(x => x.toString(16).padStart(2, '0')).join(':');
  const hex = (n, w) => n.toString(16).padStart(w || 2, '0');
  const be16 = n => [(n >> 8) & 255, n & 255];
  const be32 = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const ascii = s => Array.from(s).map(c => c.charCodeAt(0) & 255);
  function csum(b) { let s = 0; for (let i = 0; i < b.length; i += 2) s += (b[i] << 8) | (i + 1 < b.length ? b[i + 1] : 0); while (s >> 16) s = (s & 0xffff) + (s >> 16); return (~s) & 0xffff; }
  function prng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rbytes = (seed, n) => { const r = prng(seed), o = []; for (let i = 0; i < n; i++) o.push(Math.floor(r() * 256)); return o; };

  /* ── 응용 계층 내용 ── */
  function dnsName(q) { const o = []; q.split('.').forEach(l => { o.push(l.length, ...ascii(l)); }); o.push(0); return o; }
  function dnsMsg(m) {
    const q = dnsName(m.qname), hdr = [...be16(m.id), ...(m.resp ? [0x81, 0x80] : [0x01, 0x00]), 0, 1, 0, m.resp ? 1 : 0, 0, 0, 0, 0];
    const out = [...hdr, ...q, 0, 1, 0, 1];
    if (m.resp) out.push(0xc0, 0x0c, 0, 1, 0, 1, ...be32(300), 0, 4, ...ipb(m.ip));
    return out;
  }
  function ntpMsg(p) {
    const m = p.meta || {}, r = rbytes(m.seed || 1, 48); r[0] = m.resp ? 0x24 : 0x23; r[1] = m.resp ? 2 : 0; r[2] = 6; r[3] = 0xe9;
    for (let i = 4; i < 40; i++) if (!m.resp) r[i] = 0;
    return r;
  }
  function tlsRec(p) {
    const m = p.meta || {}, rnd = rbytes(m.seed || 1, 64);
    if (m.kind === 'client_hello') {
      const sni = ascii(m.sni);
      const extSni = [0, 0, ...be16(sni.length + 5), ...be16(sni.length + 3), 0, ...be16(sni.length), ...sni];
      const extSv = [0, 43, 0, 3, 2, 3, 4];
      const exts = [...extSni, ...extSv];
      const body = [3, 3, ...rnd.slice(0, 32), 0, ...be16(8), 0x13, 0x01, 0x13, 0x02, 0xc0, 0x2b, 0xc0, 0x2f, 1, 0, ...be16(exts.length), ...exts];
      const hs = [1, (body.length >> 16) & 255, (body.length >> 8) & 255, body.length & 255, ...body];
      return [0x16, 3, 1, ...be16(hs.length), ...hs];
    }
    if (m.kind === 'server_hello') {
      const body = [3, 3, ...rnd.slice(0, 32), 0, 0x13, 0x01, 0, 0, 0];
      const hs = [2, (body.length >> 16) & 255, (body.length >> 8) & 255, body.length & 255, ...body];
      return [0x16, 3, 3, ...be16(hs.length), ...hs];
    }
    return [0x17, 3, 3, ...be16(m.len), ...rbytes(m.seed || 1, m.len)];
  }
  function icmpData() { return ascii('abcdefghijklmnopqrstuvwabcdefghi'); }

  function payloadOf(p) {
    if (p.transport === 'icmp') return icmpData();
    if (p.app === 'dns') return dnsMsg(p.meta);
    if (p.app === 'ntp') return ntpMsg(p);
    if (p.app === 'http') return ascii(p.meta.text);
    if (p.app === 'tls') return tlsRec(p);
    return [];
  }

  /* ── 조립 + 트리 ── */
  function dissect(p, zoneOf) {
    const pl = payloadOf(p), tr = p.transport, syn = !!(p.flags && p.flags.syn);
    const eth = [...macOf(p.dst), ...macOf(p.src), 0x08, 0x00];
    let l4;
    if (tr === 'tcp') {
      const f = p.flags, fl = (f.fin ? 1 : 0) | (f.syn ? 2 : 0) | (f.rst ? 4 : 0) | (f.psh ? 8 : 0) | (f.ack ? 16 : 0), hl = syn ? 24 : 20;
      l4 = [...be16(p.sport), ...be16(p.dport), ...be32(p.seq), ...be32(p.ackn), (hl / 4) << 4, fl, ...be16(p.win), 0, 0, 0, 0, ...(syn ? [2, 4, 0x05, 0xb4] : [])];
    } else if (tr === 'udp') l4 = [...be16(p.sport), ...be16(p.dport), ...be16(8 + pl.length), 0, 0];
    else l4 = [p.icmp.type, 0, 0, 0, ...be16(p.icmp.id), ...be16(p.icmp.seq)];
    const proto = tr === 'tcp' ? 6 : tr === 'udp' ? 17 : 1, total = 20 + l4.length + pl.length;
    const ip = [0x45, 0, ...be16(total), ...be16(p.ipid), tr === 'tcp' ? 0x40 : 0, 0, p.ttl, proto, 0, 0, ...ipb(p.src), ...ipb(p.dst)];
    const ic = csum(ip); ip[10] = ic >> 8; ip[11] = ic & 255;
    if (tr !== 'icmp') {
      const seg = [...l4, ...pl], pseudo = [...ipb(p.src), ...ipb(p.dst), 0, proto, ...be16(seg.length)], c = csum([...pseudo, ...seg]) || (tr === 'udp' ? 0xffff : 0);
      const off = tr === 'tcp' ? 16 : 6; l4[off] = c >> 8; l4[off + 1] = c & 255;
    } else { const c = csum([...l4, ...pl]); l4[2] = c >> 8; l4[3] = c & 255; }
    const bytes = Uint8Array.from([...eth, ...ip, ...l4, ...pl]);
    return { bytes, tree: tree(p, bytes, pl, l4.length, zoneOf), payloadLen: pl.length };
  }

  function tree(p, bytes, pl, l4len, zoneOf) {
    const T = [], tr = p.transport, B4 = 34, PL = 34 + l4len, z = ip => { const n = zoneOf ? zoneOf(ip) : ''; return n ? ' [' + n + ']' : ''; };
    const node = (title, range, children) => ({ title, range, children: children || [] });
    const leaf = (title, off, len) => node(title, [off, len]);
    T.push(node(`Frame ${p.no}: ${bytes.length} bytes (${bytes.length * 8} bits)`, [0, bytes.length], [leaf(`Frame Number: ${p.no}`, 0, 0), leaf(`Frame Length: ${bytes.length} bytes`, 0, bytes.length), leaf(`Time since capture start: ${p.t.toFixed(6)} s`, 0, 0)]));
    T.push(node(`Ethernet II, Src: ${macStr(macOf(p.src))}, Dst: ${macStr(macOf(p.dst))}`, [0, 14], [leaf(`Destination: ${macStr(macOf(p.dst))}`, 0, 6), leaf(`Source: ${macStr(macOf(p.src))}`, 6, 6), leaf('Type: IPv4 (0x0800)', 12, 2)]));
    const proto = tr === 'tcp' ? 'TCP (6)' : tr === 'udp' ? 'UDP (17)' : 'ICMP (1)';
    T.push(node(`Internet Protocol Version 4, Src: ${p.src}${z(p.src)}, Dst: ${p.dst}${z(p.dst)}`, [14, 20], [
      leaf('Version: 4 / Header Length: 20 bytes', 14, 1), leaf('Differentiated Services: 0x00', 15, 1), leaf(`Total Length: ${bytes[16] * 256 + bytes[17]}`, 16, 2),
      leaf(`Identification: 0x${hex(p.ipid, 4)} (${p.ipid})`, 18, 2), leaf(tr === 'tcp' ? 'Flags: 0x2 (Don\'t Fragment)' : 'Flags: 0x0', 20, 1), leaf(`Time to Live: ${p.ttl}`, 22, 1),
      leaf(`Protocol: ${proto}`, 23, 1), leaf(`Header Checksum: 0x${hex(bytes[24] * 256 + bytes[25], 4)}`, 24, 2), leaf(`Source Address: ${p.src}${z(p.src)}`, 26, 4), leaf(`Destination Address: ${p.dst}${z(p.dst)}`, 30, 4)]));
    if (tr === 'tcp') {
      const f = p.flags, names = ['FIN', 'SYN', 'RST', 'PSH', 'ACK'].filter(n => f[n.toLowerCase()]), fb = bytes[47];
      const fl = ['FIN', 'SYN', 'RST', 'PSH', 'ACK'].map((n, i) => leaf(`${n}: ${(fb >> [0, 1, 2, 3, 4][i]) & 1 ? 'Set' : 'Not set'}`, 47, 1));
      const kids = [leaf(`Source Port: ${p.sport}`, B4, 2), leaf(`Destination Port: ${p.dport}`, B4 + 2, 2), leaf(`TCP Segment Len: ${pl.length}`, PL, pl.length),
        leaf(`Sequence Number (relative): ${p.rseq}`, B4 + 4, 4), leaf(`Acknowledgment Number (relative): ${f.ack ? p.rack : 0}`, B4 + 8, 4),
        leaf(`Header Length: ${l4len} bytes`, B4 + 12, 1), node(`Flags: 0x${hex(fb, 3)} (${names.join(', ')})`, [B4 + 13, 1], fl),
        leaf(`Window: ${p.win}`, B4 + 14, 2), leaf(`Checksum: 0x${hex(bytes[B4 + 16] * 256 + bytes[B4 + 17], 4)}`, B4 + 16, 2), leaf('Urgent Pointer: 0', B4 + 18, 2)];
      if (f.syn) kids.push(leaf('Options: Maximum segment size: 1460 bytes', B4 + 20, 4));
      T.push(node(`Transmission Control Protocol, Src Port: ${p.sport}, Dst Port: ${p.dport}, Seq: ${p.rseq}${f.ack ? ', Ack: ' + p.rack : ''}, Len: ${pl.length}`, [B4, l4len], kids));
    } else if (tr === 'udp') {
      T.push(node(`User Datagram Protocol, Src Port: ${p.sport}, Dst Port: ${p.dport}`, [B4, 8], [leaf(`Source Port: ${p.sport}`, B4, 2), leaf(`Destination Port: ${p.dport}`, B4 + 2, 2), leaf(`Length: ${8 + pl.length}`, B4 + 4, 2), leaf(`Checksum: 0x${hex(bytes[B4 + 6] * 256 + bytes[B4 + 7], 4)}`, B4 + 6, 2)]));
    } else {
      T.push(node(`Internet Control Message Protocol`, [B4, 8 + pl.length], [leaf(`Type: ${p.icmp.type} (${p.icmp.type === 8 ? 'Echo (ping) request' : 'Echo (ping) reply'})`, B4, 1), leaf('Code: 0', B4 + 1, 1), leaf(`Checksum: 0x${hex(bytes[B4 + 2] * 256 + bytes[B4 + 3], 4)}`, B4 + 2, 2),
        leaf(`Identifier: 0x${hex(p.icmp.id, 4)}`, B4 + 4, 2), leaf(`Sequence Number: ${p.icmp.seq}`, B4 + 6, 2), leaf(`Data (${pl.length} bytes)`, PL, pl.length)]));
    }
    if (pl.length && p.app) {
      const off = PL, m = p.meta || {};
      if (p.app === 'dns') {
        const kids = [leaf(`Transaction ID: 0x${hex(m.id, 4)}`, off, 2), leaf(`Flags: 0x${hex(pl[2] * 256 + pl[3], 4)} (${m.resp ? 'Standard query response' : 'Standard query'})`, off + 2, 2), leaf('Questions: 1', off + 4, 2), leaf(`Answer RRs: ${m.resp ? 1 : 0}`, off + 6, 2),
          leaf(`Queries: ${m.qname}: type A, class IN`, off + 12, dnsName(m.qname).length + 4)];
        if (m.resp) kids.push(leaf(`Answers: ${m.qname}: type A, class IN, addr ${m.ip}${z(m.ip)}`, off + 12 + dnsName(m.qname).length + 4, 16));
        T.push(node(`Domain Name System (${m.resp ? 'response' : 'query'})`, [off, pl.length], kids));
      } else if (p.app === 'ntp') {
        T.push(node(`Network Time Protocol (NTP Version 4, ${m.resp ? 'server' : 'client'})`, [off, pl.length], [leaf(`Flags: 0x${hex(pl[0])} (Version 4, Mode ${m.resp ? 4 : 3})`, off, 1), leaf(`Peer Clock Stratum: ${pl[1]}`, off + 1, 1), leaf('Transmit Timestamp', off + 40, 8)]));
      } else if (p.app === 'tls') {
        const kids = [leaf(`Content Type: ${m.kind === 'appdata' ? 'Application Data (23)' : 'Handshake (22)'}`, off, 1), leaf('Version: TLS 1.2 (0x0303)', off + 1, 2), leaf(`Length: ${pl.length - 5}`, off + 3, 2)];
        if (m.kind !== 'appdata') kids.push(leaf(`Handshake Type: ${m.kind === 'client_hello' ? 'Client Hello (1)' : 'Server Hello (2)'}`, off + 5, 1));
        if (m.kind === 'client_hello') { const i = pl.findIndex((_, k) => k + m.sni.length <= pl.length && ascii(m.sni).every((c, j) => pl[k + j] === c)); if (i >= 0) kids.push(leaf(`Extension: server_name (SNI): ${m.sni}`, off + i, m.sni.length)); }
        if (m.kind === 'appdata') kids.push(leaf(`Encrypted Application Data (${m.len} bytes)`, off + 5, m.len));
        T.push(node(`Transport Layer Security`, [off, pl.length], kids));
      } else if (p.app === 'http') {
        let o = off; const kids = m.text.split('\r\n').filter((_, i, a) => !(i === a.length - 1 && !a[i])).map(line => { const k = leaf(line || '\\r\\n', o, line.length + 2); o += line.length + 2; return k; });
        const bi = m.text.indexOf('\r\n\r\n'), body = bi >= 0 ? m.text.slice(bi + 4) : '';
        if (body) {                                                      // 11-28: 본문은 줄마다 따로(사건 B의 업로드 시간대를 읽을 수 있게)
          kids.pop(); let bo = off + bi + 4; const bl = body.split('\n'), lines = bl.map((line, i) => { const n = line.length + (i < bl.length - 1 ? 1 : 0), k = leaf(line, bo, n); bo += n; return k; });
          T.push(node(m.resp ? 'Hypertext Transfer Protocol (response)' : 'Hypertext Transfer Protocol (request)', [off, bi + 4], kids));
          T.push(node(`Line-based text data: text/plain (${lines.length} lines)`, [off + bi + 4, body.length], lines));
        } else T.push(node(m.resp ? 'Hypertext Transfer Protocol (response)' : 'Hypertext Transfer Protocol (request)', [off, pl.length], kids));
      }
    }
    return T;
  }

  const frameLen = p => 14 + 20 + (p.transport === 'tcp' ? (p.flags.syn ? 24 : 20) : p.transport === 'udp' ? 8 : 8) + payloadOf(p).length;

  /* ── .pcap(공개 형식): 헤더 24바이트 + 패킷마다 16바이트 + 내용. 시각은 baseEpoch + 경과 초 ── */
  function toPcap(packets, baseEpoch) {
    const out = [0xd4, 0xc3, 0xb2, 0xa1, 2, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xff, 0xff, 0, 0, 1, 0, 0, 0], le32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    packets.forEach(p => { const b = dissect(p).bytes, sec = Math.floor(baseEpoch + p.t), us = Math.round(((baseEpoch + p.t) - sec) * 1e6) % 1000000; out.push(...le32(sec), ...le32(us), ...le32(b.length), ...le32(b.length), ...b); });
    return Uint8Array.from(out);
  }

  const API = { dissect, payloadOf, frameLen, toPcap, macOf, macStr, ipb, prng, ascii };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.PacketBuild = API;
})(typeof window !== 'undefined' ? window : globalThis);
