"""(11-27) 이 스크립트의 원본 그림(9Q·9S)과 결과(analyzer-frame-s1)는 _private/art-archive/2026-11-27로 옮겼다.
지금은 key_magenta만 build_desk_parts.py가 가져다 쓴다(분석 화면 노트북 틀은 build_desk_parts.py가 만든다).

패킷 분석 화면의 장비 틀(9Q-analyzer-frame-04, 11-24 4차에서 채택)을 화면에 쓸 수 있게 가공한다.

받은 그림은 구멍이 1355x604로 납작하다(요청 1296x740). 3번 다시 요청해도 비율을 못 맞춰서, 새로 그리지 않고 가공으로 보정한다:
 1) 좌우 테두리의 무늬 없는 철판 구간(리벳과 환기 판 사이)만 세로로 늘려 구멍 높이를 키운다(새 그림이 아니라 같은 그림을 늘림).
 2) 마젠타(바깥과 구멍)를 투명으로 바꾼다. 가장자리는 마젠타 섞임 정도를 추정해 알파로 바꾸고 마젠타 기운을 걷어 낸다.
 3) 화면에 맞게 줄이고, 구멍 사각형을 재서 v3/analyzer-frame.js에 적는다(분석 패널을 구멍에 맞추는 데 쓴다).

사용: python build_analyzer_frame.py [원본 파일명] [결과 이름] [키]   (기본: 9Q-analyzer-frame-04.png -> prototype/v3/analyzer-frame.png, .js)
  예: python build_analyzer_frame.py 9S-analyzer-frame-01.png analyzer-frame-s1 s1
필요한 것: pillow, numpy, scipy.
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ART = Path(__file__).resolve().parent.parent
SRC = ART / 'generated' / (sys.argv[1] if len(sys.argv) > 1 else '9Q-analyzer-frame-04.png')
NAME = sys.argv[2] if len(sys.argv) > 2 else 'analyzer-frame'      # 결과 이름: v3/<NAME>.png, v3/<NAME>.js
BOTTOM = len(sys.argv) > 4 and sys.argv[4] == 'bottom'               # 노트북처럼 아래가 잘린 물건: 화면 아래 끝에 붙인다
KEY = sys.argv[3] if len(sys.argv) > 3 else ''                      # 있으면 window.ANALYZER_FRAMES[KEY]에 등록(?frame=KEY로 고름)
OUT = ART.parent / 'prototype' / 'v3'
EXTRA = 0            # 구멍을 키울 높이(원본 픽셀). 4차 그림은 구멍 비율이 맞아서(1370x773) 늘리지 않는다. 3차 그림(구멍 1355x604)은 100
SCALE = 0.90         # 화면에 맞춘 배율(틀 가로 1536 -> 약 1382)
# 늘려도 티가 안 나는 구간(원본 y): 위 리벳과 환기 판 사이, 환기 판과 아래 리벳 사이, 위 코너와 리벳 사이. 좌우 테두리에는 무늬 없는 철판만 있다.
STRETCH = [(178, 196), (222, 266), (602, 660)]


def stretch_rows(img, segs, extra):
    a = np.asarray(img)
    h = a.shape[0]; total = sum(y1 - y0 for y0, y1 in segs); f = 1 + extra / total
    out, y = [], 0
    for y0, y1 in segs:
        out.append(Image.fromarray(a[y:y0])); y = y0
        seg = Image.fromarray(a[y0:y1]).resize((a.shape[1], round((y1 - y0) * f)), Image.BICUBIC); out.append(seg); y = y1
    out.append(Image.fromarray(a[y:]))
    W = a.shape[1]; H = sum(o.height for o in out); res = Image.new('RGB', (W, H)); yy = 0
    for o in out: res.paste(o, (0, yy)); yy += o.height
    return res


def key_magenta(img):
    """배경 마젠타(색이 지역마다 조금 다르다)를 통째로 투명하게 하고, 그 둘레 2px의 가장자리 픽셀만 마젠타 섞인 정도를 추정해
    반투명으로 바꾸고 마젠타 기운을 걷어 낸다. 그림 안쪽 색은 건드리지 않는다."""
    a = np.asarray(img).astype(np.float32); R, G, B = a[..., 0], a[..., 1], a[..., 2]
    solid = (R > 190) & (G < 100) & (B > 190)
    near = ndi.binary_dilation(solid, iterations=2) & ~solid
    t = np.where(near, np.clip((np.minimum(R, B) - G) / 255.0, 0, 1), 0)
    t = np.where(t < 0.08, 0, np.minimum(t, 0.96))
    alpha = np.where(solid, 0.0, 1 - t)
    tt = t[..., None]; mag = np.array([255, 0, 255], np.float32)
    fg = np.where((t > 0)[..., None], np.clip((a - tt * mag) / (1 - tt), 0, 255), a)
    return fg.astype(np.uint8), (alpha * 255).astype(np.uint8)


def main():
    img = Image.open(SRC).convert('RGB'); print('원본', img.size)
    if EXTRA: img = stretch_rows(img, STRETCH, EXTRA); print('늘린 뒤', img.size)
    rgb, alpha = key_magenta(img)
    # 틀 바깥으로 이어진 투명과, 안쪽에 갇힌 투명(구멍)을 구분
    transparent = alpha == 0; lab, n = ndi.label(transparent)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    hole = None
    for k in range(1, n + 1):
        if k in border: continue
        ys, xs = np.where(lab == k)
        if hole is None or len(ys) > hole[4]: hole = (xs.min(), ys.min(), xs.max(), ys.max(), len(ys))
    hx0, hy0, hx1, hy1, _ = hole
    ys, xs = np.where(alpha > 0); fx0, fy0, fx1, fy1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    print('틀 바깥', fx1 - fx0, fy1 - fy0, '구멍', hx1 - hx0 + 1, hy1 - hy0 + 1)
    # 알파 미리 곱한 뒤 줄이기(가장자리 번짐 방지), 틀 바깥 여백은 잘라 낸다
    rgba = np.dstack([rgb, alpha]).astype(np.float32); pm = rgba.copy(); pm[..., :3] *= pm[..., 3:4] / 255.0
    crop = Image.fromarray(pm[fy0:fy1, fx0:fx1].astype(np.uint8), 'RGBA') if False else None
    ch = [Image.fromarray(pm[fy0:fy1, fx0:fx1, i].astype(np.uint8)) for i in range(4)]
    w, h = round((fx1 - fx0) * SCALE), round((fy1 - fy0) * SCALE)
    ch = [c.resize((w, h), Image.LANCZOS) for c in ch]; pm2 = np.dstack([np.asarray(c) for c in ch]).astype(np.float32)
    a2 = pm2[..., 3:4]; col = np.where(a2 > 0, pm2[..., :3] * 255.0 / np.maximum(a2, 1), 0)
    out = np.dstack([np.clip(col, 0, 255), a2]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(OUT / (NAME + '.png'))
    hr = [round((hx0 - fx0) * SCALE), round((hy0 - fy0) * SCALE), round((hx1 - hx0 + 1) * SCALE), round((hy1 - hy0 + 1) * SCALE)]
    meta = {'w': w, 'h': h, 'hole': hr, 'src': SRC.stem, 'extra': EXTRA, 'scale': SCALE, 'img': 'v3/' + NAME + '.png', 'bottom': BOTTOM}
    js = ('window.ANALYZER_FRAMES = window.ANALYZER_FRAMES || {}; window.ANALYZER_FRAMES[' + json.dumps(KEY) + '] = ' + json.dumps(meta) + ';' + chr(10)) if KEY else ('window.ANALYZER_FRAME = ' + json.dumps(meta) + ';' + chr(10))
    (OUT / (NAME + '.js')).write_text(js, encoding='utf-8')
    print('저장', w, h, '구멍', hr)


if __name__ == '__main__':
    main()
