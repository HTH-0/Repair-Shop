"""본게임 그림을 월드 해상도(480x270, 점 하나 = 1px)로 만든다. 결과는 game/img/.

사용: art 폴더에서 `python tools/build_world.py`  (필요한 것: pillow, numpy)

원칙(2026-11-18 결정): 월드는 480x270이고 화면에는 정수배로만 키운다. 모든 그림을 이 격자로 줄여서
재료마다 다르던 점 크기를 하나로 맞춘다. 줄일 때는 넓이 평균(BOX)을 쓰고, 투명도는 0 또는 255로 자른다.

- shop.png      실제 배경 1A(가게 안). 창 구멍(마젠타)은 투명하게, 오른쪽 아래 Gemini 반짝이는 지운다.
                기준 화면 0A는 목표 그림이라 재료로 쓰지 않는다(art-spec). 카운터 물건, 서랍장, 손님은 따로 뽑아 얹는다.
- view.png      창밖 풍경 1C(전체를 깔고 가게 그림의 창 구멍으로 보인다).
- ledge.png     창 바닥 선반 1D.
- terminal.png  벽 단말기(1L-terminal-03).   slip.png  감열지(1M-slip-short).   crt.png  CRT(4F-crt-03).  bell.png, recorder.png(4G).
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
    im = Image.open(ART / 'generated/1D-ledge-01.png').convert('RGBA')   # 옛 장면 시험(11-17, 폐기)과 같은 비율: 화면 폭의 약 54%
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


# 방의 빛: 1A에서 물건이 놓이는 벽 주변의 평균색. 물건 그림을 이 빛 쪽으로 당겨 붙여 넣은 티를 줄인다.
ROOM = np.array([37, 51, 70])


def fit_room(im, amount=0.6, keep=None):
    """물건 그림의 색을 방의 빛(ROOM) 쪽으로 채널별로 당긴다. 밝고 진한 빛(표시등, 화면 빛)과 keep 상자 안은 그대로 둔다."""
    a = np.asarray(im).astype(float)
    m = a[..., 3] > 0
    gain = 1 + amount * (ROOM / a[m][:, :3].mean(0) - 1)
    rgb = a[..., :3]
    mx, mn = rgb.max(2), rgb.min(2)
    glow = (mx > 150) & (mx - mn > 80)                  # 표시등처럼 밝고 채도 높은 점
    out = np.clip(rgb * gain, 0, 255)
    keepm = glow.copy()
    if keep:
        x0, y0, x1, y1 = keep; keepm[y0:y1, x0:x1] = True
    out[keepm] = rgb[keepm]
    return Image.fromarray(np.dstack([out, a[..., 3]]).astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = {
        'shop.png': shop(),
        'view.png': view(),
        'ledge.png': ledge(),
        # 벽 단말기 3차(11-18 채택, 색 판정 통과). 폭 105px(배치 C의 자리).
        'terminal.png': sprite(ART / 'processed/1L-terminal-03.png', 105 / 1007),
        # 감열지 그림의 점은 약 8px → 폭 47px(점 약 1.1px).
        'slip.png': sprite(ART / 'processed/1M-slip-short.png', 47 / 336),
        # 카운터 물건. 크기는 기준 화면 0A의 같은 물건 비율. 색은 그림 단계에서 판정 통과(색 보정 없음).
        'crt.png': sprite(ART / 'processed/4F-crt-03.png', 68 / 752),
        'bell.png': sprite(ART / 'processed/4G-bell.png', 20 / 396),
        'recorder.png': sprite(ART / 'processed/4G-recorder.png', 28 / 570),
    }
    for name, im in jobs.items():
        im.save(OUT / name)
        print(name, im.size)
