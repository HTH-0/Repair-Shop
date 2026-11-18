// 무대: 월드 좌표(480x270)와 화면 배율. 그림 위치는 모두 여기 한 곳에서 정한다.
// 바탕은 실제 배경 1A(img/shop.png, 창 구멍 투명) + 창밖 풍경 1C + 창 바닥 선반 1D. 기준 화면 0A는 보기만 하고 재료로 쓰지 않는다.
// 물건 자리는 배치 C(art/layouts/shop-layout-C.html, 1376x768)를 월드로 줄인 값(x 0.349).
(function (root) {
  const W = {
    w: 480, h: 270,
    win: [136, 59, 345, 178],                    // 창 구멍 (x0, y0, x1, y1)
    ledge: [114, 161],                           // 선반 그림 왼쪽 위
    cust: { cx: 240, bottom: 182 },              // 손님 자리(그림 전에는 실루엣)
    terminal: [5, 3],
    screen: [12, 20, 91, 30],
    sub: { x: 140, bottom: 176, w: 200 },
    // 클릭하는 물건 (x, y, w, h). art: 그림이 있으면 파일 이름, 없으면 자리 표시만 한다.
    obj: {
      crt:  { r: [6, 140, 52, 41],   name: 'CRT', job: '패킷 분석', key: 'A' },
      tool: { r: [408, 154, 35, 27], name: '공구함', job: '수리', key: 'F' },
      bell: { r: [297, 179, 20, 17], name: '호출 벨', job: '', key: 'Space' },
      rec:  { r: [319, 179, 28, 17], name: '녹음기', job: '대화 다시 보기', key: 'R' },
      book: { r: [445, 150, 33, 31], name: '실무 가이드', job: '읽기', key: 'G' },
    },
    // 그림이 아직 없는 장식 물건(자리 표시만): 장비 둘, 자격패 진열장
    deco: [[63, 154, 38, 27, '분석 장비'], [375, 154, 30, 27, '분석 장비'], [376, 81, 58, 66, '자격패 진열장']],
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
    document.documentElement.style.setProperty('--k', k);
    // 작업 창 글자 배율: 원래 크기의 정수배(1배 또는 2배)
    document.documentElement.style.setProperty('--m', k >= 3 ? 2 : 1);
  }
  addEventListener('resize', scale);
  root.Stage = { W, scale };
})(window);
