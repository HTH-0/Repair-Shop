"""UI 시트와 물건(1E~1M, 2D, 4F) 누끼와 조각 나누기. 크기는 바꾸지 않는다.

사용: python cutout_ui.py <원본 폴더(generated)> <결과 폴더(processed)>

cutout.py와 다른 점: 분홍 계열을 통째로 지우지 않는다. 누름 버튼의 분홍 테두리(#F828E2)가 배경 마젠타(#F506FA)와
색 차이가 약 40이라서, 배경색에서 가까운 색(차이 22 이하)만 투명하게 한다. 배경 노이즈는 표준편차 1.4 정도라 안전하다.
그다음 이어진 덩어리(작은 먼지는 버림)를 나눠서 시트마다 정해 둔 이름으로 저장한다.
필요한 것: pillow, numpy, scipy.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

THRESH = 22      # 배경색과의 거리가 이 이하이면 배경
MIN_AREA = 400   # 이보다 작은 덩어리는 먼지로 보고 버린다


def load(src):
    a = np.asarray(Image.open(src).convert('RGB')).astype(np.int16)
    strip = np.concatenate([a[:20].reshape(-1, 3), a[-20:].reshape(-1, 3),
                            a[:, :20].reshape(-1, 3), a[:, -20:].reshape(-1, 3)])
    bg = np.median(strip, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(2))
    # 배경색이 그림 안에서 지역마다 조금 달라서(예: #EF0CE7) 거리 22만으로는 가장자리에 마젠타가 남는다.
    # 배경은 초록이 아주 낮은 마젠타(G<20). 누름 버튼의 분홍 테두리는 G가 25 이상이라 이 규칙에 걸리지 않는다.
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    key_like = (G < 20) & (R > 200) & (B > 200)
    return a, (dist > THRESH) & ~key_like


def defringe(a, obj, reach=4):
    """배경에서 reach 픽셀 안에 있는 분홍 계열 픽셀(R-G, B-G가 큼)을 지운다. 배경과 물체 색이 섞인 가장자리 잔여물.
    분홍이 정당하게 쓰이는 조각(누름 버튼의 테두리)에는 쓰지 않는다."""
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    tint = ((R - G) > 120) & ((B - G) > 100)
    near = ndi.binary_dilation(~obj, iterations=reach)
    return obj & ~(near & tint)


def pieces(a, obj, dilate=6):
    """이어진 덩어리를 위에서 아래, 왼쪽에서 오른쪽 순서로 (이미지, 박스) 목록으로 돌려준다."""
    grown = ndi.binary_dilation(obj, iterations=dilate)   # 가까운 조각(윤곽 틈)을 한 덩어리로 묶는다
    lab, n = ndi.label(grown)
    items = []
    for i in range(1, n + 1):
        m = (lab == i) & obj
        if m.sum() < MIN_AREA:
            continue
        ys, xs = np.where(m)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        rgba = np.dstack([np.clip(a, 0, 255).astype(np.uint8), (m * 255).astype(np.uint8)])
        items.append((Image.fromarray(rgba, 'RGBA').crop((x0, y0, x1, y1)), (x0, y0, x1, y1)))
    # 행 순서: 세로 중심이 비슷하면 같은 줄로 본다
    items.sort(key=lambda t: ((t[1][1] + t[1][3]) // 2 // 250, t[1][0]))
    return items


def pad_same(imgs, anchor='center'):
    """여러 그림을 같은 크기의 칸에 가운데로 맞춘다(상태 버튼처럼 바꿔 끼우는 것)."""
    W = max(i.width for i in imgs)
    H = max(i.height for i in imgs)
    out = []
    for im in imgs:
        c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        y = H - im.height if anchor == 'bottom' else (H - im.height) // 2   # 서랍은 아래 가장자리를 맞춘다
        c.paste(im, ((W - im.width) // 2, y))
        out.append(c)
    return out


SHEETS = {
    '1E-uipanel-01.png': ['1E-uipanel'],
    '1F-icons-01.png': ['1F-icon-calendar', '1F-icon-house', '1F-icon-coins', '1F-icon-star', '1F-icon-warning'],
    '1G-bubble-01.png': ['1G-bubble-body', '1G-bubble-tail-left', '1G-bubble-tail-right'],
    '1H-buttons-01.png': ['1H-button-normal', '1H-button-pressed', '1H-button-disabled'],
    '1I-window-01.png': ['1I-window'],
    '1J-log-01.png': ['1J-log-customer', '1J-log-player', '1J-pin'],
    '1K-tags-01.png': ['1K-nametag', '1K-banner-info', '1K-banner-alert'],
    '2D-drawer-01.png': ['2D-drawer-empty', '2D-drawer-selected', '2D-drawer-locked', '2D-drawer-stocked', '2D-count-badge'],
    '1L-terminal-03.png': ['1L-terminal-03'],                                # 시안 C 벽 단말기 3차(11-18 채택)
    '1M-slip-02.png': ['1M-slip-short', '1M-slip-medium', '1M-slip-long'],  # 시안 C 감열지(11-18)
    '4F-crt-01.png': ['4F-crt'],                                             # 카운터 물건 CRT(11-18)
}
# 같은 크기 칸에 맞출 조각의 번호(바꿔 끼우는 쌍). 시트에 없으면 맞추지 않는다.
PAD = {'1H-buttons-01.png': [0, 1, 2], '1J-log-01.png': [0, 1], '1K-tags-01.png': [1, 2], '2D-drawer-01.png': [0, 1, 2, 3]}
ANCHOR = {'2D-drawer-01.png': 'bottom'}

if __name__ == '__main__':
    inp, outp = Path(sys.argv[1]), Path(sys.argv[2])
    outp.mkdir(parents=True, exist_ok=True)
    for sheet, names in SHEETS.items():
        a, obj = load(inp / sheet)
        items = pieces(a, defringe(a, obj))
        if sheet.startswith('1H'):   # 누름 버튼(가운데)만 분홍 테두리를 살린다
            loose = pieces(a, obj)
            if len(loose) == len(items) == 3:
                items[1] = loose[1]
        imgs = [t[0] for t in items]
        if len(imgs) != len(names):
            print('!!', sheet, f'조각 {len(imgs)}개(기대 {len(names)}개):', [t[1] for t in items])
            continue
        if sheet in PAD:
            idx = PAD[sheet]
            padded = pad_same([imgs[i] for i in idx], ANCHOR.get(sheet, 'center'))
            for i, p_ in zip(idx, padded):
                imgs[i] = p_
        for name, im in zip(names, imgs):
            im.save(outp / f'{name}.png')
            print(sheet, '->', f'{name}.png', im.size)
