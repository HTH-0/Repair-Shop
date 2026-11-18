"""본게임 그림을 월드 해상도(480x270, 점 하나 = 1px)로 만든다. 결과는 game/img/.

사용: art 폴더에서 `python tools/build_world.py`  (필요한 것: pillow, numpy, scipy)

원칙: 월드는 480x270이고 화면에는 정수배로만 키운다. 모든 그림을 이 격자로 줄여서 재료마다 다르던 점 크기를
하나로 맞춘다. 줄일 때는 넓이 평균(BOX)을 쓰고, 투명도는 0 또는 255로 자른다.

톤앤매너 v2(11-18, art-spec 0절). 기준 화면 0B는 목표 그림이라 재료로 쓰지 않고, 층마다 따로 뽑은 그림을 쓴다(요청서 8-14, 8-15).
- shop.png      빈 가게 껍데기 5A-shell-02(1672x941 → 480x270). 창 구멍(마젠타)은 투명. 창 바닥은 카운터 윗면과 한 면.
- view.png      창밖 풍경. v2 창밖은 나중에 따로 만든다. 그때까지 옛 1C를 쓴다.
- 물건          5B-* 그림에서 누끼(cutout_ui의 load, defringe, pieces) → 폭을 정해 줄인다. 폭은 아래 SIZES.
                점 비율과 글자 시험으로 정한 폭이다(판정 기록은 요청서 8-15).
- slip.png      감열지. v2로 다시 뽑기 전까지 옛 1M-slip-short.
마지막에 화면 유리, 표시등 같은 코드용 좌표를 찍는다. 이 값과 크기는 game/js/stage.js의 W 상수에 옮긴다.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parent.parent
OUT = ART.parent / 'game' / 'img'
GEN = ART / 'generated'
W, H = 480, 270
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cutout_ui import load, defringe, pieces   # noqa: E402


def shrink(im, size):
    """넓이 평균으로 줄이고 투명도를 0/255로 자른다(가장자리 반투명 없음)."""
    im = im.convert('RGBA').resize(size, Image.BOX)
    a = np.asarray(im).copy()
    a[..., 3] = np.where(a[..., 3] >= 128, 255, 0)
    return Image.fromarray(a)


def to_width(im, w):
    return shrink(im, (w, max(1, round(im.height * w / im.width))))


def shop():
    """창 구멍(마젠타)만 투명하게. 가장자리가 벽이라 load()의 '테두리 색 = 배경' 규칙은 쓰지 않는다."""
    a = np.asarray(Image.open(GEN / '5A-shell-02.png').convert('RGBA')).copy()
    R, G, B = (a[..., i].astype(int) for i in range(3))
    a[(R > 170) & (B > 170) & (G < 90), 3] = 0
    return shrink(Image.fromarray(a), (W, H))


def view():
    return shrink(Image.open(GEN / '1C-view-04.png'), (W, H))


def cut(name):
    """한 장에서 물건 조각들을 왼쪽부터 순서대로 꺼낸다(마젠타 누끼, 가장자리 분홍 정리)."""
    a, obj = load(GEN / name)
    items = pieces(a, defringe(a, obj))
    items.sort(key=lambda t: t[1][0])
    return [im for im, _ in items]


# 월드 폭(px). 근거: 0B-02a에서 보이는 크기(1672폭 → 480폭은 ÷3.483)와 판정(요청서 8-15).
SIZES = {
    'terminal': 116,   # 글자 시험: 상태 3줄이 여백 있게 들어가는 폭(105면 양끝이 붙음)
    'crt': 68,
    'dev-l': 40, 'dev-r': 28,
    'lamp': 50,
    'bell': 22,
    'recorder': 38,    # 28이면 버튼·스피커가 뭉개짐, 약 40이면 읽힘
    'toolbox': 42, 'book': 43,
    'case': 62,
    'drawer': 38,      # 서랍 칸 폭. 높이는 그림 비율(약 10)
}


def box_of(mask):
    """가장 큰 덩어리의 상자 [x, y, w, h]."""
    from scipy import ndimage as ndi
    lab, n = ndi.label(mask)
    if n == 0:
        return None
    sizes = ndi.sum(mask, lab, range(1, n + 1))
    ys, xs = np.where(lab == sizes.argmax() + 1)
    return [int(xs.min()), int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)] if len(xs) else None


def report(name, im):
    a = np.asarray(im).astype(int); R, G, B, A = (a[..., i] for i in range(4)); op = A > 0
    extra = ''
    if name == 'terminal.png':       # 화면 유리: 어두운 호박·갈색
        extra = ' 화면 ' + str(box_of(op & (R - B > 25) & (R < 115) & (R > 45)))
    if name == 'crt.png':            # 화면 유리: 어두운 초록
        extra = ' 화면 ' + str(box_of(op & (G > R + 8) & (G < 140)))
    if name == 'recorder.png':       # 빨간 불
        extra = ' 빨간 불 ' + str(box_of(op & (R > 150) & (G < 90) & (B < 90)))
    if name == 'lamp.png':           # 전구(밝은 노랑)
        extra = ' 전구 ' + str(box_of(op & (R > 200) & (G > 180) & (B < 150)))
    print(f'{name:18s} {im.size}{extra}')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    dev_l, dev_r = cut('5B-devices-01.png')
    bell, _old_rec = cut('5B-bell-recorder-01.png')     # 1차 녹음기는 정사각형이라 버림(8-15)
    tool, book = cut('5B-toolbox-book-01.png')
    closed, opened, locked, slot = cut('5B-drawers-02a.png')
    k = SIZES['drawer'] / closed.width                  # 서랍 넷은 같은 배율(열린 서랍은 위로 조금 더 높다)
    jobs = {
        'shop.png': shop(),
        'view.png': view(),
        'terminal.png': to_width(cut('5B-terminal-03.png')[0], SIZES['terminal']),
        'crt.png': to_width(cut('5B-crt-01.png')[0], SIZES['crt']),
        'dev-l.png': to_width(dev_l, SIZES['dev-l']),
        'dev-r.png': to_width(dev_r, SIZES['dev-r']),
        'lamp.png': to_width(cut('5B-lamp-01.png')[0], SIZES['lamp']),
        'bell.png': to_width(bell, SIZES['bell']),
        'recorder.png': to_width(cut('5B-recorder-02.png')[0], SIZES['recorder']),
        'toolbox.png': to_width(tool, SIZES['toolbox']),
        'book.png': to_width(book, SIZES['book']),
        'case.png': to_width(cut('5B-license-case-01.png')[0], SIZES['case']),
        'drawer-closed.png': shrink(closed, (round(closed.width * k), round(closed.height * k))),
        'drawer-open.png': shrink(opened, (round(opened.width * k), round(opened.height * k))),
        'drawer-locked.png': shrink(locked, (round(locked.width * k), round(locked.height * k))),
        'drawer-slot.png': shrink(slot, (round(slot.width * k), round(slot.height * k))),
        'slip.png': to_width(Image.open(ART / 'processed/1M-slip-short.png'), 47),
    }
    for name, im in jobs.items():
        im.save(OUT / name)
        report(name, im)
