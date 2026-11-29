/* 소리(11-27): 소리 파일 없이 Web Audio로 직접 합성한다(저작권 걱정 없음, 전부 직접 작성).
   가게(v3-scene), 수리(repair-v3), 분석(packet-lab)이 같이 쓴다. 끄기 설정은 localStorage 'sfx-mute'(세 화면 공용).
   쓰는 법: SFX.play('bell'), SFX.amb(true|false), SFX.toggle(), SFX.muted() */
(function (root) {
  'use strict';
  let ctx = null, master = null, ambNodes = null, ambWanted = false;
  const lastAt = {};
  const vol = () => { try { const v = localStorage.getItem('sfx-vol'); return v == null ? 8 : +v; } catch (e) { return 8; } };   // 소리 크기 0~10(11-29, 시작 화면 설정). 8 = 예전 크기
  function setVol(v) { v = Math.max(0, Math.min(10, Math.round(v))); try { localStorage.setItem('sfx-vol', String(v)); } catch (e) {} if (master) master.gain.value = 0.11 * v; return v; }
  const muted = () => { try { return localStorage.getItem('sfx-mute') === '1'; } catch (e) { return false; } };
  function ac() {
    if (!ctx) { const A = root.AudioContext || root.webkitAudioContext; if (!A) return null; ctx = new A(); master = ctx.createGain(); master.gain.value = 0.11 * vol(); master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // 브라우저는 사용자가 한 번 누르기 전까지 소리를 막는다: 첫 입력에서 깨운다
  const wake = () => { ac(); if (ambWanted) amb(true); };
  root.addEventListener('pointerdown', wake, { capture: true }); root.addEventListener('keydown', wake, { capture: true });

  function tone(f, dur, o = {}) {                 // 하나의 음: 주파수 f(→ o.to로 미끄러짐), 길이, 파형, 크기, 시작 지연
    const c = ctx, t = c.currentTime + (o.at || 0), os = c.createOscillator(), g = c.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const v = o.vol == null ? 0.1 : o.vol; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.att || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    os.connect(g); g.connect(master); os.start(t); os.stop(t + dur + 0.02);
  }
  let nbuf = null;
  function noise(dur, o = {}) {                   // 잡음 한 토막: 필터로 색을 낸다(나사, 프린터, 셔터, 도장)
    const c = ctx; if (!nbuf) { nbuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = c.currentTime + (o.at || 0), s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = nbuf; fl.type = o.filter || 'bandpass'; fl.frequency.setValueAtTime(o.f || 2000, t); if (o.to) fl.frequency.exponentialRampToValueAtTime(o.to, t + dur); fl.Q.value = o.q || 1;
    const v = o.vol == null ? 0.1 : o.vol; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  const S = {
    click:   () => { tone(1900, 0.03, { type: 'square', vol: 0.025 }); noise(0.02, { f: 4000, vol: 0.04 }); },
    bell:    () => { tone(1320, 1.1, { vol: 0.09 }); tone(1980, 0.7, { vol: 0.035 }); tone(1760, 1.0, { vol: 0.07, at: 0.16 }); },          // 문 종
    type:    () => { noise(0.014, { f: 2600 + Math.random() * 900, q: 3, vol: 0.035 }); },                                                // 대화 타자음
    plug:    () => { noise(0.05, { filter: 'lowpass', f: 900, vol: 0.35 }); tone(880, 0.09, { vol: 0.05, at: 0.07 }); tone(1320, 0.12, { vol: 0.05, at: 0.15 }); },   // 잭 꽂기
    coin:    () => { noise(0.12, { filter: 'lowpass', f: 700, vol: 0.18 }); tone(2093, 0.25, { vol: 0.07, at: 0.06 }); tone(2637, 0.5, { vol: 0.07, at: 0.14 }); },   // 금전 등록기
    shutter: (up) => { for (let i = 0; i < 26; i++) noise(0.03, { at: i * 0.034, f: up ? 500 + i * 30 : 1300 - i * 30, q: 2, vol: 0.06 * (up ? 1 - i / 40 : 0.4 + i / 40) }); noise(0.25, { at: 0.9, filter: 'lowpass', f: 300, vol: up ? 0.05 : 0.22 }); },
    print:   () => { for (let i = 0; i < 7; i++) noise(0.018, { at: i * 0.03, f: 3200, q: 4, vol: 0.05 }); },                            // 영수증 한 줄
    stamp:   () => { tone(110, 0.22, { to: 45, vol: 0.45, att: 0.002 }); noise(0.08, { filter: 'lowpass', f: 700, vol: 0.4 }); },         // 도장 쾅
    power:   () => { tone(180, 0.35, { to: 720, vol: 0.05, type: 'triangle' }); tone(1320, 0.15, { vol: 0.04, at: 0.34 }); },           // 노트북 켜짐
    filter:  () => { tone(620, 0.08, { to: 930, vol: 0.035, type: 'triangle' }); },
    mark:    () => { tone(1250, 0.04, { type: 'square', vol: 0.025 }); },
    error:   () => { tone(210, 0.1, { type: 'square', vol: 0.035 }); tone(180, 0.14, { type: 'square', vol: 0.035, at: 0.12 }); },
    screw:   () => { noise(0.05, { f: 1500, q: 2, vol: 0.12 }); tone(420, 0.04, { vol: 0.03 }); },
    beep:    () => { tone(1568, 0.09, { type: 'square', vol: 0.03 }); },                                                                // 측정기
    whoosh:  () => { noise(0.35, { f: 400, to: 2400, q: 0.7, vol: 0.05 }); },                                                           // 화면 전환
  };
  function play(name, arg) {
    if (muted() || !S[name]) return; if (!ac() || ctx.state !== 'running') return;
    const now = performance.now(), gap = name === 'type' ? 40 : 25; if (now - (lastAt[name] || 0) < gap) return; lastAt[name] = now;   // 같은 소리가 겹쳐 쌓이지 않게
    try { S[name](arg); } catch (e) {}
  }
  function amb(on) {                               // 밤 배경음: 낮은 웅웅거림 + 아주 작은 바람 소리(형광등과 장비)
    ambWanted = on;
    if (!on || muted()) { if (ambNodes) { const n = ambNodes; ambNodes = null; n.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => n.stop.forEach(s => { try { s.stop(); } catch (e) {} }), 2000); } return; }
    if (ambNodes || !ac() || ctx.state !== 'running') return;
    const g = ctx.createGain(); g.gain.value = 0.0001; g.connect(master); g.gain.setTargetAtTime(0.05, ctx.currentTime, 1.2);
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(); o1.frequency.value = 55; o2.frequency.value = 110.6; o2.type = 'triangle';
    const g2 = ctx.createGain(); g2.gain.value = 0.25; o1.connect(g); o2.connect(g2); g2.connect(g);
    const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ns = ctx.createBufferSource(); ns.buffer = b; ns.loop = true; const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 380; const ng = ctx.createGain(); ng.gain.value = 0.35;
    ns.connect(nf); nf.connect(ng); ng.connect(g); [o1, o2, ns].forEach(s => s.start());
    ambNodes = { g, stop: [o1, o2, ns] };
  }
  function toggle() { const m = !muted(); try { localStorage.setItem('sfx-mute', m ? '1' : '0'); } catch (e) {} if (m) { const w = ambWanted; amb(false); ambWanted = w; } else { ac(); if (ambWanted) amb(true); } return m; }
  root.SFX = { play, amb, toggle, muted, vol, setVol };
})(window);
