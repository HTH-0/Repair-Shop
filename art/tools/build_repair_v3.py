"""수리 v3 재료 만들기 (11-19, core 1-2-3a). generated/9A~9C → prototype/v3/repair/
- 크롬 팔 닫힘·열림(마젠타 빼기, 원본 해상도 유지: 확대경이 고해상도로 보여 주게)
- 덮개: 닫힌 그림에서 덮개 판을 잘라 나사 자리를 구멍으로 칠함(덮개만 따로 뽑지 않음)
- 나사 4개: 닫힌 그림에서 잘라 따로 얹음
- 교체 부품 4개, 고장 덧그림 6개: 9B 시트에서 잘라냄
- 작업판 가까운 배경
좌표는 원본(1672x941) 기준으로 재서 data.js에 넣고, 화면 배치는 페이지가 정한다.
- 의안(11-20): 앞면·오므린 앞면·닫힌 뒷면·열린 모습·덮개·나사·모듈 낱개·빈 칸 덧댐 조각 + 부품 수치(data.js의 eye 블록)
사용: art 폴더에서 `python tools/build_repair_v3.py`            (팔과 의안 전부)
      art 폴더에서 `python tools/build_repair_v3.py --eye-only`  (의안만. 팔 산출물은 건드리지 않고 data.js의 eye만 갱신)
의안 재료는 먼저 `tools/build_eye_open.py --on-open01`, `tools/build_eye_cover.py`를 돌려 processed/에 만들어 둬야 한다.
"""
import base64, json, sys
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


# ───────────────────────── 의안 (11-20, 요청서 8-26) ─────────────────────────
# 그림은 모두 1672x941 캔버스·같은 위치라 좌표는 캔버스 기준이다(팔과 같은 방식).
EYE_SRC = {'front': '9M-eye-front-01.png', 'iris': '9M-eye-front-iris-01.png', 'closed': '9M-eye-closed-03.png',
           'empty': '9M-eye-empty-01.png'}
EYE_OPEN = ART / 'processed' / '9M-eye-open-comp-01.png'          # 열린 모습 바탕(본인 확정 11-20은 comp-03 = 이 그림 + 가운데 센서. 센서는 구워 넣지 않고 부품으로 겹쳐 얹는다)
EYE_LENS = dict(cx=836, cy=462, r=112)                            # comp-01의 가운데 렌즈 통(앞면처럼 읽히던 것)을 빈 칸 바닥으로 갈아 낼 원
EYE_COVER = ART / 'processed' / '9M-eye-cover'                    # tools/build_eye_cover.py 결과
EYE_PARTS_SHEET = '9P-eye-parts1-01.png'      # 첫째 모델 시트(11-21 받음, 9O와 같은 그림체). 옛 9N-eye-parts-01.png는 의수보다 밋밋해 접음
EYE_PARTS2_SHEET = '9O-eye-parts2-01.png'      # 두 번째 모델 시트(11-21 받음). 같은 순서: 렌즈·조리개·초점 모터·신호 단자
EYE_IRIS = dict(cx=834.2, cy=450.4, r=222)                        # 앞면 홍채 원(각막 안쪽 고리 반지름 224에서 2px 안쪽, 잰 값)
# 모듈 칸 = 빼면 빈 칸 그림(9M-eye-empty-01)을 덧댈 자리. 열린 모습에 구워진 모듈의 바깥 상자 + 여유
# 렌즈는 바탕에 없고(부품으로만 겹쳐 얹음) 조리개·모터·단자는 바탕에 구워져 있어 뺄 때 덧댐이 필요하다
EYE_SLOTS = {'iris': (715, 245, 1000, 385), 'focus': (715, 570, 990, 668), 'signal': (948, 360, 1068, 552)}
# 9N 시트의 왼쪽부터 순서와 새 모듈을 칸에 끼웠을 때 크기·중심(tools/build_eye_open.py의 배치와 같음)
EYE_PART_IDX = {'lens': 0, 'iris': 1, 'focus': 2, 'signal': 3}
EYE_INSTALL = {'lens': dict(cx=838, cy=452, w=214, h=246), 'iris': dict(cx=836, cy=300, w=151, h=102),
               'focus': dict(cx=836, cy=613, w=180, h=75), 'signal': dict(cx=1003, cy=462, w=56, h=131)}
# 부품 수치: Claude 초안(본인 검토 전). 팔과 같은 틀(힘·정밀·반응·감각 → 선명·밝기·초점·신호, base는 40~68, 열 1~4, 값 80~240).
# 첫째 모델 그림은 9P 시트(eye-part-*), 둘째 모델은 9O 시트(eye-part2-*) (11-21 받음, 요청서 8-28·8-27). 모델마다 칸에 끼운 크기(w, h)는 build_eye에서 정한다.
EYE_DATA = dict(
    name='의안',
    slots=['lens', 'iris', 'focus', 'signal'],
    names={'lens': '렌즈·센서', 'iris': '조리개', 'focus': '초점 모터', 'signal': '신호 단자'},
    stats={'lens': '선명', 'iris': '밝기', 'focus': '초점', 'signal': '신호'},
    models={
        'L-30': dict(slot='lens', base=46, heat=3, price=150, img='eye-part-lens', ready=True),
        'L-18': dict(slot='lens', base=62, heat=4, price=240, img='eye-part2-lens', ready=True),
        'I-30': dict(slot='iris', base=42, heat=2, price=110, img='eye-part-iris', ready=True),
        'I-45': dict(slot='iris', base=56, heat=3, price=180, img='eye-part2-iris', ready=True),
        'F-30': dict(slot='focus', base=44, heat=3, price=100, img='eye-part-focus', ready=True),
        'F-50': dict(slot='focus', base=60, heat=4, price=170, img='eye-part2-focus', ready=True),
        'S-05': dict(slot='signal', base=40, heat=1, price=80, img='eye-part-signal', ready=True),
        'S-03': dict(slot='signal', base=55, heat=2, price=140, img='eye-part2-signal', ready=True),
    },
    revs={
        'A': dict(req=dict(lens=40, iris=35, focus=38, signal=30), heat=11, stock=['L-30', 'I-30', 'F-30', 'S-05'], fee=260, tab='red'),
        'B': dict(req=dict(lens=48, iris=38, focus=40, signal=35), heat=12, stock=['L-18', 'I-30', 'F-30', 'S-03'], fee=330, tab='yellow'),
        'C': dict(req=dict(lens=52, iris=42, focus=46, signal=38), heat=13, stock=['L-18', 'I-45', 'F-50', 'S-03'], fee=410, tab='blue'),
    },
)


EYE_FEATHER = 6


def _floor_field(open_rgb, empty_rgb, area):
    """덧댐 조각의 바닥색 보정. 바닥색이 위치마다 조금씩 달라(빈 칸 가운데가 바깥보다 밝음) 평균 한 값으로는 이음매가 남는다.
    area 둘레 40px 안에서 두 그림이 거의 같은 바닥 픽셀의 (열린 모습 − 빈 칸) 색 차이를 2차 곡면으로 맞춰
    area 안쪽까지 채운 보정장(H x W x 3)을 돌려준다."""
    d = open_rgb.astype(float) - empty_rgb.astype(float)
    near = ndi.binary_dilation(area, iterations=40) & ~ndi.binary_dilation(area, iterations=2)
    ok = near & (np.abs(d).sum(-1) < 45)
    ys, xs = np.nonzero(ok)
    out = np.zeros(d.shape, float)
    if len(ys) < 200:
        return out
    mx, my = xs.mean(), ys.mean()

    def basis(x, y):
        u, v = (x - mx) / 100.0, (y - my) / 100.0
        return np.stack([np.ones_like(u), u, v, u * v, u * u, v * v], -1)

    gy, gx = np.mgrid[0:d.shape[0], 0:d.shape[1]]
    full = basis(gx.astype(float), gy.astype(float))
    M = basis(xs.astype(float), ys.astype(float))
    for c in range(3):
        out[..., c] = full @ np.linalg.lstsq(M, d[..., c][ok], rcond=None)[0]
    return out


def build_eye():
    """의안 그림 재료를 prototype/v3/repair/eye-*.png로 만들고 data.js에 넣을 eye 블록을 돌려준다."""
    sizes = {}

    def save(name, rgba):
        im = Image.fromarray(rgba, 'RGBA') if isinstance(rgba, np.ndarray) else rgba
        im.save(OUT / f'{name}.png', optimize=True)
        sizes[name] = [im.width, im.height]

    # 앞면(홍채 열림), 닫힌 뒷면, 열린 모습: 마젠타를 빼고 캔버스 전체로 저장
    save('eye-front', unmagenta(np.asarray(load(EYE_SRC['front']))))
    save('eye-closed', unmagenta(np.asarray(load(EYE_SRC['closed']))))
    # 열린 모습 바탕 = comp-01에서 가운데 렌즈 통을 빈 칸 바닥으로 갈아 낸 것(센서는 부품으로 따로 얹음)
    open_rgb = np.asarray(Image.open(EYE_OPEN).convert('RGB')).astype(float)
    empty_rgb = np.asarray(load(EYE_SRC['empty'])).astype(float)
    yy, xx = np.mgrid[0:941, 0:1672]
    dist = np.hypot(xx - EYE_LENS['cx'], yy - EYE_LENS['cy'])
    field = _floor_field(open_rgb, empty_rgb, dist <= EYE_LENS['r'] + EYE_FEATHER)
    a = np.clip((EYE_LENS['r'] + EYE_FEATHER - dist) / EYE_FEATHER, 0, 1)[..., None]
    base_rgb = open_rgb * (1 - a) + (empty_rgb + field) * a
    save('eye-open', unmagenta(base_rgb.clip(0, 255).astype(np.uint8)))

    # 오므린 앞면: 공막 실핏줄이 다시 그려져 있어 홍채 원 안쪽만 잘라 앞면 위에 얹는다
    iris = np.asarray(load(EYE_SRC['iris']))
    r = EYE_IRIS['r']; cx, cy = EYE_IRIS['cx'], EYE_IRIS['cy']
    x0, y0 = int(round(cx)) - r - 2, int(round(cy)) - r - 2
    n = 2 * (r + 2)
    yy, xx = np.mgrid[y0:y0 + n, x0:x0 + n]
    a = np.clip(r + 0.5 - np.hypot(xx - cx, yy - cy), 0, 1)
    save('eye-iris-closed', np.dstack([iris[y0:y0 + n, x0:x0 + n], a * 255]).astype(np.uint8))

    # 덮개와 나사(tools/build_eye_cover.py가 만든 것을 그대로 옮김)
    meta = json.loads((EYE_COVER / 'cover.json').read_text(encoding='utf-8'))
    save('eye-cover', Image.open(EYE_COVER / 'cover.png').convert('RGBA'))
    for i in range(4):
        save(f'eye-screw-{i}', Image.open(EYE_COVER / f'screw-{i}.png').convert('RGBA'))

    # 모듈 낱개(9N 시트 원본 크기): 교체 부품 1번 모델
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from build_eye_open import cut_modules, darken_green
    mods = cut_modules(Image.open(GEN / EYE_PARTS_SHEET))
    for sl, idx in EYE_PART_IDX.items():
        m = mods[idx]
        save(f'eye-part-{sl}', m)
    mods2 = cut_modules(Image.open(GEN / EYE_PARTS2_SHEET))
    for sl, idx in EYE_PART_IDX.items():
        save(f'eye-part2-{sl}', mods2[idx])

    # 빈 칸 덧댐 조각: 빈 칸 그림에서 칸 자리를 그대로 잘라(모듈을 뺄 때 열린 모습 위에 덮음)
    # 가장자리는 EYE_FEATHER px 부드럽게 하고, 바탕과 바닥색이 조금 달라 보이는 사각 이음매를 없애려고 색 차이를 보정한다
    slot_rects = {}
    F = EYE_FEATHER
    for sl, (ax, ay, bx, by) in EYE_SLOTS.items():
        ax, ay, bx, by = ax - F, ay - F, bx + F, by + F                 # 조각이 칸 상자 바깥으로 F px 더 나가 부드럽게 끝난다
        area = np.zeros((941, 1672), bool); area[ay:by, ax:bx] = True
        field = _floor_field(open_rgb, empty_rgb, area)
        cx_, cy_ = np.meshgrid(np.arange(ax, bx), np.arange(ay, by))
        din = np.minimum.reduce([cx_ - ax, bx - 1 - cx_, cy_ - ay, by - 1 - cy_])
        alpha = np.clip((din + 1) / F, 0, 1)
        rgb = (empty_rgb[ay:by, ax:bx] + field[ay:by, ax:bx]).clip(0, 255)
        im = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA')
        im.save(OUT / f'eye-empty-{sl}.png')
        sizes[f'eye-empty-{sl}'] = [im.width, im.height]
        slot_rects[sl] = [ax, ay, bx, by]

    d = dict(EYE_DATA)
    models = {}
    for k, v in EYE_DATA['models'].items():                 # 모델마다 칸에 끼운 크기: 첫째 모델 그림과 같은 배율(그림 크기가 다른 둘째 모델이 찌그러지지 않게)
        iw = EYE_INSTALL[v['slot']]['w']; w0, h0 = sizes[v['img']]
        sc = iw / sizes[f"eye-part-{v['slot']}"][0]          # 첫째 모델: 칸에 끼운 폭(EYE_INSTALL)에 맞춤
        if v['img'].startswith('eye-part2-'): sc = min(sc, 1.1 * iw / w0)   # 둘째 모델: 같은 배율, 칸보다 10%를 넘게 커지지 않게
        models[k] = dict(v, w=round(w0 * sc), h=round(h0 * sc))
    d['models'] = models
    d.update(src=[1672, 941], sizes=sizes,
             iris=dict(cx=cx, cy=cy, r=r, box=[x0, y0, n, n]),                       # 오므린 앞면 조각 위치(캔버스 좌표)
             cover=dict(center=meta['center'], radius=meta['radius'], box=meta['box']),
             screws=meta['screws'],                                                   # [{cx, cy, r}] 12·3·6·9시 순서, 십자 나사
             slotRects=slot_rects,                                                    # 빈 칸 덧댐 조각의 캔버스 좌표(바탕에 구워진 조리개·모터·단자만)
             baked=list(EYE_SLOTS), overlayOnly=['lens'],                             # lens는 바탕에 없어 부품 그림으로만 보인다
             lensBase=dict(EYE_LENS),
             shadow=dict(dx=4, dy=5, alpha=0.5, color=[12, 14, 24]),                  # 부품 밑 단단한 그림자(번짐 없음, CSS drop-shadow(4px 5px 0 rgba(12,14,24,.5)))
             install={k: dict(v) for k, v in EYE_INSTALL.items()})
    print('의안', len(sizes), '개 그림')
    return d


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

    eye = build_eye()
    data = dict(src=[1672, 941], plate=PLATE, screws=SCREWS, screwR=SCREW_R, slots=SLOTS, sizes=sizes, coverPoly=guide_poly(), eye=eye)   # 덮개 누르는 범위(file://에서도 되게 좌표로)
    (OUT / 'data.js').write_text('window.RV3 = ' + json.dumps(data) + ';\n')
    print('ok', OUT)


def eye_only():
    """의안 재료만 다시 만들고, 이미 있는 data.js에는 eye 블록만 바꿔 넣는다(팔 산출물은 그대로)."""
    p = OUT / 'data.js'
    data = json.loads(p.read_text().split('=', 1)[1].rsplit(';', 1)[0])
    data['eye'] = build_eye()
    p.write_text('window.RV3 = ' + json.dumps(data) + ';\n')
    print('ok(의안만)', p)


if __name__ == '__main__':
    eye_only() if '--eye-only' in sys.argv else main()
