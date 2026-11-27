"""받은 부착물 그림(마젠타 바탕, 설계도 칸 순서대로)을 잘라 prototype/v3/attach/<id>.png와 meta.js로 만든다(11-27).
  python build_attach.py [긴 그림] [작은 그림] [하위 자리 그림]   (기본 generated/9Z-attach-long-01.png, 9Z-attach-small-01.png, 9Z-attach-sub-01.png)
덩어리(가까운 조각은 붙여서)마다 가장 가까운 설계도 칸에 배정해 모아 자른다(받은 그림이 칸 밖으로 크게 나와도 된다).
바탕 판정은 엄격하게(G<24): 분홍 네온관(249,41,195)이 바탕으로 지워지지 않게. 둘레 2px만 반투명(key_magenta와 같은 방식). 없는 그림은 건너뛴다(게임은 임시 도형을 쓴다).
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from make_attach_guide import SHEETS

ART = Path(__file__).resolve().parent.parent
OUT = ART.parent / 'prototype' / 'v3' / 'attach'
SRC = {'attach-guide-01': sys.argv[1] if len(sys.argv) > 1 else '9Z-attach-long-01.png',
       'attach-guide-02': sys.argv[2] if len(sys.argv) > 2 else '9Z-attach-small-01.png',
       'attach-guide-03': sys.argv[3] if len(sys.argv) > 3 else '9Z-attach-sub-01.png'}
MERGE = 8         # 이만큼 떨어진 조각(안테나, 호스)은 한 부착물로 본다


def key(img):
    a = np.asarray(img).astype(np.float32); R, G, B = a[..., 0], a[..., 1], a[..., 2]
    solid = (G < 24) & (R > 200) & (B > 200)
    near = ndi.binary_dilation(solid, iterations=2) & ~solid
    t = np.where(near, np.clip((np.minimum(R, B) - G) / 255.0, 0, 1), 0); t = np.where(t < 0.08, 0, np.minimum(t, 0.96))
    alpha = np.where(solid, 0.0, 1 - t); tt = t[..., None]; mag = np.array([255, 0, 255], np.float32)
    fg = np.where((t > 0)[..., None], np.clip((a - tt * mag) / (1 - tt), 0, 255), a)
    return fg.astype(np.uint8), (alpha * 255).astype(np.uint8)
MAXW = 520        # (마무리 전) 자른 직후 크기 한도
K = 0.84          # 수리 화면에서 팔 그림의 배율(repair-v3.html의 K)
NAVY = np.array([27, 34, 48], np.float32)   # 의수 외곽선 색(약 #1B2230)


def spots_of_items():
    """v3/attach.js에서 부착 자리 사각형과 '그림 이름 → 자리'를 읽는다(자리 크기에 맞춰 미리 줄이려고)."""
    import re
    t = (ART.parent / 'prototype' / 'v3' / 'attach.js').read_text(encoding='utf-8')
    spots = {m.group(1): [int(v) for v in m.group(2).split(',')] for m in re.finditer(r"(\w+):\s*\{ name: '[^']*',\s*rect: \[([\d,\s]+)\]", t)}
    img_spot = {}
    for m in re.finditer(r"\{ id: '(\w+)',(?:\s*img: '(\w+)',)?.*?spot: '(\w+)'", t):
        img_spot.setdefault(m.group(2) or m.group(1), m.group(3))
    return spots, img_spot


def arm_chrome():
    """의수 크롬의 기준색: 닫힌 팔 그림에서 채도가 낮고 밝은 픽셀의 중앙값."""
    a = np.asarray(Image.open(ART / 'layouts' / 'arm-closed-magenta.png').convert('RGB')).astype(np.float32)
    mx, mn = a.max(2), a.min(2); sat = (mx - mn) / np.maximum(mx, 1)
    m = (sat < 0.18) & (mx > 110) & (mx < 235); return np.median(a[m], axis=0)


def finish(piece, box, ref):
    """① 게임에서 보이는 크기로 줄이기(자리 사각형 × K 안에 맞춤) ② 그 크기에서 바깥 외곽선 약 2px을 의수 남색으로 다시 그림
    ③ 채도 낮은 금속은 의수 크롬 기준색 쪽으로(채널별 이득), 채도 높은 색(렌즈·네온)은 채도를 25% 낮춤."""
    bw, bh = (box[2] - box[0]) * K, (box[3] - box[1]) * K; s = min(bw / piece.width, bh / piece.height)
    piece = piece.resize((max(1, round(piece.width * s)), max(1, round(piece.height * s))), Image.LANCZOS)
    a = np.asarray(piece).astype(np.float32); rgb, al = a[..., :3], a[..., 3]
    mx, mn = rgb.max(2), rgb.min(2); sat = (mx - mn) / np.maximum(mx, 1); body = al > 128
    low = body & (sat < 0.25) & (mx > 70)
    if low.sum() > 30:
        gain = np.clip(ref / np.maximum(np.median(rgb[low], axis=0), 1), 0.8, 1.25); w = np.clip(1 - sat / 0.25, 0, 1)[..., None] * low[..., None]
        rgb = rgb * (1 - w) + np.clip(rgb * gain, 0, 255) * w
    hi = body & (sat > 0.45)
    if hi.any(): g = rgb.mean(2, keepdims=True); rgb = np.where(hi[..., None], g + (rgb - g) * 0.75, rgb)
    pad = 3; P = np.zeros((a.shape[0] + 2 * pad, a.shape[1] + 2 * pad, 4), np.float32); P[pad:-pad, pad:-pad, :3] = rgb; P[pad:-pad, pad:-pad, 3] = al
    solid = P[..., 3] > 110; ring = ndi.binary_dilation(solid, iterations=2) & ~solid
    P[ring, :3] = NAVY; P[ring, 3] = 235
    return Image.fromarray(np.clip(P, 0, 255).astype(np.uint8), 'RGBA')


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta_p = OUT / 'meta.js'; meta = {}
    if meta_p.exists():
        t = meta_p.read_text(encoding='utf-8'); meta = json.loads(t[t.index('{'):t.rindex('}') + 1])
    spots, img_spot = spots_of_items(); ref = arm_chrome(); print('의수 크롬 기준색', np.round(ref))
    for sheet, cells in SHEETS.items():
        src = Path(SRC[sheet]); src = src if src.is_absolute() else ART / 'generated' / src
        if not src.exists(): print('없음, 건너뜀:', src.name); continue
        img = Image.open(src).convert('RGB')
        if img.size != (1536, 1024): print('주의: 캔버스', img.size, '-> 1536x1024로 맞춤'); img = img.resize((1536, 1024), Image.LANCZOS)
        rgb, alpha = key(img)
        lab, n = ndi.label(ndi.binary_dilation(alpha > 0, iterations=MERGE)); lab = np.where(alpha > 0, lab, 0)
        owner = np.zeros(n + 1, int) - 1
        for k in range(1, n + 1):
            ys, xs = np.where(lab == k)
            if len(ys) < 40: continue                                  # 티끌
            cy, cx = ys.mean(), xs.mean()
            owner[k] = min(range(len(cells)), key=lambda i: max(0, cells[i][1] - cx, cx - cells[i][3]) + max(0, cells[i][2] - cy, cy - cells[i][4]) + 1e-3 * abs((cells[i][1] + cells[i][3]) / 2 - cx))
        for ci, (cid, x0, y0, x1, y1) in enumerate(cells):
            mine = np.isin(lab, np.where(owner == ci)[0]) if (owner == ci).any() else None
            if mine is None: print(cid, '그림 없음'); continue
            ys, xs = np.where(mine)
            cx0, cy0, cx1, cy1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
            alpha_c = np.where(mine, alpha, 0)
            piece = Image.fromarray(np.dstack([rgb[cy0:cy1, cx0:cx1], alpha_c[cy0:cy1, cx0:cx1]]).astype(np.uint8), 'RGBA')
            if piece.width > MAXW: piece = piece.resize((MAXW, round(piece.height * MAXW / piece.width)), Image.LANCZOS)
            if img_spot.get(cid) in spots and cid != 'cap': piece = finish(piece, spots[img_spot[cid]], ref)   # 손끝 캡은 패치로 대신하므로 건너뜀
            if cid == 'cap' and 'patch' in meta.get('cap', {}): print('cap: 패치가 있어 건너뜀'); continue
            piece.save(OUT / f'{cid}.png'); meta[cid] = {'w': piece.width, 'h': piece.height, 'src': src.stem}
            print(cid, piece.size, '칸', (x1 - x0, y1 - y0), '그림', (cx1 - cx0, cy1 - cy0))
    meta_p.write_text('window.ATTACH_IMG = ' + json.dumps(meta, ensure_ascii=False) + ';\n', encoding='utf-8')


if __name__ == '__main__':
    main()
