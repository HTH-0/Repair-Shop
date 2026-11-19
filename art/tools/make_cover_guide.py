"""덮개 안내 그림 만들기.
입력: generated/9A-arm-empty-01.png (빈 칸 팔), generated/제목 없음.png (본인이 빨간 선을 그린 같은 그림)
출력: layouts/cover-guide-02.png (빈 팔 + 청록 윤곽 + 빨간 점 4개)
      layouts/cover-silhouette-02.png (마젠타 바탕에 덮개 모양만, 점 4개)
      layouts/cover-guide-02.txt (꼭짓점, 나사 중심)
사용: python tools/make_cover_guide.py   (art/ 폴더에서)
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

BASE = "generated/9A-arm-empty-01.png"
DRAWN = "generated/제목 없음.png"
EPS = 1.6          # 다각형 단순화 허용 오차(px)
HOLE_GUESS = [(1043, 369), (1368, 369), (1035, 550), (1368, 552)]

base = np.array(Image.open(BASE).convert("RGB")).astype(int)
drawn = np.array(Image.open(DRAWN).convert("RGB")).astype(int)
line = np.abs(base - drawn).sum(2) > 60
filled = ndi.binary_fill_holes(ndi.binary_closing(line, iterations=2))
# 선 굵기의 절반만큼 안쪽으로 줄여 선의 가운데를 경계로 삼는다
thick = ndi.distance_transform_edt(line)[line].max()
region = ndi.binary_erosion(filled, iterations=int(round(thick)) - 1 if thick > 2 else 1)
print("선 굵기(최대 반지름)", thick, "면적", region.sum())

# 경계 추적(Moore)
def trace(mask):
    ys, xs = np.where(mask)
    sy = ys.min(); sx = xs[ys == sy].min()
    ring = [(-1, -1), (-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1)]  # 시계 방향
    cur = (sy, sx); back = 7           # 서쪽(바깥)에서 들어온 것으로 시작
    pts = [(sx, sy)]
    for _ in range(mask.size):
        for i in range(1, 9):
            k = (back + i) % 8
            y, x = cur[0] + ring[k][0], cur[1] + ring[k][1]
            if 0 <= y < mask.shape[0] and 0 <= x < mask.shape[1] and mask[y, x]:
                cur = (y, x)
                back = ring.index((-ring[k][0], -ring[k][1]))  # 온 방향부터 다시 훑는다
                break
        else:
            break
        if cur == (sy, sx):
            break
        pts.append((cur[1], cur[0]))
    return pts

def dp(pts, eps):
    if len(pts) < 3: return pts
    a, b = np.array(pts[0], float), np.array(pts[-1], float)
    ab = b - a; n = np.hypot(*ab) or 1e-9
    d = [abs(ab[0]*(p[1]-a[1]) - ab[1]*(p[0]-a[0])) / n for p in pts[1:-1]]
    i = int(np.argmax(d))
    if d[i] > eps:
        return dp(pts[:i + 2], eps)[:-1] + dp(pts[i + 1:], eps)
    return [pts[0], pts[-1]]

pts = trace(region)
# 닫힌 곡선은 가장 먼 두 점으로 나눠 단순화
arr = np.array(pts)
i0 = 0; i1 = int(np.argmax(np.hypot(*(arr - arr[0]).T)))
poly = dp(pts[i0:i1 + 1], EPS)[:-1] + dp(pts[i1:] + [pts[0]], EPS)[:-1]
poly = [(int(x), int(y)) for x, y in poly]
print("꼭짓점", len(poly))

# 나사 구멍 중심: 짐작한 자리 근처의 가장 어두운 덩어리
gray = base.sum(2)
holes = []
for gx, gy in HOLE_GUESS:
    win = gray[gy - 22:gy + 23, gx - 22:gx + 23] < 110
    lab, n = ndi.label(win)
    best = None
    for k in range(1, n + 1):
        yy, xx = np.where(lab == k)
        if len(yy) < 40: continue
        c = (xx.mean() + gx - 22, yy.mean() + gy - 22)
        dist = np.hypot(c[0] - gx, c[1] - gy)
        if best is None or dist < best[0]: best = (dist, c, len(yy))
    holes.append((round(best[1][0]), round(best[1][1])) if best else (gx, gy))
    print("구멍", (gx, gy), "->", holes[-1], best[2] if best else None)

img = Image.open(BASE).convert("RGB")
g = img.copy(); d = ImageDraw.Draw(g)
d.line(poly + [poly[0]], fill=(0, 255, 255), width=3)
for x, y in holes:
    d.ellipse((x - 8, y - 8, x + 8, y + 8), fill=(255, 0, 0), outline=(255, 255, 255), width=2)
g.save("layouts/cover-guide-02.png")

s = Image.new("RGB", img.size, (255, 0, 255)); d = ImageDraw.Draw(s)
d.polygon(poly, fill=(150, 150, 155))
for x, y in holes:
    d.ellipse((x - 8, y - 8, x + 8, y + 8), fill=(255, 0, 0))
s.save("layouts/cover-silhouette-02.png")
open("layouts/cover-guide-02.txt", "w").write(str(poly) + "\n나사: " + str(holes) + "\n")
print(poly)
