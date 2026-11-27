"""패치 방식 부착물(11-27): 원본 팔을 잘라 준 그림(layouts/patch-*.png)에 이미지 AI가 부착물을 그려 넣은 결과를 받아,
원본에 맞춰 정렬하고 바뀐 곳(부착물과 그 그림자)만 뽑아 투명 PNG로 만든다. 게임은 이것을 팔 그림 좌표 그대로 얹는다.
  python build_patch.py <부착물 id> <받은 그림> <원본 자른 그림> <자른 위치 x> <자른 위치 y> [영역: cx,cy,r;cx,cy,r... (자른 그림 좌표)]
  영역은 원 'cx,cy,r' 또는 사각형 'r:x0,y0,x1,y1'을 ;로 잇는다.
  예: python build_patch.py cap 9Z-patch-cap-01.png patch-hand-01.png 0 140 "178,194,80;56,276,80;50,366,80;92,464,80;288,578,80"
흐름: ① 크기·위치 찾기(마스크 겹침 최대, 크기 탐색 + 위상 상관) ② 차이 마스크(색 거리) ∩ 영역 ③ 구멍 메우기·넓히기 ④ 가장자리 4px 부드럽게
⑤ 영역 테두리 색으로 밝기 보정(채널별 이득) ⑥ prototype/v3/attach/<id>.png + meta.js에 { patch: [x, y, w, h] } 기록.
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ART = Path(__file__).resolve().parent.parent
OUT = ART.parent / 'prototype' / 'v3' / 'attach'


def bgmask(a): return ~((a[..., 1] < 60) & (a[..., 0] > 180) & (a[..., 2] > 180))   # 마젠타가 아닌 곳


def align(orig, edited):
    h, w = orig.shape[:2]; M0 = bgmask(orig); best = None; S = max(h, w) + 140
    base = w / edited.width
    for s in np.arange(base * 0.94, base * 1.06, base * 0.004):
        n = (round(edited.width * s), round(edited.height * s)); e = np.asarray(edited.resize(n, Image.BILINEAR)).astype(np.float32); M1 = bgmask(e)
        A = np.zeros((S, S)); B = np.zeros((S, S)); A[:h, :w] = M0; B[:n[1], :n[0]] = M1
        F = np.fft.ifft2(np.fft.fft2(A) * np.conj(np.fft.fft2(B))).real; dy, dx = np.unravel_index(F.argmax(), F.shape)
        dy = dy if dy < S // 2 else dy - S; dx = dx if dx < S // 2 else dx - S
        Bs = np.roll(np.roll(B, dy, 0), dx, 1)[:h, :w] > 0; iou = (M0 & Bs).sum() / (M0 | Bs).sum()
        if best is None or iou > best[0]: best = (iou, s, dy, dx, n)
    iou, s, dy, dx, n = best
    e = np.asarray(edited.resize(n, Image.LANCZOS)).astype(np.float32); out = np.zeros((h, w, 3), np.float32); out[..., 0] = 255; out[..., 2] = 255
    ys, xs = slice(max(0, dy), min(h, dy + n[1])), slice(max(0, dx), min(w, dx + n[0]))
    out[ys, xs] = e[ys.start - dy:ys.stop - dy, xs.start - dx:xs.stop - dx]
    print(f'정렬: 겹침 {iou:.3f}, 배율 {s:.4f}, 이동 ({dx}, {dy})'); return out


def main():
    cid, edited_n, orig_n, ox, oy = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
    regions = [r for r in sys.argv[6].split(';')] if len(sys.argv) > 6 else None   # 원 'cx,cy,r' 또는 사각형 'r:x0,y0,x1,y1'(자른 그림 좌표)
    orig = np.asarray(Image.open(ART / 'layouts' / orig_n).convert('RGB')).astype(np.float32)
    edited = Image.open(ART / 'generated' / edited_n).convert('RGB')
    e = align(orig, edited); h, w = orig.shape[:2]
    diff = np.sqrt(((e - orig) ** 2).sum(2)); onlyE = bgmask(e) & ~bgmask(orig)
    m = (diff > 70) | onlyE
    if regions:
        yy, xx = np.mgrid[:h, :w]; zone = np.zeros((h, w), bool)
        for rg in regions:
            if rg.startswith('r:'): x0, y0, x1, y1 = map(float, rg[2:].split(',')); zone |= (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)
            else: cx, cy, r = map(float, rg.split(',')); zone |= (xx - cx) ** 2 + (yy - cy) ** 2 < r * r
        m &= zone
    m = ndi.binary_opening(m, iterations=1); m = ndi.binary_closing(m, iterations=6); m = ndi.binary_fill_holes(m); m = ndi.binary_dilation(m, iterations=4)
    if regions: m &= zone
    # 패치 경계(원본 팔과 만나는 곳)는 부드럽게, 바탕과 만나는 가장자리는 마젠타 섞인 정도만큼 투명하게(마젠타 기운도 걷어 냄)
    soft = ndi.gaussian_filter(m.astype(np.float32), 1.6); soft = np.where(m, np.clip(soft * 1.6, 0, 1), 0)
    solid = ~bgmask(e); near = ndi.binary_dilation(solid, iterations=2) & ~solid
    t = np.where(near, np.clip((np.minimum(e[..., 0], e[..., 2]) - e[..., 1]) / 255.0, 0, 1), 0); t = np.where(t < 0.08, 0, np.minimum(t, 0.96))
    e = np.where((t > 0)[..., None], np.clip((e - t[..., None] * np.array([255, 0, 255], np.float32)) / (1 - t[..., None]), 0, 255), e)
    soft = soft * np.where(solid, 0, 1 - t)
    # 밝기 보정: 마스크 바로 바깥 띠(원본 팔이 그대로인 곳)에서 채널별 이득을 구해 받은 그림을 원본 쪽으로
    ring = ndi.binary_dilation(m, iterations=10) & ~ndi.binary_dilation(m, iterations=3) & bgmask(orig) & bgmask(e)
    gain = np.array([np.median(orig[..., c][ring]) / max(1, np.median(e[..., c][ring])) for c in range(3)]) if ring.sum() > 200 else np.ones(3)
    gain = np.clip(gain, 0.85, 1.15); e = np.clip(e * gain, 0, 255); print('밝기 이득', np.round(gain, 3), '패치 픽셀', int(m.sum()))
    ys, xs = np.where(soft > 0); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    piece = np.dstack([e[y0:y1, x0:x1], soft[y0:y1, x0:x1] * 255]).astype(np.uint8)
    OUT.mkdir(parents=True, exist_ok=True); Image.fromarray(piece, 'RGBA').save(OUT / f'{cid}.png')
    mp = OUT / 'meta.js'; meta = {}
    if mp.exists(): t = mp.read_text(encoding='utf-8'); meta = json.loads(t[t.index('{'):t.rindex('}') + 1])
    meta[cid] = {'w': int(x1 - x0), 'h': int(y1 - y0), 'patch': [int(ox + x0), int(oy + y0), int(x1 - x0), int(y1 - y0)], 'src': Path(edited_n).stem}
    mp.write_text('window.ATTACH_IMG = ' + json.dumps(meta, ensure_ascii=False) + ';\n', encoding='utf-8')
    print(cid, '팔 좌표', meta[cid]['patch'])


if __name__ == '__main__':
    main()
