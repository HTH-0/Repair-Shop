// 조합식 손님 재료의 손으로 잰 기준점. 좌표는 모두 final/raw/ 조각의 왼쪽 위 기준 원본 해상도 px.
// (격자 겹친 그림을 눈으로 읽어 잰 값. 합성 결과 화면에서 어긋나면 여기를 고친다.)
module.exports = {
  U: 11, // 공통 점 크기: 원본 11px = 최종 1점

  // 머리: eyeL/eyeR=두 눈 중심, neck=[목 중심 x, 목 끝 y], chin=턱 아래 y, hairBack=뒤쪽 머리카락 층 필요
  heads: {
    'head-01': { g:'F',age:'y', eyeL: [118, 218], eyeR: [227, 216], neck: [175, 360], chin: 322 },
    'head-02': { g:'M',age:'o', eyeL: [96, 171],  eyeR: [198, 171], neck: [148, 350], chin: 312 },
    'head-03': { g:'M',age:'m', eyeL: [97, 194],  eyeR: [202, 194], neck: [147, 369], chin: 325 },
    'head-04': { g:'F',age:'o', eyeL: [105, 247], eyeR: [203, 247], neck: [150, 406], chin: 368 },
    'head-05': { g:'M',age:'y', eyeL: [122, 241], eyeR: [225, 241], neck: [172, 405], chin: 355 },
    'head-06': { g:'F',age:'y', eyeL: [127, 213], eyeR: [222, 213], neck: [177, 370], chin: 330, longHair: true },
    'head-07': { g:'M',age:'m', eyeL: [105, 217], eyeR: [201, 215], neck: [150, 379], chin: 342 },
    'head-08': { g:'N',age:'y', eyeL: [110, 241], eyeR: [206, 241], neck: [155, 404], chin: 356 },
  },

  // 몸통: collar=칼라 구멍 중심(목이 들어갈 곳). bare={ 맨팔 몸통의 팔 정보 }
  torsos: {
    'torso-a01': { g:'MFN',ages:'ym', collar: [226, 45] },
    'torso-a02': { g:'MFN', collar: [222, 25] },
    'torso-a03': { g:'MFN', collar: [227, 35] },
    'torso-a04': { g:'MN', collar: [226, 22] },
    'torso-a05': { g:'MN',ages:'ym', collar: [212, 40], bare: { splitX: 225, shoulderL: [55, 100], shoulderR: [375, 100], kind: 'full', armBox: { L: [0, 80, 120, 381], R: [330, 80, 425, 381] } } },
    'torso-a06': { g:'MFN', collar: [229, 30] },
    'torso-b01': { g:'MN',ages:'ym', collar: [226, 15], bare: { splitX: 225, shoulderL: [75, 80], shoulderR: [365, 80], kind: 'full', armBox: { L: [0, 60, 125, 380], R: [330, 60, 450, 380] }, wraps: true } },
    'torso-b02': { g:'MFN', collar: [236, 25] },
    'torso-b03': { g:'MFN', collar: [233, 40] },
    'torso-b04': { g:'MN',ages:'ym', collar: [214, 15], bare: { splitX: 215, shoulderL: [75, 255], shoulderR: [380, 255], kind: 'fore', noReplace: true, armBox: { L: [0, 235, 140, 382], R: [320, 235, 433, 382] } } },
    'torso-b05': { g:'FN', collar: [232, 25] },
    'torso-c01': { g:'MFN', ages:'ymo', auto: true, collar: [0, 0] },
    'torso-c02': { g:'MFN', ages:'ymo', auto: true, collar: [0, 0] },
    'torso-c03': { g:'FN', ages:'ymo', auto: true, collar: [0, 0] },
    'torso-c04': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-c05': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-c06': { g:'MFN', ages:'ymo', auto: true, collar: [0, 0] },
    'torso-d01': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-d02': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-d03': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-d04': { g:'MFN', ages:'ymo', auto: true, collar: [0, 0] },
    'torso-d05': { g:'MN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-d06': { g:'MFN', ages:'ym', auto: true, collar: [0, 0] },
    'torso-b06': { g:'MN',ages:'ym', collar: [222, 20] },
  },
};
