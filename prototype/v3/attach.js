/* 커스터마이징(11-27, 본인 "기본값대로 진행"): 덮개를 닫은 채 바깥에 부착물을 단다.
   - 재미: 손님의 요청(목적 + 예산)을 예산 안에서 "설계"하는 일. 정답은 여러 개.
   - 부착물의 무게·전력이 안쪽 요구치와 열을 올린다 → 모자라면 덮개를 열고 안쪽 부품을 바꾼다(수리와 같은 흐름).
   - 골목 + 회선을 쓰는 부착물은 며칠 뒤 그 손님이 통신 손님(패킷 사건)으로 돌아온다(core 1-2-2, 11-14).
   값·부담·대사는 모두 임시(Claude 초안, 본인 검토 전). 그림이 없어 지금은 코드로 그린 임시 도형으로 보인다.
   좌표는 의수 그림(1672x941) 기준. */
window.ATTACH = (() => {
  // 부착 자리. needs = 이 자리를 열어 주는 다른 자리(레일을 달아야 레일 끝이 생긴다)
  // on = 이 부착물을 달아야 생기는 하위 자리(자리 안의 자리, 11-27). 부착물의 blocks = 그것을 달면 막히는 자리
  const SPOTS = {   // 11-27: 팔에 그려 넣은 규격 장착부(패치 'mounts', 요청서 8-44)에 맞춘 자리. rot = 장착부 기울기(도)
    hand:    { name: '손등',      rect: [468, 420, 592, 530] },
    tip:     { name: '손끝',      rect: [22, 318, 168, 652] },
    rail:    { name: '팔뚝 레일', rect: [858, 588, 1352, 684], rot: 8.5 },
    shell:   { name: '외피',      rect: [1046, 298, 1384, 348], rot: -1 },
    railEnd: { name: '레일 끝',   rect: [772, 552, 876, 642], needs: 'rail' },
    hydroEnd: { name: '보조대 끝', rect: [1330, 628, 1420, 708], on: 'hydro', rot: 8.5 },   // 유압 보조대 오른쪽 끝의 작은 소켓
    plateTop: { name: '방호판 위', rect: [1150, 240, 1280, 322], on: 'plate', anchor: 'bottom' },   // 방호판 위 고정쇠. 그림 바닥을 방호판 윗면에 붙인다
  };
  // 손끝 캡은 다섯 손가락 끝에 하나씩(그림 좌표, 손가락 끝 바로 안쪽). 그림이 오기 전에는 손끝 자리 전체에 임시 도형
  const TIP_POINTS = [[178, 334, 0], [56, 416, 0], [50, 506, 0], [92, 604, 0], [288, 718, -28]];
  const TAGS = { night: '야간', lift: '하역', guard: '방호', link: '연결', style: '멋' };
  // 12-02(본인 결정): 경비·짐 요청이 개정판 B·C에서 덮개를 안 열고 통과하던 것 → 보강대(힘 6→8, 열 0.5→1.5)·유압 보조대(반응 6→12)·방호판(힘 6→8, 열 0.8→1.5)을 올려 어느 개정판이든 안쪽을 한 번은 손보게
  // load = 안쪽 요구치에 더해지는 부담(무게 → 모터 힘, 손끝 무게 → 힘줄 정밀, 제어 → 칩 반응). heat = 열 합계에 더함(음수면 식혀 줌)
  // cost = 내가 들인 값, price = 손님에게 받는 값. grade: corp(기업 규격) / alley(뒷골목). net = 회선을 쓰나
  const ITEMS = [
    { id: 'lamp', maker: '청람정공',    name: '손등 작업등',    spot: 'hand',    grade: 'corp',  tags: ['night'],         load: { motor: 3 },             heat: 1.0,  cost: 110, price: 180, net: false, desc: '가볍고 조용하다. 비싸다.' },
    { id: 'brace', maker: '청람정공',   name: '손등 보강대',    spot: 'hand',    grade: 'corp',  tags: ['lift'],          load: { motor: 8 },             heat: 1.5,  cost: 100, price: 160, net: false, desc: '손목이 덜 꺾인다. 무겁고, 손목을 덮어 열이 찬다.' },
    { id: 'ring', maker: '7번가 공방',    img: 'cap', multi: true, name: '손끝 발광 링',   spot: 'tip',     grade: 'alley', tags: ['night', 'style'], load: { pulley: 6 },            heat: 1.5,  cost: 40,  price: 90,  net: false, desc: '싸고 밝다. 손끝이 무거워 정밀이 더 필요하다.' },
    { id: 'flood', maker: '출처 불명',   name: '레일 투광기',    spot: 'rail',    grade: 'alley', tags: ['night'],         load: { motor: 8 },             heat: 2.5,  cost: 60,  price: 120, net: true,  desc: '가장 밝다. 정보창으로 원격으로 켠다(회선 사용).' },
    { id: 'hydro', maker: '미르 바이오닉스', blocks: ['railEnd'],   name: '레일 유압 보조대', spot: 'rail',  grade: 'corp',  tags: ['lift'],          load: { chip: 12 },             heat: 2.0,  cost: 120, price: 190, net: false, desc: '드는 힘을 보탠다. 제어가 까다로워 반응이 더 필요하다. 레일 끝을 덮고, 끝에 작은 소켓이 있다.' },
    { id: 'mount', maker: '청람정공',   name: '레일 거치대',    spot: 'rail',    grade: 'corp',  tags: [],               load: { motor: 2 },             heat: 0,    cost: 30,  price: 50,  net: false, desc: '아무 기능 없는 받침. 레일 끝 자리를 연다.' },
    { id: 'plate', maker: '미르 바이오닉스',   name: '외피 방호판',    spot: 'shell',   grade: 'corp',  tags: ['guard'],         load: { motor: 8 },             heat: 1.5,  cost: 130, price: 210, net: false, desc: '충격을 막는다. 무겁고 열이 잘 안 빠진다.' },
    { id: 'neon', maker: '7번가 공방',    name: '외피 네온 도장', spot: 'shell',   grade: 'alley', tags: ['style'],         load: {},                       heat: 1.0,  cost: 30,  price: 70,  net: false, desc: '골목 유행. 열이 조금 난다.' },
    { id: 'recv', maker: '출처 불명',    name: '레일 끝 신호 수신기', spot: 'railEnd', grade: 'alley', tags: ['link'],     load: { chip: 8 },              heat: 1.5,  cost: 45,  price: 100, net: true,  desc: '정보창과 팔을 잇는다. 싸지만 출처를 모른다(회선 사용).' },
    { id: 'linkc', maker: '미르 바이오닉스',   name: '레일 끝 정식 연결기', spot: 'railEnd', grade: 'corp', tags: ['link'],      load: { chip: 5 },              heat: 1.0,  cost: 140, price: 220, net: false, desc: '기업 인증 연결기. 기록이 남는다.' },
    { id: 'fin', maker: '청람정공',     name: '레일 끝 방열 핀', spot: 'railEnd', grade: 'corp',  tags: [],               load: {},                       heat: -2.5, cost: 50,  price: 80,  net: false, desc: '열을 식힌다. 다른 부착물을 달 여유가 생긴다.' },
    // 하위 자리 부착물(11-27): 다른 부착물 위에 단다
    { id: 'loadc', maker: '미르 바이오닉스', name: '보조대 하중 센서', spot: 'hydroEnd', grade: 'corp', tags: [],      load: { chip: -4 },             heat: 0.5,  cost: 60,  price: 90,  net: false, desc: '유압을 미리 읽어 칩의 반응 부담을 덜어 준다. 보조대에만 맞는다.' },
    { id: 'beacon', maker: '7번가 공방', name: '방호판 경광등',  spot: 'plateTop', grade: 'alley', tags: ['night', 'style'], load: {},              heat: 1.2,  cost: 35,  price: 70,  net: false, desc: '번쩍인다. 어두운 데서 눈에 띈다. 열이 조금 난다.' },
    { id: 'spike', maker: '출처 불명',     name: '방호판 돌기',    spot: 'plateTop', grade: 'alley', tags: ['guard', 'style'], load: { motor: 2 },     heat: 0,    cost: 25,  price: 55,  net: false, desc: '겁을 주는 용도. 막는 힘은 방호판이 한다.' },
  ];
  // 손님 요청: 목적 태그(전부 채워야 함) + 예산(부착물 값 합 + 공임 이하). say = 손님 말(목적은 말하고 부품 이름은 말하지 않는다)
  const LABOR = 250;   // 공임 = 공임 단위 1(11-29, archive/docs/economy.md: 수리 A급 일감·밤 분석료와 같은 '한 시간 공임'). 예산은 공임이 100 오른 만큼 같이 올렸다
  const REQUESTS = [
    { tags: ['night', 'lift'], budget: 700, say: '야간 하역 일을 시작했어요. 어두운 데서도 손 주변이 보였으면 좋겠고, 무거운 짐을 들어도 손목이 버텼으면 해요.' },
    { tags: ['guard'],         budget: 520, say: '창고 경비를 서는데 팔로 막을 일이 자꾸 생겨요. 맞아도 버티게 해 주세요.' },
    { tags: ['link'],          budget: 550, say: '배달 일 하는데 정보창이랑 팔이 따로 놀아요. 둘이 이어졌으면 좋겠어요. 돈은 많이 없어요.' },
    { tags: ['style', 'night'], budget: 480, say: '무대에 서요. 조명 아래서 팔이 눈에 띄었으면 좋겠어요. 어두운 무대 뒤에서도요.' },
    { tags: ['lift'],          budget: 460, say: '짐 나르는 일이에요. 하루 종일 들어도 팔이 안 처졌으면 해요.' },
  ];
  return { SPOTS, TIP_POINTS, TAGS, ITEMS, REQUESTS, LABOR, item: id => ITEMS.find(x => x.id === id) };
})();
