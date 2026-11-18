"""그림 판정용 측정(art-spec 0절 목표와 비교). 밝기 분포, 그늘 채도, 강한 색 비율과 계열, 색 수, 점 간격.

사용: art 폴더에서 `python tools/measure.py <그림> [<그림> ...]`  (필요한 것: pillow, numpy)
      구역을 따로 재려면 `--box 이름,x0,y0,x1,y1` 을 여러 번 준다(그림 원래 픽셀 좌표).
L은 CIE Lab 밝기(0~100), 채도는 Lab 채도. 투명한 점은 뺀다.
"""
import sys
import collections
import numpy as np
from PIL import Image

np.seterr(all='ignore')
HUES = [(0, 25, '분홍'), (25, 60, '빨강주황'), (60, 100, '노랑'), (100, 150, '초록'),
        (150, 220, '청록'), (220, 290, '파랑'), (290, 345, '보라'), (345, 360, '분홍')]


def to_lab(rgb):
    c = np.asarray(rgb, np.float64) / 255
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    xyz = c @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]])
    xyz /= np.array([0.9505, 1.0, 1.089])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def stats(rgb):
    lab = to_lab(rgb); L = lab[:, 0]; C = np.hypot(lab[:, 1], lab[:, 2])
    h = np.degrees(np.arctan2(lab[:, 2], lab[:, 1])) % 360; st = C > 35
    hue = collections.Counter()
    for a, b, n in HUES:
        hue[n] += int(((h >= a) & (h < b) & st).sum())
    tot = max(1, int(st.sum()))
    return {'dark': np.mean(L < 20) * 100, 'L': np.percentile(L, [10, 50, 90]), 'C': np.median(C),
            'shadowC': np.median(C[L < 30]) if (L < 30).any() else 0, 'strong': st.mean() * 100,
            'hue': [(n, v * 100 / tot) for n, v in hue.most_common() if v]}


def measure(path, boxes):
    a = np.asarray(Image.open(path).convert('RGBA'))
    keep = a[..., 3] > 0; rgb = a[keep][:, :3]
    s = stats(rgb[::max(1, len(rgb) // 300000)])
    print(f'== {path}  {a.shape[1]}x{a.shape[0]}')
    print('  L<20 %.0f%%  L 하위10/중앙/상위10 = %.0f/%.0f/%.0f  채도 중앙 %.0f  그늘(L<30) 채도 %.0f  강한 색 %.1f%%'
          % (s['dark'], *s['L'], s['C'], s['shadowC'], s['strong']))
    print('  강한 색 계열:', ', '.join(f'{n} {v:.0f}%' for n, v in s['hue']))
    print('  색 수', len(np.unique(rgb, axis=0)))
    g = a[..., :3].mean(2); edge = np.abs(np.diff(g, axis=1)) > 12; gaps = collections.Counter()
    for row in edge[::5]:
        gaps.update(np.diff(np.where(row)[0]).tolist())
    print('  경계 간격 상위(점 크기가 고르면 한 값과 그 배수에 몰린다):', gaps.most_common(6))
    for name, x0, y0, x1, y1 in boxes:
        r = a[y0:y1, x0:x1]; r = r[r[..., 3] > 0][:, :3]
        lab = to_lab(r)
        print('  [%s] L 중앙 %.0f 상위10 %.0f 채도 %.0f' % (name, np.median(lab[:, 0]), np.percentile(lab[:, 0], 90),
                                                    np.median(np.hypot(lab[:, 1], lab[:, 2]))))


if __name__ == '__main__':
    args, boxes, files = sys.argv[1:], [], []
    while args:
        x = args.pop(0)
        if x == '--box':
            n, *v = args.pop(0).split(','); boxes.append((n, *map(int, v)))
        else:
            files.append(x)
    for f in files:
        measure(f, boxes)
