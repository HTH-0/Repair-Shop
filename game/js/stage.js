// 무대: 월드 좌표(480x270)와 화면 배율. 그림 위치는 모두 여기 한 곳에서 정한다.
// 톤앤매너 v2(11-18, art-spec 0절): 바탕은 빈 가게 껍데기 5A-shell-02(img/shop.png, 창 구멍 투명) + 창밖(img/view.png, v2 창밖 전까지 옛 1C).
// 기준 화면 0B는 그대로 쓰지 않는다(바탕용으로 고쳐 만든 그림은 쓴다, 11-18 본인). 물건은 따로 뽑은 5B-* 그림(요청서 8-15)이고 크기는 art/tools/build_world.py의 SIZES.
// 카운터 윗면은 y 186~196이고 창 바닥과 한 면이다(창턱에서 물건을 주고받는다). 카운터 물건은 바닥을 y 195에 맞춘다.
(function (root) {
  const W = {
    w: 480, h: 270,
    win: [139, 60, 341, 186],                    // 창 구멍 (x0, y0, x1, y1). 아래 끝 = 카운터 윗면
    cust: { cx: 240, bottom: 186 },              // 손님 자리(그림 전에는 실루엣)
    terminal: [4, 4],                            // 벽 단말기 116x63
    screen: [18, 17, 82, 33],                    // 단말기 화면 유리(월드 좌표)
    slip: [64, 64],                              // 감열지가 나오는 자리(단말기 아래 받침 밑)
    sub: { x: 140, bottom: 176, w: 200 },
    // 클릭하는 물건 (x, y, w, h = 그림 크기). art: 그림 파일.
    obj: {
      crt:  { r: [4, 142, 68, 53],   name: 'CRT', job: '패킷 분석', key: 'A', art: 'crt.png', screen: [23, 147, 44, 34] },
      tool: { r: [392, 168, 42, 27], name: '공구함', job: '수리', key: 'F', art: 'toolbox.png' },
      bell: { r: [292, 177, 22, 18], name: '호출 벨', job: '', key: 'Space', art: 'bell.png' },
      rec:  { r: [318, 180, 38, 15], name: '녹음기', job: '대화 다시 보기', key: 'R', art: 'recorder.png', led: [350, 182] },
      book: { r: [436, 165, 43, 30], name: '실무 가이드', job: '읽기', key: 'G', art: 'book.png' },
    },
    // 누르지 않는 물건(장식): (x, y, art, 이름)
    deco: [[76, 162, 'dev-l.png', '분석 장비'], [360, 162, 'dev-r.png', '분석 장비'], [116, 138, 'lamp.png', '작업등'], [380, 52, 'case.png', '자격패 진열장']],
    // 빛(코드, 그림에 굽지 않음): 창 위 흰 조명 원뿔, 작업등의 호박색 빛 웅덩이. 마감하면 작업등을 끈다.
    light: { spot: { top: [226, 24, 256], bottom: [178, 186, 302] }, lamp: { bulb: [149, 157], pool: [138, 187, 112, 9] } },
    // 서랍장: 6열 x 4줄 = 24칸이 카운터 앞판(y 208~270)에 모두 보인다. 위 줄 6칸이 보관함, 아래 줄은 잠김.
    drawer: { x0: 122, dx: 39.8, w: 38, h: 10, rows: [213, 226, 239, 252] },
  };

  // 화면 배율(11-18 바꿈): 정수배가 딱 맞으면 정수배(점이 완전히 고름). 정수배로 하면 화면이 15% 넘게 남을 때는
  // 창에 꽉 채운다(정수가 아닌 배율이라 일부 점이 1px 굵을 수 있지만 3배 근처에서는 거의 안 보인다).
  // 예: 1440x800 창 → 정수배면 2배(960x540)라 크게 비어서 꽉 채우기 2.96배. 1920x1080 전체 화면 → 딱 4배.
  // ?int=1이면 항상 정수배, ?fit=1이면 항상 꽉 채우기. 전체 화면은 ` 키(ui.js).
  const q = new URLSearchParams(location.search), fit = q.has('fit'), intOnly = q.has('int');
  function scale() {
    const r = Math.min(innerWidth / W.w, innerHeight / W.h), ki = Math.max(1, Math.floor(r));
    const k = fit ? r : intOnly ? ki : (r / ki > 1.15 ? r : ki);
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
