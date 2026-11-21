"""의안 열린 모습 합성: 빈 칸(9M-eye-empty-01) 위에 모듈 낱개(9N-eye-parts-01)를 얹는다.
(열린 모습을 통째로 받으면 가운데 렌즈가 앞면처럼 보여서 이 방식으로 바꿨다. 요청서 8-26)

사용(art/ 폴더에서):
  python tools/build_eye_open.py             빈 칸에 모듈 4개를 얹음(comp-02, 의수보다 단순해 보여 접음)
  python tools/build_eye_open.py --on-open01 9M-eye-open-comp-01(안쪽 무브먼트가 의수와 같은 밀도) 위에 가운데 렌즈만
                                             센서 기판으로 바꿈(comp-03, 11-20 채택)
출력: processed/9M-eye-open-comp-02.png          (합성 결과, 캔버스 1672x941)
      processed/9N-eye-parts/<이름>.png          (크기·회전을 맞춘 투명 모듈 낱개, 캔버스 전체 크기가 아니라 잘라 낸 것)
      processed/9N-eye-parts/placement.json      (캔버스 안 위치: 중심 x, y)
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ART = Path(__file__).resolve().parent.parent
GEN = ART / 'generated'
OUT = ART / 'processed'
PARTS = OUT / '9N-eye-parts'
PARTS.mkdir(parents=True, exist_ok=True)
MAG = np.array([255, 0, 255], float)
import sys
ON_OPEN01 = '--on-open01' in sys.argv

# 모듈 이름, 시트 안 왼쪽부터의 순서, 칸 안 중심(캔버스 좌표), 배율, 회전(도, 반시계)
# 칸 중심은 빈 칸 그림에서 잰 값. 배율은 칸 크기에 맞춘 값(시험하며 조정)
PLACE = [
    dict(name='sensor', idx=0, cx=836, cy=462, scale=0.72, rot=0),     # 렌즈·센서(뒷모습), 가운데
    dict(name='iris',   idx=1, cx=836, cy=300, scale=0.40, rot=0),     # 조리개 구동부, 위쪽 홈
    dict(name='motor',  idx=2, cx=836, cy=613, scale=0.45, rot=0),     # 초점 모터, 아래쪽 홈
    dict(name='conn',   idx=3, cx=1003, cy=462, scale=0.40, rot=0),    # 신호 단자, 오른쪽 홈
]


# comp-01 위에 센서만 얹는 경우: 렌즈 유리 중심을 재서 (838, 464), 렌즈 통을 덮도록 0.68배, 기판은 의수 회로판처럼 어둡게
PLACE_ON_OPEN01 = [dict(name='sensor', idx=0, cx=838, cy=452, scale=0.68, rot=0, dark=True)]


def darken_green(m):
    """초록 기판을 의수 회로판처럼 어둡고 푸른 검정으로 눌러 의수 그림과 색을 맞춘다."""
    a = np.asarray(m).astype(float)
    g = (a[..., 1] > a[..., 0] + 20) & (a[..., 1] > a[..., 2] + 20)
    a[g, 0] = a[g, 0] * 0.35 + 10
    a[g, 1] = a[g, 1] * 0.32 + 12
    a[g, 2] = a[g, 2] * 0.45 + 20
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')


def unmagenta(rgb):
    """마젠타 거리로 투명도를 정하고 가장자리에 섞인 마젠타를 뺀다(tools/build_v3.py와 같은 방식)."""
    a = rgb.astype(float)
    d = np.sqrt(((a - MAG) ** 2).sum(-1))
    al = np.clip((d - 70) / 90, 0, 1)
    al = ndi.binary_opening(al > 0, iterations=1) * al
    k = al[..., None]
    col = np.where(k > 0.02, (a - (1 - k) * MAG) / np.maximum(k, 0.02), 0)
    col = np.clip(col, 0, 255)
    near = ndi.binary_dilation(al < 0.5, iterations=3) & (al > 0)
    purple = near & (col[..., 0] > col[..., 1] + 18) & (col[..., 2] > col[..., 1] + 18)
    g = col[..., 1][purple]
    col[purple] = np.stack([g * 0.95, g, g * 1.25 + 10], -1).clip(0, 255)
    return np.dstack([col, al * 255]).astype(np.uint8)


SHADOW = (4, 5)          # 그림자 이동(px)


def hard_shadow(m):
    """모듈 모양 그대로 어두운 남색을 반투명으로 깔아 그림자로 쓴다(번짐 없음)."""
    a = np.asarray(m)[..., 3].astype(float) * 0.5
    sh = np.zeros(a.shape + (4,), np.uint8)
    sh[..., 0], sh[..., 1], sh[..., 2] = 12, 14, 24
    sh[..., 3] = a.astype(np.uint8)
    return Image.fromarray(sh, 'RGBA')


def cut_modules(sheet):
    """시트에서 모듈 낱개(왼쪽부터)를 잘라 RGBA 그림 목록으로 돌려준다."""
    rgba = unmagenta(np.asarray(sheet.convert('RGB')))
    solid = rgba[..., 3] > 40
    solid = ndi.binary_closing(solid, iterations=6)       # 한 모듈 안의 틈을 메워 하나로 묶는다
    lab, n = ndi.label(solid)
    boxes = []
    for k, sl in enumerate(ndi.find_objects(lab), 1):
        area = (lab[sl] == k).sum()
        if area > 3000:
            boxes.append((sl[1].start, sl))
    boxes.sort()
    out = []
    for _, sl in boxes:
        crop = rgba[sl]
        out.append(Image.fromarray(crop, 'RGBA'))
    return out


def main():
    base = (Image.open(OUT / '9M-eye-open-comp-01.png') if ON_OPEN01 else Image.open(GEN / '9M-eye-empty-01.png')).convert('RGBA')
    mods = cut_modules(Image.open(GEN / '9N-eye-parts-01.png'))
    print('모듈', len(mods), [m.size for m in mods])
    canvas = base.copy()
    placement = {}
    for p in (PLACE_ON_OPEN01 if ON_OPEN01 else PLACE):
        m = mods[p['idx']]
        w, h = m.size
        m = m.resize((max(1, round(w * p['scale'])), max(1, round(h * p['scale']))), Image.LANCZOS)
        if p.get('dark'):
            m = darken_green(m)
        if p['rot']:
            m = m.rotate(p['rot'], expand=True, resample=Image.BICUBIC)
        if not ON_OPEN01:
            m.save(PARTS / f"{p['name']}.png", optimize=True)
        x, y = round(p['cx'] - m.width / 2), round(p['cy'] - m.height / 2)
        canvas.alpha_composite(hard_shadow(m), (x + SHADOW[0], y + SHADOW[1]))   # 한 가지 단단한 그림자
        canvas.alpha_composite(m, (x, y))
        placement[p['name']] = dict(cx=p['cx'], cy=p['cy'], w=m.width, h=m.height)
        print(p['name'], m.size, '좌상단', (x, y))
    canvas.convert('RGB').save(OUT / ('9M-eye-open-comp-03.png' if ON_OPEN01 else '9M-eye-open-comp-02.png'))
    if ON_OPEN01:
        return
    (PARTS / 'placement.json').write_text(json.dumps(placement, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
