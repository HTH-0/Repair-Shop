"""본게임 그림을 월드 해상도(480x270, 점 하나 = 1px)로 만든다. 결과는 game/img/.

사용: art 폴더에서 `python tools/build_world.py`  (필요한 것: pillow, numpy)

원칙(2026-11-18 결정): 월드는 480x270이고 화면에는 정수배로만 키운다. 모든 그림을 이 격자로 줄여서
재료마다 다르던 점 크기를 하나로 맞춘다. 줄일 때는 넓이 평균(BOX)을 쓰고, 투명도는 0 또는 255로 자른다.

- shop.png      실제 배경 1A(가게 안). 창 구멍(마젠타)은 투명하게, 오른쪽 아래 Gemini 반짝이는 지운다.
                기준 화면 0A는 목표 그림이라 재료로 쓰지 않는다(art-spec). 카운터 물건, 서랍장, 손님은 따로 뽑아 얹는다.
- view.png      창밖 풍경 1C(전체를 깔고 가게 그림의 창 구멍으로 보인다).
- ledge.png     창 바닥 선반 1D.
- terminal.png  벽 단말기(1L).   slip.png  감열지(1M-slip-short).
좌표는 game/js/stage.js의 W 상수와 맞춘다.
"""
from pathlib import Path
import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parent.parent
OUT = ART.parent / 'game' / 'img'
W, H = 480, 270


def shrink(im, size):
    """넓이 평균으로 줄이고 투명도를 0/255로 자른다(가장자리 반투명 없음)."""
    im = im.convert('RGBA').resize(size, Image.BOX)
    a = np.asarray(im).copy()
    a[..., 3] = np.where(a[..., 3] >= 128, 255, 0)
    return Image.fromarray(a, 'RGBA')


def shop():
    im = Image.open(ART / 'generated/1A-shop-05.png').convert('RGBA')
    a = np.asarray(im).copy()
    R, G, B = (a[..., i].astype(int) for i in range(3))
    a[(R > 170) & (B > 170) & (G < 90), 3] = 0          # 창 구멍(마젠타)
    im = Image.fromarray(a, 'RGBA')
    # 오른쪽 아래 Gemini 반짝이(원본 약 2560,1360~2752,1536): 바로 왼쪽의 어두운 바닥으로 덮는다
    im.paste(im.crop((2360, 1360, 2552, 1536)), (2560, 1360))
    return shrink(im, (W, H))


def view():
    return shrink(Image.open(ART / 'generated/1C-view-04.png'), (W, H))


def ledge():
    im = Image.open(ART / 'generated/1D-ledge-01.png').convert('RGBA')   # 장면 시험(scene-test)과 같은 비율: 화면 폭의 약 54%
    a = np.asarray(im).copy()
    R, G, B = (a[..., i].astype(int) for i in range(3))
    a[(R > 170) & (B > 170) & (G < 110), 3] = 0          # 마젠타 배경
    # 가장 큰 덩어리(선반)만 남긴다: 오른쪽 아래 분홍 별(Gemini 흔적) 같은 작은 조각을 지운다
    from scipy import ndimage as ndi
    lab, n = ndi.label(a[..., 3] > 0)
    if n > 1:
        sizes = ndi.sum(a[..., 3] > 0, lab, range(1, n + 1))
        a[lab != (sizes.argmax() + 1), 3] = 0
    im = Image.fromarray(a, 'RGBA')
    return shrink(im, (258, round(im.height * 258 / im.width)))


def sprite(path, scale):
    im = Image.open(path)
    return shrink(im, (round(im.width * scale), round(im.height * scale)))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = {
        'shop.png': shop(),
        'view.png': view(),
        'ledge.png': ledge(),
        # 단말기 그림의 점은 약 10.5px → 1/10.5배면 월드 점 1px. 폭 105px.
        'terminal.png': sprite(ART / 'processed/1L-terminal.png', 105 / 1150),
        # 감열지 그림의 점은 약 8px → 폭 47px(점 약 1.1px).
        'slip.png': sprite(ART / 'processed/1M-slip-short.png', 47 / 336),
    }
    for name, im in jobs.items():
        im.save(OUT / name)
        print(name, im.size)
