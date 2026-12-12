// 손님 틀. truth = 실제로 필요한 일 (플레이어는 증상만 듣고 고른다).
// packet 손님: kind = 사건 종류(scan, slow), sense = 시간 감각(exact 정확, rough 대략, vague 흐릿 → 난이도),
//   grade = 단 부품의 등급, zone = 구역(here: 이 구역이라 중계소 기록이 있음. 기업 등은 나중에 추가), fixed = 튜토리얼용 고정 시각.
// later: true는 개정판 이후 단계의 사건이라 아직 나오지 않는다.
window.CUSTOMERS = [
  { id: 'L1', name: '수리 단골', look: '#9aa5b1', truth: 'repair', tutorial: true, lesson: 0, say: '어이, 팔이 잘 안 움직여. 움직일 때마다 삐걱거리고 말이야.' },
  { id: 'L2', name: '야간 경비', look: '#6a5acd', truth: 'custom', want: 'lens', tutorial: true, lesson: 1, say: '밤에 잘 보이는 렌즈 하나 달아 줘. 졸려도 보이게.' },
  { id: 'L3', name: '단골 노인', look: '#8aa0b5', truth: 'packet', kind: 'scan', sense: 'exact', grade: 'alley', zone: 'here', tutorial: true, lesson: 2, fixed: { d: 1, h: 23, m: 20 }, say: '이보게, 팔이 가끔 멈칫해. 특히 밤에 그러더군. 어디가 고장인가?' },
  { id: 'L4', name: '용접공', look: '#b5651d', truth: 'repair', inspect: true, kind: 'slow', sense: 'exact', grade: 'alley', zone: 'here', tutorial: true, lesson: 3, fixed: { d: 1, h: 14, m: 5 }, say: '요즘 팔이 느려! 모터 탓인지 회선 탓인지, 어디가 문제야!' },
  { id: 'c1', name: '노점 상인', look: '#d9a441', truth: 'repair', say: '어이, 손목이 삐걱거리는구먼. 오래 쓴 탓이겠지? 좀 봐 주시오.' },
  { id: 'c2', name: '부두 노동자', look: '#4a90a4', truth: 'repair', say: '…손가락이 헐겁다. 물건을 자꾸 놓친다.' },
  { id: 'c3', name: '야간 경비', look: '#6a5acd', truth: 'custom', want: 'lens', say: '밤에 잘 보이는 렌즈 하나 달아 줘. 졸려도 보이게.' },
  { id: 'c4', name: '짐꾼', look: '#a0522d', truth: 'custom', want: 'hand', say: '정밀한 손으로 바꿔 달라고. 거친 손은 이제 질렸어.' },
  { id: 'c5', name: '배달 라이더', look: '#2e8b57', truth: 'custom', want: 'comm', say: '통신 모듈 새로 달아 줘요! 회선 끊기면 큰일이라 빨리요!' },
  { id: 'c6', name: '점원', look: '#c0558a', truth: 'custom', want: 'display', say: '눈앞에 정보창이 뜨는 표시 모듈이요! 손님 응대에 딱이거든요!' },
  { id: 'c7', name: '떠돌이', look: '#7f8c8d', truth: 'custom', want: 'cover', say: '겉모습만 좀 바꿔 줘. 눈에 안 띄는 쪽으로. 이유는 묻지 말고.' },
  { id: 'c8', name: '청소부', look: '#8e6e53', truth: 'packet', kind: 'scan', sense: 'vague', grade: 'alley', zone: 'here', say: '저기… 자려는데 팔이 가끔 멈칫해요. 전력 셀도 이상하게 빨리 닳고요… 무서워서요.' },
  { id: 'c11', name: '배달 라이더', look: '#2e8b57', truth: 'packet', kind: 'scan', sense: 'rough', grade: 'alley', zone: 'here', say: '연결이 자꾸 끊겼다 붙어요! 재부팅까지 됐다고요! 빨리 좀 봐 줘요!' },
  { id: 'c12', name: '회사원', look: '#3b6ea5', truth: 'packet', kind: 'scan', sense: 'exact', grade: 'corp', zone: 'here', say: '정보창에 접속 시도 경고가 가끔 뜹니다. 해킹입니까? 업무에 지장이 큽니다.' },
  { id: 'c10', name: '용접공', look: '#b5651d', truth: 'repair', inspect: true, kind: 'slow', sense: 'rough', grade: 'alley', zone: 'here', say: '요즘 팔이 느려! 모터 탓인지 회선 탓인지, 어디가 문제야!' },
  { id: 'c9', name: '회사원', look: '#3b6ea5', truth: 'packet', kind: 'ads', later: true, say: '눈앞에 계속 광고가 뜹니다. 꺼도 또 뜨고요. 업무에 지장이 큽니다.' }
];
