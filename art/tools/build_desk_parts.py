"""분석 책상(밤) 조각 가공: 마젠타 바탕에서 받은 노트북(9X-laptop-02)을 투명하게 하고, 화면 구멍을 재서
무대(1920x1080)에서 화면이 원하는 자리와 폭에 오도록 크기와 위치를 정한다(배분 B, 11-24 본인 결정).

  배분 B: 화면 왼쪽 위 = (SX, SY), 화면 폭 = SW. 노트북은 그만큼 키우고, 뚜껑 위와 키보드 아래는 무대 밖으로 잘린다.
  결과: prototype/v3/analyzer-frame.png(노트북, 투명), prototype/v3/analyzer-frame.js(window.ANALYZER_FRAME: 크기, 무대 위치, 구멍)

사용: python build_desk_parts.py [원본 파일명]   (기본 9X-laptop-02.png)
      python build_desk_parts.py clip              (클립보드 9Y-clipboard-01 -> v3/clipboard.png·.js)
가장자리 처리는 build_analyzer_frame.py의 key_magenta와 같다(바탕 마젠타를 통째로 지우고 둘레 2px만 반투명).
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from build_analyzer_frame import key_magenta

ART = Path(__file__).resolve().parent.parent
SRC = ART / 'generated' / (sys.argv[1] if len(sys.argv) > 1 else '9X-laptop-02.png')
OUT = ART.parent / 'prototype' / 'v3'
SCREEN_RATIO = 1.5                 # 화면 가로:세로. 받은 그림은 1.85라 왼쪽 공간(약 1448x1036, 1.4)보다 납작해서 아래가 남았다 -> 3:2로
STRETCH_ROWS = (370, 495)          # 늘려도 티가 안 나는 뚜껑 옆면 구간(원본 y): 위아래 각진 판 사이의 곧은 테두리
LID_RIGHT_MAX = 1470              # 뚜껑 오른쪽 끝 한계(진단서 클립보드 410이 그 오른쪽에). 본인 "진단서가 좀 작아지는데" -> 클립보드를 410으로 되돌리고 노트북 크기는 이 한계로 정함
SX, SY, SW = 70, 56, 1300          # 화면 폭. 본인 "키보드 부분 좀 더 없애도 되는 거 아니야? 공간을 너무 잡아먹는 것 같음, 어차피 노트북 클릭해서 진입할 텐데" -> 1300(키보드 약 2줄만, 오른쪽 열은 327로 좁힘)
LID_GAP = 22                       # 뚜껑 왼쪽 변도 무대 왼쪽에서 이만큼 띄운다(본인: "왼쪽도 좀 마찬가지 아닌가")
LID_GAP_TOP = 22                       # 뚜껑 윗변을 무대 위에서 이만큼 띄운다(본인 11-24: "화면 상단에 딱 떨어져서 노트북 느낌이 바로 안 듦"). None이면 SY를 씀


def stretch_lid(img):
    """뚜껑 옆면의 곧은 구간만 세로로 늘려 화면 비율을 SCREEN_RATIO로 만든다(같은 그림을 늘림, 새 그림 아님)."""
    a = np.asarray(img); W = a.shape[1]
    m = (a[..., 0] > 190) & (a[..., 1] < 100) & (a[..., 2] > 190); lab, n = ndi.label(m)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    sizes = [(int((lab == k).sum()), k) for k in range(1, n + 1) if k not in border]; k = max(sizes)[1]
    ys, xs = np.where(lab == k); hw, hh = xs.max() - xs.min() + 1, ys.max() - ys.min() + 1
    extra = max(0, round(hw / SCREEN_RATIO - hh)); y0, y1 = STRETCH_ROWS
    if not extra: return img
    band = Image.fromarray(a[y0:y1]).resize((W, (y1 - y0) + extra), Image.BICUBIC)
    out = Image.new('RGB', (W, a.shape[0] + extra)); out.paste(Image.fromarray(a[:y0]), (0, 0)); out.paste(band, (0, y0)); out.paste(Image.fromarray(a[y1:]), (0, y0 + band.height))
    print('화면 비율', round(hw / hh, 2), '->', SCREEN_RATIO, '(옆면', y0, '~', y1, '구간을', extra, 'px 늘림)'); return out


def main():
    img = Image.open(SRC).convert('RGB')
    img = stretch_lid(img)
    rgb, alpha = key_magenta(img)
    transparent = alpha == 0; lab, n = ndi.label(transparent)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    best = None
    for k in range(1, n + 1):
        if k in border: continue
        ys, xs = np.where(lab == k)
        if best is None or len(ys) > best[4]: best = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1, len(ys))
    hx0, hy0, hx1, hy1, _ = best
    cols_src = np.where((alpha > 0).sum(0) > (hy1 - hy0) * 0.5)[0]
    s = (LID_RIGHT_MAX - (LID_GAP or 0)) / (cols_src.max() - cols_src.min() + 1)   # 뚜껑이 22 ~ LID_RIGHT_MAX에 들어가게
    W, H = round(img.width * s), round(img.height * s)
    pm = np.dstack([rgb, alpha]).astype(np.float32); pm[..., :3] *= pm[..., 3:4] / 255.0
    ch = [Image.fromarray(pm[..., i].astype(np.uint8)).resize((W, H), Image.LANCZOS) for i in range(4)]
    p2 = np.dstack([np.asarray(c) for c in ch]).astype(np.float32); a2 = p2[..., 3:4]
    col = np.where(a2 > 0, p2[..., :3] * 255.0 / np.maximum(a2, 1), 0)
    Image.fromarray(np.dstack([np.clip(col, 0, 255), a2]).astype(np.uint8), 'RGBA').save(OUT / 'analyzer-frame.png')
    hole = [round(hx0 * s), round(hy0 * s), round((hx1 - hx0) * s), round((hy1 - hy0) * s)]
    rows = np.where((alpha > 0).sum(1) > (hx1 - hx0) * 0.5)[0]; lid_top = round(rows.min() * s)   # 안테나는 빼고 뚜껑 윗변
    cols = np.where((alpha > 0).sum(0) > (hy1 - hy0) * 0.5)[0]; lid_left = round(cols.min() * s)   # 케이블은 가늘어서 빠짐
    pos = [(LID_GAP - lid_left) if LID_GAP is not None else (SX - hole[0]), (LID_GAP_TOP - lid_top) if LID_GAP_TOP is not None else (SY - hole[1])]
    meta = {'w': W, 'h': H, 'hole': hole, 'pos': pos, 'src': SRC.stem, 'scale': round(s, 4), 'img': 'v3/analyzer-frame.png'}
    (OUT / 'analyzer-frame.js').write_text('window.ANALYZER_FRAME = ' + json.dumps(meta) + ';' + chr(10), encoding='utf-8')
    print('원본 구멍', hx1 - hx0, hy1 - hy0, '배율', round(s, 3), '무대 크기', W, H, '위치', pos, '화면', hole[2], hole[3], '화면 위 y', pos[1] + hole[1], '뚜껑 위 y', pos[1] + lid_top, '뚜껑 왼쪽 x', pos[0] + lid_left, '뚜껑 오른쪽 x', pos[0] + round(cols.max() * s))


if __name__ == '__main__' and not (len(sys.argv) > 1 and sys.argv[1] == 'clip'):
    main()


# ── 클립보드(9Y-clipboard-01): 오른쪽 열 위에 폭 CW로 놓고, 종이의 가로줄과 아래 칸 위치를 재서 입력칸을 맞춘다 ──
CX, CY, CW = 1492, 22, 410


def build_clipboard(name='9Y-clipboard-01.png'):
    img = Image.open(ART / 'generated' / name).convert('RGB')
    rgb, alpha = key_magenta(img)
    ys, xs = np.where(alpha > 0); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    rgb, alpha = rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1]
    a = rgb.astype(int); cream = (a[..., 0] > 215) & (a[..., 1] > 200) & (a[..., 2] > 170)
    lab, n = ndi.label(cream); sz = ndi.sum(cream, lab, range(1, n + 1)); k = int(np.argmax(sz)) + 1
    py, px = np.where(lab == k); P = [px.min(), py.min(), px.max() + 1, py.max() + 1]          # 종이(크림) 영역
    inner = a[P[1]:P[3], P[0] + 30:P[2] - 30]; dark = (inner.sum(2) < 420).mean(1)
    rows = [P[1] + i for i, v in enumerate(dark) if v > 0.55 and i > 60]                      # 종이 맨 위(집게 그림자)는 줄이 아님
    lines = []
    for r in rows:
        if not lines or r - lines[-1][-1] > 3: lines.append([r])
        else: lines[-1].append(r)
    ys_ = [round(sum(g) / len(g)) for g in lines]                                              # 가로줄 4개 + 칸 위·아래
    s = CW / rgb.shape[1]; W, H = CW, round(rgb.shape[0] * s)
    pm = np.dstack([rgb, alpha]).astype(np.float32); pm[..., :3] *= pm[..., 3:4] / 255.0
    ch = [Image.fromarray(pm[..., i].astype(np.uint8)).resize((W, H), Image.LANCZOS) for i in range(4)]
    p2 = np.dstack([np.asarray(c) for c in ch]).astype(np.float32); a2 = p2[..., 3:4]
    col = np.where(a2 > 0, p2[..., :3] * 255.0 / np.maximum(a2, 1), 0)
    Image.fromarray(np.dstack([np.clip(col, 0, 255), a2]).astype(np.uint8), 'RGBA').save(OUT / 'clipboard.png')
    S = lambda v: round(v * s)
    meta = {'w': W, 'h': H, 'pos': [CX, CY], 'paper': [S(v) for v in P], 'lines': [S(v) for v in ys_[:4]], 'box': [S(P[0] + 30), S(ys_[4]), S(P[2] - 30), S(ys_[5])] if len(ys_) >= 6 else None,
            'src': Path(name).stem, 'img': 'v3/clipboard.png'}
    (OUT / 'clipboard.js').write_text('window.CLIPBOARD = ' + json.dumps(meta) + ';' + chr(10), encoding='utf-8')
    print('클립보드', W, H, '종이', meta['paper'], '줄', meta['lines'], '칸', meta['box'], '(감지한 줄', ys_, ')')


if __name__ == '__main__' and len(sys.argv) > 1 and sys.argv[1] == 'clip':
    build_clipboard()
