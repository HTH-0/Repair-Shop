// 임시 값 모음. 핵심 문서 3-1에서 확정되기 전까지 전부 가칭이다. 한 곳에서만 고친다.
window.CONFIG = {
  startMoney: 100,
  slots: 4,                 // 보관함 칸 수 (임의)
  customersPerDay: 3,       // 하루 손님 수 (임의)
  merchantEvery: 2,         // 상인은 2일마다 (확정)
  rentEvery: 7,             // 7일마다 납부 (확정)
  rent: { 자리세: 150, 자격증유지비: 40 }, // 금액은 임의
  fee: { custom: 25, repair: 20, packet: 60 }, // 기본료 (임의)
  wrongPickFee: 10,         // 일을 잘못 골랐을 때 잃는 돈
  packetAttempts: 2,
  // 평판 (핵심 문서 3-3-1). 숫자는 한 판 해 본 뒤 조정한다.
  rep: { min: -30, correct: 3, proof: 1, wrong: -5, complaintOk: 1, refuse: -2, complaintFail: -5,
         tiers: [-10, 15, 40, 80, 140, 220],  // 이 값 이상이 되면 다음 등급
         names: ['신뢰 못 할 가게', '이름 없는 가게', '동네 가게', '단골이 있는 가게', '소문난 가게', '이름난 가게', '이 구역 최고의 가게'], // 임시
         mult: [0.8, 1, 1, 1.1, 1.1, 1.2, 1.2],  // 등급별 보상 배율
         senseByTier: false,  // true면 등급에 따라 손님의 시간 감각(난이도)이 바뀐다. 지금은 끔(등급별 패널티와 보너스는 차차 정함)
         sense: [[7, 3, 0], [5, 4, 1], [4, 4, 2], [3, 4, 3], [2, 4, 4], [1, 4, 5], [1, 4, 5]] }, // 등급별 시간 감각 비율(정확, 대략, 흐릿)
  compensation: { scan: 1, slow: 1 },  // 배상금 = 기본료 x 이 배율 (증상이 심한 사건은 더 크게)
  compShare: 0.5,           // 재방문 성공 시 배상금 중 내는 비율
  bBase: 0.05, bBonus: 0.5, // 새 문제로 돌아올 기본 확률, 오해를 증명했을 때 얹는 보상(기본료 비율)
  complaintDelay: [1, 3], bDelay: [2, 4],
  proofPins: 2,             // 본게임에서 근거로 보여 줄 수 있는 줄 수
  askLimit: 3,              // 인터뷰 질문 수 (사건당, 튜토리얼은 제한 없음)
  openLimit: 3,             // 기록 구간을 여는 횟수 (사건당, 튜토리얼은 제한 없음)
  pinLimit: 5,              // 증거로 고를 수 있는 줄 수
        // 정답 제출 횟수 제한
  returnDelay: [2, 3],      // 싸구려 통신/표시 모듈 손님이 돌아오기까지 일수
  repairSeconds: 9
};
