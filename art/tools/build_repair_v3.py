"""수리 v3 재료 만들기 (11-19, core 1-2-3a). generated/9A~9C → prototype/v3/repair/
- 크롬 팔 닫힘·열림(마젠타 빼기, 원본 해상도 유지: 확대경이 고해상도로 보여 주게)
- 덮개: 닫힌 그림에서 덮개 판을 잘라 나사 자리를 구멍으로 칠함(덮개만 따로 뽑지 않음)
- 나사 4개: 닫힌 그림에서 잘라 따로 얹음
- 교체 부품 4개, 고장 덧그림 6개: 9B 시트에서 잘라냄
- 작업판 가까운 배경
좌표는 원본(1672x941) 기준으로 재서 data.js에 넣고, 화면 배치는 페이지가 정한다.
사용: art 폴더에서 `python tools/build_repair_v3.py`
"""
import base64, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from build_v3 import unmagenta

ART = Path(__file__).resolve().parent.parent
GEN = ART / 'generated'
OUT = ART.parent / 'prototype' / 'v3' / 'repair'
OUT.mkdir(parents=True, exist_ok=True)
# 11-20: 세 장 모두 빈 팔(9A-arm-empty-01) 위치 기준. 덮인 모습 closed-05는 빈 팔과 0~1px.
# 열린 모습은 open-01을 (5, 35)px 옮겨 칸 안쪽(덮개 윤곽에서 14px 안)만 빈 팔에 얹은 합성본을 만든다(새로 받지 않음).
SRC = {'closed': '9A-arm-closed-05.png', 'empty': '9A-arm-empty-01.png', 'open': '9A-arm-open-01.png',
       'sheet': '9B-parts-faults-01.png', 'mat': '9C-mat-close-01.png'}
OPEN_SHIFT = (5, 35)
GUIDE = ART / 'layouts' / 'cover-guide-02.txt'

# 원본(1672x941) 좌표
PLATE = (755, 335, 1565, 590)                                   # 덮개 그림을 잘라 낼 범위(안내 다각형 + 여유)
SCREWS = [(1048, 377), (1357, 377), (1043, 545), (1355, 546)]    # closed-05의 실제 나사 중심
SCREW_R = 19
SLOTS = {                                                       # 모듈 칸(빈 팔 위치 = open-01 좌표 + (5, 35))
    'motor': (780, 405, 953, 532),
    'pulley': (1000, 397, 1185, 547),
    'chip': (1185, 390, 1357, 542),
    'connector': (1377, 390, 1437, 542),
}


def guide_poly():
    import ast
    t = GUIDE.read_text(); return ast.literal_eval(t[:t.index(']') + 1])


def load(name, size=(1672, 941)):
    im = Image.open(GEN / name).convert('RGB')
    return im.resize(size, Image.LANCZOS) if im.size != size else im


SHEETS = {   # 파일: (줄 수, 이름들 — 위 줄 왼쪽부터)
    '9D-meter-01.png': (1, ['meter']),
    '9E-manual-01.png': (1, ['manual']),
    '9F-plate-port-01.png': (1, ['plate', 'plate-worn', 'port']),
    '9G-tools-01.png': (2, ['tool-loupe', 'tool-bitX', 'tool-bitH', 'tool-bitT', 'tool-meter', 'tool-brush', 'tool-dial', 'tool-swap']),
    '9H-parts-02.png': (1, ['part2-motor', 'part2-pulley', 'part2-chip', 'part2-connector']),
    '9I-tray-tags-01.png': (1, ['tray', 'tag-rect', 'tag-cut', 'tag-round', 'card']),
    '9K-meter-probes-01.png': ('meter', ['meter2', 'probe-red', 'probe-black']),   # 선 없는 측정기 + 탐침 둘(오른쪽 위아래)
}


def cut_sheets():
    """시트 하나에 여러 물건: 크게 부풀려 한 덩어리로 묶은 뒤(끈, 탐침 선 등) 줄·왼쪽 순서로 이름을 붙인다."""
    sizes = {}
    for fn, (rows, names) in SHEETS.items():
        rgba = unmagenta(np.asarray(Image.open(GEN / fn).convert('RGB')))
        m = rgba[..., 3] > 60
        lab, n = ndi.label(ndi.binary_dilation(m, iterations=14))
        comps = []
        for j in range(1, n + 1):
            mm = (lab == j) & m
            if mm.sum() < 800:
                continue
            ys, xs = np.where(mm)
            comps.append((ys.mean(), xs.min(), mm))
        h = rgba.shape[0]
        if rows == 'meter': comps.sort(key=lambda c: (c[1] > rgba.shape[1] * 0.4, c[0]))          # 측정기 먼저, 탐침은 위(빨강)·아래(검정)
        else: comps.sort(key=lambda c: (int(c[0] // (h / rows)) if rows > 1 else 0, c[1]))
        if len(comps) != len(names):
            print('!!', fn, '덩어리', len(comps), '이름', len(names))
        for (cy, cx, mm), nm in zip(comps, names):
            ys, xs = np.where(mm)
            crop = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()
            crop[~mm[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 3] = 0
            if nm == 'card':                                       # 메모 카드의 인쇄 줄을 지운 빈 판(가격표 글자를 크게 쓰려고). 줄 위 행을 복사해 메움
                blank = crop.copy(); L = crop[..., :3].mean(-1); band = (L[:, 60:240] < 185).mean(1)
                for y in range(8, crop.shape[0] - 10):
                    if band[y] > 0.5:
                        src = y - 1
                        while src > 0 and band[src] > 0.5: src -= 1
                        blank[y, 6:-6] = crop[src, 6:-6]
                Image.fromarray(blank, 'RGBA').save(OUT / 'card-blank.png', optimize=True)
            if nm == 'tool-loupe':                                 # 렌즈에 비친 마젠타 → 옅은 유리색
                f = crop[..., :3].astype(int)
                pur = (f[..., 0] > f[..., 1] + 35) & (f[..., 2] > f[..., 1] + 35)
                crop[pur] = (196, 222, 232, 150)
            Image.fromarray(crop, 'RGBA').save(OUT / f'{nm}.png', optimize=True)
            sizes[nm] = [int(crop.shape[1]), int(crop.shape[0])]
    return sizes


def main():
    closed = unmagenta(np.asarray(load(SRC['closed'])))
    empty_rgb = np.asarray(load(SRC['empty'])).astype(float)
    poly = Image.new('L', (1672, 941), 0); ImageDraw.Draw(poly).polygon(guide_poly(), fill=255); poly = np.asarray(poly) > 0

    # 열린 모습 = 빈 팔 + open-01의 칸 안쪽(옮겨서)
    o = np.asarray(load(SRC['open'])).astype(float); dx, dy = OPEN_SHIFT
    sh = np.zeros_like(o); sh[dy:, dx:] = o[:-dy, :-dx]
    soft = ndi.gaussian_filter(ndi.binary_erosion(poly, iterations=14).astype(float), 2)[..., None]
    open_rgb = (sh * soft + empty_rgb * (1 - soft)).astype(np.uint8)
    Image.fromarray(open_rgb).save(ART / 'processed' / '9A-arm-open-comp-01.png')
    opened = unmagenta(open_rgb)
    Image.fromarray(closed, 'RGBA').save(OUT / 'arm-closed.png', optimize=True)
    Image.fromarray(opened, 'RGBA').save(OUT / 'arm-open.png', optimize=True)

    # 덮개: closed-05에서 안내 다각형(+5px) 모양대로 잘라 낸다. 나사 자리는 구멍으로 칠함(나사는 따로 얹음)
    m = ndi.binary_dilation(poly, iterations=5)
    soft = ndi.gaussian_filter(m.astype(float), 1.2)
    x0, y0, x1, y1 = PLATE
    cover = closed[y0:y1, x0:x1].copy()
    cover[..., 3] = (np.minimum(cover[..., 3] / 255, soft[y0:y1, x0:x1]) * 255).astype(np.uint8)
    cim = Image.fromarray(cover, 'RGBA'); d = ImageDraw.Draw(cim)
    for sx, sy in SCREWS:
        cx, cy = sx - x0, sy - y0
        d.ellipse([cx - 13, cy - 13, cx + 13, cy + 13], fill=(26, 28, 38, 255), outline=(14, 15, 22, 255), width=3)
    cim.save(OUT / 'cover.png', optimize=True)

    # 나사
    for i, (sx, sy) in enumerate(SCREWS):
        r = SCREW_R
        s = closed[sy - r:sy + r, sx - r:sx + r].copy()
        yy, xx = np.mgrid[-r:r, -r:r]
        s[..., 3] = np.where(xx ** 2 + yy ** 2 <= (r - 1) ** 2, s[..., 3], 0)
        Image.fromarray(s, 'RGBA').save(OUT / f'screw-{i}.png')

    # 부품·고장 시트: 위 줄 4개, 아래 줄 6개
    sheet = np.asarray(Image.open(GEN / SRC['sheet']).convert('RGB'))
    rgba = unmagenta(sheet)
    m = ndi.binary_closing(rgba[..., 3] > 60, iterations=5)
    lab, n = ndi.label(m)
    sz = ndi.sum(m, lab, range(1, n + 1))
    comps = [i + 1 for i in range(n) if sz[i] > 400]
    cy = {i: np.where(lab == i)[0].mean() for i in comps}
    mid = sheet.shape[0] / 2
    top = sorted([i for i in comps if cy[i] < mid], key=lambda i: np.where(lab == i)[1].min())
    # 아래 줄(고장)은 튄 점·갈라진 선이 여러 조각이라 크게 부풀려 한 덩어리로 묶는다
    mb = m.copy(); mb[:int(mid)] = False
    labb, nb = ndi.label(ndi.binary_dilation(mb, iterations=18))
    for j in range(1, nb + 1):
        lab[(labb == j) & mb] = 1000 + j
    bot = sorted([1000 + j for j in range(1, nb + 1) if ((lab == 1000 + j).sum() > 300)], key=lambda i: np.where(lab == i)[1].min())
    print('부품', len(top), '고장', len(bot))
    names_top = ['motor', 'pulley', 'chip', 'connector']
    names_bot = ['scorch', 'rust', 'crack', 'coolant', 'grime', 'bent']
    sizes = {}
    for group, names, prefix in ((top, names_top, 'part'), (bot, names_bot, 'fault')):
        for i, nm in zip(group, names):
            mm = ndi.binary_dilation(lab == i, iterations=3)
            ys, xs = np.where(mm)
            crop = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()
            crop[~mm[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 3] = 0
            if prefix == 'fault':                                  # 반투명 얼룩에 섞인 마젠타(보라 기운)를 무채색 갈색 쪽으로
                f = crop[..., :3].astype(float)
                pur = (f[..., 0] > f[..., 1] + 12) & (f[..., 2] > f[..., 1] + 12)
                g = f[..., 1][pur]
                f[pur] = np.stack([g * 1.12, g, g * 0.88], -1)
                crop[..., :3] = f.clip(0, 255).astype(np.uint8)
            Image.fromarray(crop, 'RGBA').save(OUT / f'{prefix}-{nm}.png', optimize=True)
            sizes[f'{prefix}-{nm}'] = [int(crop.shape[1]), int(crop.shape[0])]

    load(SRC['mat'], (1920, 1080)).save(OUT / 'mat.jpg', quality=90)

    # 빈 칸: 바탕과 같은 위치의 빈 팔에서 칸 자리를 그대로 잘라 덧댐 조각으로
    empty = empty_rgb.astype(np.uint8)
    for sl, (x0, y0, x1, y1) in SLOTS.items():
        Image.fromarray(empty[y0:y1, x0:x1]).save(OUT / f'empty-{sl}.png')

    # 도구·측정기·지침서·명판·두 번째 모델 부품·쟁반 (11-19, 코드로 그리던 것을 그림으로)
    for name, size in cut_sheets().items():
        sizes[name] = size

    data = dict(src=[1672, 941], plate=PLATE, screws=SCREWS, screwR=SCREW_R, slots=SLOTS, sizes=sizes, coverPoly=guide_poly())   # 덮개 누르는 범위(file://에서도 되게 좌표로)
    (OUT / 'data.js').write_text('window.RV3 = ' + json.dumps(data) + ';\n')
    print('ok', OUT)


if __name__ == '__main__':
    main()
