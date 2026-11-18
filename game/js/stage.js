// 무대: 월드 좌표(480x270)와 화면 배율. 그림 위치는 모두 여기 한 곳에서 정한다.
// 바탕은 실제 배경 1A(img/shop.png, 창 구멍 투명) + 창밖 풍경 1C + 창 바닥 선반 1D. 기준 화면 0A는 보기만 하고 재료로 쓰지 않는다.
// 물건 자리는 배치 C(art/layouts/shop-layout-C.html, 1376x768)를 월드로 줄인 값(x 0.349). 단, 카운터 물건은 바닥이
// 카운터 윗면(y 약 196)에 오도록 내렸다(배치 C 상자는 벽선에 걸려 떠 보였다, 11-18). 크기는 0A의 같은 물건 비율.
(function (root) {
  const W = {
    w: 480, h: 270,
    win: [136, 59, 345, 178],                    // 창 구멍 (x0, y0, x1, y1)
    ledge: [114, 161],                           // 선반 그림 왼쪽 위
    cust: { cx: 240, bottom: 182 },              // 손님 자리(그림 전에는 실루엣)
    terminal: [5, 3],
    screen: [16, 21, 83, 28],                    // 단말기 3차의 화면 유리
    sub: { x: 140, bottom: 176, w: 200 },
    // 클릭하는 물건 (x, y, w, h). art: 그림이 있으면 파일 이름, 없으면 자리 표시만 한다.
    obj: {
      crt:  { r: [4, 141, 68, 55],   name: 'CRT', job: '패킷 분석', key: 'A', art: 'crt.png', screen: [25, 149, 37, 27] },  // CRT 3차, 받침이 카운터 윗면(y 196)
      tool: { r: [408, 169, 35, 27], name: '공구함', job: '수리', key: 'F' },
      bell: { r: [297, 179, 20, 17], name: '호출 벨', job: '', key: 'Space', art: 'bell.png' },
      rec:  { r: [319, 182, 28, 14], name: '녹음기', job: '대화 다시 보기', key: 'R', art: 'recorder.png', led: [343, 191] },
      book: { r: [445, 165, 33, 31], name: '실무 가이드', job: '읽기', key: 'G' },
    },
    // 그림이 아직 없는 장식 물건(자리 표시만): 장비 둘, 자격패 진열장
    deco: [[76, 170, 34, 26, '분석 장비'], [375, 169, 30, 27, '분석 장비'], [376, 81, 58, 66, '자격패 진열장']],
    // 서랍장: 배경 1A의 가로 6칸 서랍(보이는 줄은 3줄). 위 줄 6칸이 보관함, 아래 줄은 잠김. 24칸 서랍장 그림은 따로 뽑는다.
    drawer: { x0: 122, dx: 39.8, w: 38, y0: 230, h: 15, rows: [230, 246, 261] },
  };

  // 화면 배율: 정수배만 쓴다(점이 고르게 보이도록). ?fit=1이면 꽉 채운다(점 크기가 조금 불균일해짐).
  const fit = new URLSearchParams(location.search).has('fit');
  function scale() {
    const r = Math.min(innerWidth / W.w, innerHeight / W.h);
    const k = fit ? r : Math.max(1, Math.floor(r));
    const el = document.getElementById('world');
    el.style.transform = 'scale(' + k + ')';
    el.style.left = Math.round((innerWidth - W.w * k) / 2) + 'px';
    el.style.top = Math.round((innerHeight - W.h * k) / 2) + 'px';
    // 글자: 시안 C처럼 글자 점이 배경 점보다 조금 곱게(약 0.7배). 화면에서 글꼴 원래 크기의 정수배 n이 되도록
    // 월드 안 글꼴 크기에 t = n / k를 곱한다(3배 확대면 n = 2, 글자 점 2px). 정수배라 글자가 흐려지지 않는다.
    const n = Math.max(1, Math.round(k * 0.7));
    document.documentElement.style.setProperty('--k', k);
    document.documentElement.style.setProperty('--t', n / k);
    document.documentElement.style.setProperty('--m', n);   // 작업 창(월드 밖) 글자 배수
  }
  addEventListener('resize', scale);
  root.Stage = { W, scale };
})(window);
