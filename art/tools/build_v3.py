"""v3 화면 재료 만들기 (11-19). 그림 재료(generated/7A~7C) → prototype/v3/
- 가게 겹: 마젠타 빼기(가장자리 번짐은 색을 되돌려 제거) → 1920x1080 RGBA
- 통로 겹: 시차 여유를 두고 1920 기준보다 크게
- 일감: 위에서 본 의수를 잘라 작업판 폭의 약 70%로 줄이고 세로를 0.92배로 살짝 눌러 기울기에 맞춤
- 누르는 물건: 물건마다 모양 마스크(자동, 실패하면 손으로 그린 도형) → id 지도 + 윤곽 그림 + meta.json
사용: art 폴더에서 `python tools/build_v3.py` (pillow, numpy, scipy, opencv-python-headless)
"""
import json
from pathlib import Path
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi

ART = Path(__file__).resolve().parent.parent
GEN = ART / 'generated'
OUT = ART.parent / 'prototype' / 'v3'
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1920, 1080
HL = (244, 239, 228)          # 강조색: 따뜻한 흰색 #F4EFE4 (art-spec 6절)
MAG = np.array([255, 0, 255], float)


def unmagenta(rgb):
    """마젠타 거리로 투명도를 정하고, 반투명 가장자리는 섞인 마젠타를 빼서 원래 색으로 되돌린다."""
    a = rgb.astype(float)
    d = np.sqrt(((a - MAG) ** 2).sum(-1))
    al = np.clip((d - 70) / 90, 0, 1)
    al = ndi.binary_opening(al > 0, iterations=1) * al            # 떨어진 점 제거
    k = al[..., None]
    col = np.where(k > 0.02, (a - (1 - k) * MAG) / np.maximum(k, 0.02), 0)
    col = np.clip(col, 0, 255)
    # 그래도 남은 보라 기운(빨강·파랑이 초록보다 크게 높은 가장자리)은 주변 무채색 쪽으로 누른다
    # 투명한 곳에서 3px 안쪽까지를 가장자리로 보고, 보라 기운이 있으면 그림의 어두운 선색(남색 회색)으로 되돌린다
    near = ndi.binary_dilation(al < 0.5, iterations=3) & (al > 0)
    purple = near & (col[..., 0] > col[..., 1] + 18) & (col[..., 2] > col[..., 1] + 18)
    g = col[..., 1][purple]
    col[purple] = np.stack([g * 0.95, g, g * 1.25 + 10], -1).clip(0, 255)
    return np.dstack([col, al * 255]).astype(np.uint8)


def shop_layer():
    src = np.asarray(Image.open(GEN / '7A-shop-01.png').convert('RGB'))
    rgba = unmagenta(src)
    im = Image.fromarray(rgba, 'RGBA').resize((W, H), Image.LANCZOS)
    im.save(OUT / 'shop.png', optimize=True)
    return src, rgba


def aisle_layer():
    im = Image.open(GEN / '7B-aisle-01.png').convert('RGB')
    s = 1.0 * W / im.width * 1.06                                   # 시차 여유 6%
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im.save(OUT / 'aisle.jpg', quality=90)
    return im.size


def job_arm(sx, sy):
    src = np.asarray(Image.open(GEN / '7C-job-arm-02.png').convert('RGB'))
    rgba = unmagenta(src)
    ys, xs = np.where(rgba[..., 3] > 128)
    crop = rgba[ys.min() - 4:ys.max() + 5, xs.min() - 4:xs.max() + 5]
    im = Image.fromarray(crop, 'RGBA')
    w = round(370 * sx); h = round(im.height * w / im.width * 0.92)  # 세로 0.92배: 0F-04의 작업판 위 의수(길이:두께 약 4)에 맞춤. 0.7배는 길쭉해 보였음(11-19)
    im = im.resize((w, h), Image.LANCZOS)
    im.save(OUT / 'job-arm.png', optimize=True)
    cx, cy = 790 * sx, 748 * sy                                      # 작업판 가운데(원본 좌표 790,752)
    return dict(x=round(cx - w / 2), y=round(cy - h / 2), w=w, h=h)


# 누르는 물건: 키, 이름, 하는 일, 단축키, 원본(1672x941) 상자, 손 도형(없으면 자동)
OBJ = [
    ('rack', '회선 분석 랙', '패킷 분석', 'A', (38, 372, 270, 742)),
    ('xray', '엑스레이 판독등', '이번 손님 스캔', 'X', (48, 32, 230, 368)),
    ('mat', '작업판', '수리', 'F', (526, 722, 1062, 786)),
    ('lamp', '링 조명', '불 켜기·끄기', 'L', (372, 398, 692, 732)),
    ('case', '유리 진열장', '커스터마이징', 'D', (172, 812, 1446, 912)),
    ('ticket', '번호표 발권기', '다음 손님', 'Space', (1084, 648, 1170, 742)),
    ('mic', '마이크와 녹음 데크', '대화 기록', 'R', (1150, 548, 1346, 736)),
    ('pos', 'POS 금전 등록기', '장부', 'P', (1360, 562, 1642, 742)),
    ('board', '공구 그림자판', '공구 보기', '', (1464, 236, 1668, 562)),
]

# 금전 등록기 윤곽(1920x1080 좌표, 11-21 손으로 땀): 모니터, 서랍, 영수증기
POS_POLY = [(1676, 648), (1780, 654), (1794, 661), (1794, 695), (1802, 698), (1802, 726), (1789, 738), (1820, 741), (1845, 742), (1851, 749), (1881, 762), (1881, 872), (1868, 878), (1805, 880), (1733, 861), (1700, 864), (1564, 843), (1564, 794), (1600, 796), (1602, 748), (1635, 734), (1644, 722)]

# 마젠타 앞의 가는 물건: 빼야 할 이웃(중심이 이 상자 안이면 제외)과 카운터 위 받침
OVER_MAGENTA = {
    'lamp': dict(skip=[(480, 600, 550, 740)], base=[(414, 686, 488, 732)]),          # 펜꽂이 제외
    'mic': dict(skip=[(1080, 640, 1172, 745)], base=[(1226, 688, 1346, 736)]),       # 번호표 발권기 제외, 받침+데크
}


def masks(src, rgba, sx, sy):
    h0, w0 = src.shape[:2]
    bgr = cv2.cvtColor(src, cv2.COLOR_RGB2BGR)
    solid = rgba[..., 3] > 128
    idmap = np.zeros((h0, w0), np.uint8)
    meta = []
    for i, (k, name, job, key, (x0, y0, x1, y1)) in enumerate(OBJ):
        if k in ('mat', 'case', 'board'):                           # 단순한 사각 판: 상자 안 불투명 부분 전체
            fg = np.zeros((h0, w0), bool); fg[y0:y1, x0:x1] = True
        elif k in OVER_MAGENTA:                                     # 마젠타 앞에 선 가는 물건: 마젠타가 아닌 덩어리 + 받침 사각형
            box = np.zeros((h0, w0), bool); box[y0:y1, x0:x1] = True
            lab, n = ndi.label(solid & box & (np.arange(h0)[:, None] < 712))
            fg = np.zeros((h0, w0), bool)
            for j in range(1, n + 1):
                c = lab == j
                cy, cx = ndi.center_of_mass(c)
                if c.sum() > 150 and not any(ex[0] <= cx <= ex[2] and ex[1] <= cy <= ex[3] for ex in OVER_MAGENTA[k]['skip']):
                    fg |= c
            for bx in OVER_MAGENTA[k]['base']:
                fg[bx[1]:bx[3], bx[0]:bx[2]] = True
            fg = ndi.binary_closing(fg, iterations=2)
        else:
            m = np.zeros((h0, w0), np.uint8); b = np.zeros((1, 65)); f = np.zeros((1, 65))
            cv2.grabCut(bgr, m, (x0, y0, x1 - x0, y1 - y0), b, f, 6, cv2.GC_INIT_WITH_RECT)
            fg = (m == 1) | (m == 3)
            lab, n = ndi.label(fg)
            if n > 1:
                s = ndi.sum(fg, lab, range(1, n + 1)); fg = lab == (s.argmax() + 1)
            fg = ndi.binary_fill_holes(ndi.binary_closing(fg, iterations=3))
        if k == 'pos':                                              # POS는 grabCut이 기둥까지 물어 윤곽이 이상했다(11-21 본인 지적) → 1920 좌표로 손으로 딴 다각형(모니터+서랍+영수증기)
            from PIL import ImageDraw
            pm = Image.new('L', (w0, h0), 0); ImageDraw.Draw(pm).polygon([(x / sx, y / sy) for x, y in POS_POLY], fill=255); fg = np.asarray(pm) > 0
        fg &= solid
        fill = fg.sum() / ((x1 - x0) * (y1 - y0))
        idmap[fg & (idmap == 0)] = i + 1
        meta.append(dict(k=k, name=name, job=job, key=key, fill=round(float(fill), 2)))
        print(f'{k:7s} 상자 대비 {fill * 100:4.0f}%')
    # 1920으로 올림(가장 가까운 값) 후 물건마다 윤곽 그림
    big = np.asarray(Image.fromarray(idmap).resize((W, H), Image.NEAREST))
    Image.fromarray(np.dstack([big, big * 0, big * 0])).save(OUT / 'idmap.png')
    for i, o in enumerate(meta):
        fg = big == i + 1
        ys, xs = np.where(fg)
        pad = 8
        X0, Y0, X1, Y1 = max(0, xs.min() - pad), max(0, ys.min() - pad), min(W, xs.max() + pad), min(H, ys.max() + pad)
        f = fg[Y0:Y1, X0:X1]
        ring = ndi.binary_dilation(f, iterations=4) & ~f
        img = np.zeros((Y1 - Y0, X1 - X0, 4), np.uint8)
        img[f] = (255, 255, 255, 46); img[ring] = (*HL, 255)
        Image.fromarray(img, 'RGBA').save(OUT / f'o_{o["k"]}.png', optimize=True)
        o['box'] = [int(X0), int(Y0), int(X1), int(Y1)]
    return meta


def customers():
    """손님: 통 인물(11-19, 조합식 대신). 시트에서 사람마다 잘라 가게 크기로 맞춘다.
    배율 1.06 = 0F-04 손님 머리(약 140px)보다 8% 작게(1.15는 부담스럽게 컸음). 시트 안의 키 차이는 그대로 둔다.
    화면 y = 305 + (시트 y - 174) * 배율 (174 = 시트에서 가장 큰 사람의 머리 위)."""
    out = []
    sheets = [('8D-customers-01.png', 4, 1.06, 174, 305),
              ('8D-customers-02.png', 4, 1.06, 174, 305),             # 시트 2·3: 머리 폭이 01과 같은 범위(128~174px)라 같은 배율·같은 기준
              ('8D-customers-03.png', 4, 1.06, 174, 305),
              ('8D-customers-04.png', 4, 1.06, 174, 305, [1, 3])]    # 04는 요청과 다른 "용병" 넷: 넷러너와 겹치는 둘을 빼고 노란 재킷 남자·보라 모히칸만(본인)            # 1.15는 조금 부담스럽게 커서 8% 줄임(11-19, 본인). 8C-bust-02는 크기가 안 맞아 뺌(본인)
    for name, k, s, ref, top, *pick in sheets:
        rgba = unmagenta(np.asarray(Image.open(GEN / name).convert('RGB')))
        m = rgba[..., 3] > 128
        lab, n = ndi.label(m)
        sz = ndi.sum(m, lab, range(1, n + 1))
        ids = sorted([i + 1 for i in np.argsort(-sz)[:k]], key=lambda i: np.where(lab == i)[1].min())
        if pick:
            ids = [ids[j] for j in pick[0]]
        for i in ids:
            mm = ndi.binary_dilation(lab == i, iterations=2)
            ys, xs = np.where(mm)
            x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
            c = rgba[y0:y1, x0:x1].copy(); c[~mm[y0:y1, x0:x1], 3] = 0
            im = Image.fromarray(c, 'RGBA')
            im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
            f = f'cust-{len(out) + 1}.png'
            im.save(OUT / f, optimize=True)
            out.append(dict(f=f, w=im.width, h=im.height, y=round(top + (y0 - ref) * s)))
            print(f, im.size, 'y', out[-1]['y'], '아래끝', out[-1]['y'] + im.height)
    return out


if __name__ == '__main__':
    src, rgba = shop_layer()
    sx, sy = W / src.shape[1], H / src.shape[0]
    aw, ah = aisle_layer()
    arm = job_arm(sx, sy)
    meta = masks(src, rgba, sx, sy)
    # 코드로 그리는 것들의 자리(1920 좌표): 링 조명 고리, 열린 앞면 양쪽 네온, 작업판
    S = lambda x, y: [round(x * sx), round(y * sy)]
    places = dict(
        ring=dict(c=S(627, 476), r=[round(64 * sx), round(34 * sy)]),
        cyan=dict(a=S(347, 118), b=S(361, 716)),
        magenta=dict(a=S(1356, 150), b=S(1366, 716)),
        opening=dict(a=S(362, 148), b=S(1356, 714)),
        mat=dict(a=S(528, 726), b=S(1060, 782)),
    )
    # 링 조명 꺼짐: 고리의 밝은 점만 어두운 금속색으로 바꾼 덧그림(빛을 굽지 않았으므로 그림 대신 이것으로 끔)
    shop = np.asarray(Image.open(OUT / 'shop.png')).astype(int)
    x0, y0, x1, y1 = 630, 520, 815, 590
    sub = shop[y0:y1, x0:x1]; lum = sub[..., :3].mean(-1)
    off = np.zeros_like(sub, dtype=np.uint8)
    lit = (lum > 150) & (sub[..., 3] > 200)
    k = ((lum[lit] - 150) / 105)[:, None]
    off[lit] = np.concatenate([(np.array([62, 66, 84]) * (1 - k * 0.25)).astype(int), np.full((lit.sum(), 1), 255)], 1)
    Image.fromarray(off.astype(np.uint8), 'RGBA').save(OUT / 'ring-off.png')
    places['ringOff'] = [x0, y0]
    places['number'] = [1450, 149, 1620, 232]
    places['posScreen'] = [1659, 664, 1758, 718]
    cust = customers()
    json.dump(dict(W=W, H=H, aisle=[aw, ah], arm=arm, places=places, objs=meta, customers=cust),
              open(OUT / 'meta.json', 'w'), ensure_ascii=False, indent=1)
    # file://로 열어도 되게: 위치 정보 + id 지도(data URI)를 js 하나로
    import base64
    d = json.load(open(OUT / 'meta.json'))
    d['idmap'] = 'data:image/png;base64,' + base64.b64encode((OUT / 'idmap.png').read_bytes()).decode()
    (OUT / 'data.js').write_text('window.V3 = ' + json.dumps(d, ensure_ascii=False) + ';\n')
    print('ok', OUT)
