"""마젠타 배경 누끼와 제미나이 워터마크(별) 제거. 크기는 바꾸지 않는다.

사용: python cutout.py <원본 폴더> <결과 폴더>
  - 2A-*, 2B-* (마젠타 배경 스프라이트): 배경을 투명하게 만들고 오른쪽 아래 별을 지운다.
  - 2C-* (작업대 배경 장면): 별만 주변 질감으로 덮어 지운다.
원본은 건드리지 않는다. 필요한 것: pillow, numpy, scipy.

배경색은 그림마다 조금씩 달라서(#E010C8 ~ #FF00FF) 한 색으로 자르지 않고 아래 세 가지를 합친다.
  1) 테두리에서 고른 배경색과 가까운 색
  2) 분홍/보라 기운이 센 색 (R-G, B-G가 모두 큼). 청록, 노랑, 회색 물체에는 해당하지 않는다.
  3) 배경과 맞닿은 2픽셀 안의 보랏빛 번짐
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi


def sprite(src, dst):
    a = np.asarray(Image.open(src).convert('RGB')).astype(np.int16)
    H, W, _ = a.shape
    strip = np.concatenate([a[:20].reshape(-1, 3), a[-20:].reshape(-1, 3),
                            a[:, :20].reshape(-1, 3), a[:, -20:].reshape(-1, 3)])
    bg = np.median(strip, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(2))
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    strong = (R - G > 100) & (B - G > 80)                 # 분홍, 마젠타
    lab, _ = ndi.label(dist < 70)                         # 테두리와 이어진 배경색 영역
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgmask = np.isin(lab, list(edge)) | strong | (dist < 35)
    # 배경과 맞닿은 번짐(보랏빛)
    tint = ((R - G > 40) & (B - G > 25)) | ((R - G > 12) & (B - G > 12) & (R > 160))   # 보랏빛과 옅은 분홍 번짐
    for _ in range(3):
        bgmask |= ndi.binary_dilation(bgmask, iterations=2) & tint
    obj = ~bgmask
    # 오른쪽 아래 모서리에 있는 덩어리(워터마크)와 아주 작은 점 잡티 제거
    lab2, n = ndi.label(obj)
    ys, xs = np.mgrid[0:H, 0:W]
    corner = (xs > 0.80 * W) & (ys > 0.80 * H)
    sizes = ndi.sum(obj, lab2, index=np.arange(1, n + 1))
    for i in range(1, n + 1):
        comp = lab2 == i
        if sizes[i - 1] < 300 or (comp & ~corner).sum() == 0:
            obj[comp] = False
    out = np.dstack([np.clip(a, 0, 255).astype(np.uint8), (obj * 255).astype(np.uint8)])
    Image.fromarray(out, 'RGBA').save(dst)
    return int(obj.sum()), n


def scene(src, dst):
    a = np.asarray(Image.open(src).convert('RGB')).astype(np.int16)
    H, W, _ = a.shape
    y0, x0 = int(H * 0.75), int(W * 0.88)
    reg = a[y0:, x0:]
    sat = reg.max(2) - reg.min(2)
    star = (reg.mean(2) > 100) & (sat < 50)                # 밝고 색이 없는 회색 별
    mask = np.zeros((H, W), bool)
    mask[y0:, x0:] = ndi.binary_dilation(star, iterations=14)   # 반투명한 가장자리까지 덮는다
    # 가장 가까운 별 밖 픽셀로 채운다. 가로 띠(작업대 앞 모서리)가 같은 행의 좌우 픽셀로 이어진다.
    idx = ndi.distance_transform_edt(mask, return_distances=False, return_indices=True)
    a = a[tuple(idx)]
    Image.fromarray(a.astype(np.uint8), 'RGB').save(dst)
    return int(mask.sum()), 0


if __name__ == '__main__':
    inp, outp = Path(sys.argv[1]), Path(sys.argv[2])
    outp.mkdir(parents=True, exist_ok=True)
    for f in sorted(list(inp.glob('2*.png')) + list(inp.glob('3*.png'))):
        fn = scene if f.name.startswith('2C') else sprite
        print(f.name, fn(f, outp / f.name))
