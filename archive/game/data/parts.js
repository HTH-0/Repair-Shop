// 부품 6종 x 등급 2개 (핵심 문서 1-2-2). 값은 임의.
window.PARTS = [
  { kind: 'lens',   slot: '의안', name: '렌즈' },
  { kind: 'display',slot: '의안', name: '표시 모듈' },
  { kind: 'hand',   slot: '의수', name: '손' },
  { kind: 'motor',  slot: '의수', name: '관절 모터' },
  { kind: 'cover',  slot: '의수', name: '외장 덮개' },
  { kind: 'comm',   slot: '의수', name: '통신 모듈' }
];
window.GRADES = {
  corp:  { label: '기업 규격품', buy: 30, sell: 55 },
  alley: { label: '뒷골목 싸구려', buy: 12, sell: 25 }
};
