"""의안 덮개 자르기: 닫힌 뒷면(9M-eye-closed-03)에서 둥근 뒷덮개와 십자 나사 4개를 잘라 낸다.
(의수는 덮개가 판 모양이라 안내 다각형으로 잘랐지만, 의안 덮개는 원이라 원을 재서 자른다. 요청서 8-26)

사용(art/ 폴더에서): python tools/build_eye_cover.py
출력(processed/9M-eye-cover/):
  cover.png        덮개 원(투명 바탕), 나사 머리를 지우고 구멍만 남긴 것. 한 변 = 2*(R_CUT+PAD) px
  screw-0~3.png    나사 머리 낱개(원형, 투명 바탕). 0=위(12시) 1=오른쪽(3시) 2=아래(6시) 3=왼쪽(9시)
  cover.json       덮개 중심·반지름, 나사 중심(캔버스 1672x941 좌표), 자른 상자 위치
  check-closed.png 열린 모습(9M-eye-open-comp-03) 위에 덮개와 나사를 얹은 확인용 그림. 원래 닫힌 뒷면(9M-eye-closed-03)과 같아야 한다
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

ART = Path(__file__).resolve().parent.parent
GEN = ART / 'generated'
OUT = ART / 'processed' / '9M-eye-cover'
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1672, 941
PAD = 3
R_CUT_EXTRA = 1.9           # 윤곽선 반지름(잰 값)에 더해 윤곽선 바깥 가장자리까지 포함


def load(name):
    im = Image.open(GEN / name).convert('RGB')
    return im.resize((W, H), Image.LANCZOS) if im.size != (W, H) else im       # closed-03은 1671 폭


def fit_circle(g, cx, cy, r0, r1, excl=None):
    """가운데에서 바깥으로 훑어 가장 어두운 곳(윤곽선)을 모아 원을 맞춘다."""
    ang = np.linspace(0, 2 * np.pi, 720, endpoint=False)
    rs = np.arange(r0, r1, 0.5)
    P = []
    for t in ang:
        if excl and excl[0] < np.degrees(t) < excl[1]:
            continue
        xs, ys = cx + rs * np.cos(t), cy + rs * np.sin(t)
        v = ndi.gaussian_filter1d(ndi.map_coordinates(g, [ys, xs], order=1), 2)
        i = v.argmin()
        P.append((cx + rs[i] * np.cos(t), cy + rs[i] * np.sin(t)))
    P = np.array(P)
    A = np.c_[2 * P[:, 0], 2 * P[:, 1], np.ones(len(P))]
    b = (P ** 2).sum(1)
    for _ in range(3):
        sol = np.linalg.lstsq(A, b, rcond=None)[0]
        c = sol[:2]
        r = (sol[2] + c @ c) ** .5
        res = np.abs(np.hypot(*(P - c).T) - r)
        keep = res <= max(1.5, np.percentile(res, 80))
        P, A, b = P[keep], A[keep], b[keep]
    return c, r


def find_screws(g, c, r):
    """덮개 가장자리 안쪽에서 12·3·6·9시 방향의 나사 머리 중심을 찾는다(어두운 윤곽 고리의 무게 중심)."""
    out = []
    for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
        gx, gy = c[0] + dx * (r - 56), c[1] + dy * (r - 56)
        x0, y0 = int(gx) - 38, int(gy) - 38
        win = g[y0:y0 + 77, x0:x0 + 77]
        dark = win < 95
        yy, xx = np.mgrid[0:77, 0:77]
        near = (xx - 38) ** 2 + (yy - 38) ** 2 < 36 ** 2
        dark &= near
        for _ in range(2):                      # 중심을 한 번 고친 뒤 다시 잰다
            ys, xs = np.where(dark)
            mx, my = xs.mean(), ys.mean()
            near = (xx - mx) ** 2 + (yy - my) ** 2 < 33 ** 2
            dark = (win < 95) & near
        ys, xs = np.where(dark)
        out.append((x0 + xs.mean(), y0 + ys.mean()))
    return out


def main():
    rgb = np.asarray(load('9M-eye-closed-03.png')).astype(float)
    g = rgb.mean(2)
    c, r = fit_circle(g, 836, 457, 278, 298, excl=(-40, 40))      # 오른쪽 목 부분은 빼고 맞춘다
    scr = find_screws(g, c, r)
    sr = 27                                                       # 나사 머리 반지름(잰 값, 아래에서 확인)
    print('덮개 중심', c.round(2), '반지름', round(r, 2))
    for i, s in enumerate(scr):
        print('나사', i, np.round(s, 1), '가운데에서 거리', round(float(np.hypot(s[0] - c[0], s[1] - c[1])), 1))

    R = r + R_CUT_EXTRA
    half = int(np.ceil(R)) + PAD
    x0, y0 = int(round(c[0])) - half, int(round(c[1])) - half
    size = 2 * half
    yy, xx = np.mgrid[y0:y0 + size, x0:x0 + size]
    dist = np.hypot(xx - c[0], yy - c[1])
    alpha = np.clip(R + 0.5 - dist, 0, 1)                         # 1px 부드러운 가장자리
    crop = rgb[y0:y0 + size, x0:x0 + size].copy()

    # 나사 머리 낱개(원형)
    shots = []
    for i, (sx, sy) in enumerate(scr):
        rr = sr + 3
        sx0, sy0 = int(round(sx)) - rr, int(round(sy)) - rr
        s = rgb[sy0:sy0 + 2 * rr, sx0:sx0 + 2 * rr]
        y2, x2 = np.mgrid[0:2 * rr, 0:2 * rr]
        d2 = np.hypot(x2 - (sx - sx0), y2 - (sy - sy0))
        a2 = np.clip(sr + 2.0 - d2, 0, 1)
        Image.fromarray(np.dstack([s, a2 * 255]).astype(np.uint8), 'RGBA').save(OUT / f'screw-{i}.png', optimize=True)
        shots.append(dict(cx=round(float(sx), 1), cy=round(float(sy), 1), r=sr))

        # 덮개에서 나사 머리를 지우고(둘레 판 색으로 메움) 구멍만 남긴다
        lx, ly = sx - x0, sy - y0
        yl, xl = np.mgrid[0:size, 0:size]
        dd = np.hypot(xl - lx, yl - ly)
        ring = (dd > sr + 6) & (dd < sr + 11)
        plate = np.median(crop[ring], axis=0)
        crop[dd <= sr + 3.5] = plate
        hole = dd <= 11
        crop[hole] = (26, 28, 38)
        rim = (dd > 10) & (dd <= 12.5)
        crop[rim] = (14, 15, 22)

    cover = Image.fromarray(np.dstack([crop, alpha * 255]).astype(np.uint8), 'RGBA')
    cover.save(OUT / 'cover.png', optimize=True)
    meta = dict(center=[round(float(c[0]), 2), round(float(c[1]), 2)], radius=round(float(r), 2), cut_radius=round(float(R), 2),
                box=[x0, y0, size, size], screws=shots, canvas=[W, H])
    (OUT / 'cover.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding='utf-8')

    # 확인용: 열린 모습 위에 덮개와 나사를 얹는다(열린 모습의 바깥은 닫힌 뒷면에서 왔으므로 닫힌 뒷면과 같아져야 한다)
    base = Image.open(ART / 'processed' / '9M-eye-open-comp-03.png').convert('RGBA')
    base.alpha_composite(cover, (x0, y0))
    for i, s in enumerate(shots):
        sp = Image.open(OUT / f'screw-{i}.png')
        base.alpha_composite(sp, (int(round(s['cx'])) - sp.width // 2, int(round(s['cy'])) - sp.height // 2))
    base.convert('RGB').save(OUT / 'check-closed.png')
    diff = np.abs(np.asarray(base.convert('RGB')).astype(int) - rgb.astype(int)).sum(2)
    print('닫힌 뒷면과 차이: 평균', round(float(diff.mean()), 2), '/ 차이>60 픽셀', int((diff > 60).sum()), '/ 덮개 원 안에서 차이>60', int(((diff > 60) & (np.hypot(*np.mgrid[0:H, 0:W][::-1] - np.array(c).reshape(2, 1, 1)) < r)).sum()))
    return meta


if __name__ == '__main__':
    main()
