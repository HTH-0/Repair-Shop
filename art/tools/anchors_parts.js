// 파츠(4C)와 소품(4D)의 크기 배율 s(원본 배율), 붙이는 규칙 rule, 조각 안 기준점 a(원본 좌표, 없으면 중앙)
module.exports = {
  'part-01': { s: .5, rule: 'eye' }, 'part-02': { s: .5, rule: 'eye' }, 'part-03': { s: .45, rule: 'eye', skinTint: true },
  'part-04': { s: .4, rule: 'eye' }, 'part-05': { s: .45, rule: 'eye' }, 'part-06': { s: .5, rule: 'eye' },
  'part-07': { s: .5, rule: 'ear' }, 'part-08': { s: .5, rule: 'ear' }, 'part-09': { s: .5, rule: 'ear' },
  'part-10': { s: .7, rule: 'jaw' }, 'part-12': { s: .5, rule: 'ear' },
  'acc-01': { s: .8, rule: 'mouth' }, 'acc-02': { s: .8, rule: 'mouth' },
  'acc-03': { s: .75, rule: 'eyes' }, 'acc-07': { s: .6, rule: 'eyes' },
  'acc-04': { s: 1.25, rule: 'brow' },
  'acc-05': { s: 1.4, rule: 'headset' },
  'acc-06': { s: 1.3, rule: 'hat' }, 'acc-11': { s: 1.4, rule: 'hat' },
  'acc-08': { s: .7, rule: 'cheek' }, 'acc-09': { s: .8, rule: 'faceline' }, 'acc-10': { s: .5, rule: 'ear' },
  'acc-12': { s: .85, rule: 'scarf' },
};
