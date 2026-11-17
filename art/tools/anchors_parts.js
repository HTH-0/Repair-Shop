// 파츠(4C)와 소품(4D): s=크기 배율(원본 기준), rule=붙이는 규칙,
// g=어울리는 머리 성별(M, F, N 중, 머리가 N이면 모두 가능), ages=어울리는 나이(y 젊음, m 중년, o 노인), noHead=못 쓰는 머리
module.exports = {
  'part-01': { s: .5, rule: 'eye', ages: 'ym' }, 'part-02': { s: .5, rule: 'eye', g: 'MN', ages: 'ym' }, 'part-03': { s: .45, rule: 'eye', skinTint: true },
  'part-04': { s: .4, rule: 'eye', g: 'FN', ages: 'ym' }, 'part-05': { s: .45, rule: 'eye', ages: 'ym' }, 'part-06': { s: .5, rule: 'eye', g: 'MN' },
  'part-07': { s: .5, rule: 'ear' }, 'part-08': { s: .5, rule: 'ear', ages: 'ym' }, 'part-09': { s: .5, rule: 'ear', g: 'FN', ages: 'ym' },
  'part-10': { s: .7, rule: 'jaw', g: 'MN', ages: 'ym', noHead: ['head-03', 'head-07'] }, 'part-12': { s: .5, rule: 'ear', ages: 'ym' },
  'acc-01': { s: .8, rule: 'mouth' }, 'acc-02': { s: .8, rule: 'mouth', g: 'MN', ages: 'ym' },
  'acc-03': { s: .75, rule: 'eyes', ages: 'ym' }, 'acc-07': { s: .6, rule: 'eyes' },
  'acc-04': { s: 1.25, rule: 'brow', ages: 'ym', noHead: ['head-04', 'head-07', 'head-05'] },
  'acc-05': { s: 1.4, rule: 'headset', ages: 'ym', noHead: ['head-04', 'head-07'] },
  'acc-06': { s: 1.3, rule: 'hat', g: 'MN', ages: 'ym', noHead: ['head-04', 'head-07', 'head-08', 'head-05'] },
  'acc-11': { s: 1.4, rule: 'hat', noHead: ['head-04', 'head-07', 'head-08', 'head-05'] },
  'acc-08': { s: .7, rule: 'cheek' }, 'acc-09': { s: .8, rule: 'faceline', g: 'FN', ages: 'y' }, 'acc-10': { s: .5, rule: 'ear', g: 'FN', ages: 'ym' },
  'acc-12': { s: .85, rule: 'scarf' },
};
