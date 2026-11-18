"""구도 스케치 v3(960x540, 11-18): 앉은 눈높이에서 살짝 내려다보는 1점 투시, 카운터 작업판 중심, 3단 밝기 지도.

결과 두 장(2배 크기 1920x1080로 저장):
- layouts/shop-composition-v3.png        요청용. 글자 없음. 밝기 덩어리 + 원근선 + 물건 자리 색 테두리(색과 물건의 대응은 요청서 8-17).
- layouts/shop-composition-v3-notes.png  설명용. 구역 이름, 시선 길, 원근선, 밝기 지도.
사용: art 폴더에서 `python tools/make_composition_v3.py` (pillow 필요. 설명판 글자는 macOS 기본 한글 글꼴).

왜: 정면 입면도 + 상자 배치는 "UI 배치도에 그림을 채운" 화면이 되어 웹게임처럼 보였다(art-spec 0-1절).
장소를 카메라로 찍은 화면이 되도록 시점, 밝기, 시선 길, 화면 테두리에 잘리는 전경을 먼저 정한다.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ART = Path(__file__).resolve().parent.parent
W, H, K = 960, 540, 2
VP = (480, 190)                       # 소실점: 창 가운데, 화면 위에서 약 35%
BACK = (150, 810, 292)                # 뒷벽 x0, x1, 카운터 뒤 가장자리 y(= 창 바닥)
FRONT = 430                           # 카운터 앞 가장자리 y
WIN = (372, 60, 588, 292)             # 창 구멍(작게, 바닥 = 카운터 뒤 가장자리)

DARK, MID, LIGHT, BRIGHT = (38, 40, 44), (92, 98, 98), (150, 154, 146), (214, 210, 190)


def along(p, x):
    """소실점에서 점 p를 지나는 직선의 x 위치에서의 y."""
    return VP[1] + (x - VP[0]) * (p[1] - VP[1]) / (p[0] - VP[0])


def at_y(p, y):
    """소실점에서 점 p를 지나는 직선의 y 위치에서의 x."""
    return VP[0] + (y - VP[1]) * (p[0] - VP[0]) / (p[1] - VP[1])


def base():
    im = Image.new('RGB', (W, H), MID)
    d = ImageDraw.Draw(im)
    x0, x1, yb = BACK
    # 옆벽(원근): 뒷벽 모서리에서 화면 가장자리로
    d.polygon([(0, 0), (x0, 0), (x0, yb), (0, along((x0, yb), 0))], fill=(78, 84, 86))
    d.polygon([(W, 0), (x1, 0), (x1, yb), (W, along((x1, yb), W))], fill=(78, 84, 86))
    # 천장 쪽 어둠
    d.rectangle([0, 0, W, 22], fill=DARK)
    # 카운터 윗면: 뒷벽 앞 사다리꼴 + 양옆 책상(옆벽을 따라 앞으로)
    yl, yr = along((x0, yb), 0), along((x1, yb), W)
    d.polygon([(0, yl), (x0, yb), (x1, yb), (W, yr), (W, FRONT), (0, FRONT)], fill=LIGHT)
    # 카운터 앞 턱과 그 아래(앞판, 서랍장)는 어둡게
    d.rectangle([0, FRONT, W, FRONT + 16], fill=(70, 72, 70))
    d.rectangle([0, FRONT + 16, W, H], fill=(52, 54, 56))
    # 서랍장(앞판, 정면): 6열, 위 줄이 보관함, 아래 줄은 잘려 나간다(화면 밖에도 이어짐)
    for r, y in enumerate([452, 496, 540]):
        for i in range(6):
            x = 222 + i * 88
            d.rectangle([x, y, x + 80, y + 38], outline=(30, 32, 34), width=2,
                        fill=(96, 98, 96) if r == 0 else (66, 68, 68))
    # 창 구멍: 가까운 복도(원근) + 손님 무대 빛
    d.rectangle(WIN, fill=(44, 50, 60))
    wx0, wy0, wx1, wy1 = WIN
    for t in (0.35, 0.6):           # 복도 안쪽 벽 선(같은 소실점)
        ix0, ix1 = wx0 + (VP[0] - wx0) * t, wx1 - (wx1 - VP[0]) * t
        iy0, iy1 = wy0 + (VP[1] - wy0) * t, wy1 - (wy1 - VP[1]) * t
        d.rectangle([ix0, iy0, ix1, iy1], outline=(58, 64, 76), width=2)
    d.polygon([(450, wy0), (510, wy0), (556, wy1), (404, wy1)], fill=(70, 76, 84))     # 손님 위 흰 조명 원뿔
    # 밝은 곳: 작업등 아래 작업판, 손님 얼굴
    d.ellipse([360, 318, 640, 404], fill=(184, 180, 160))
    d.ellipse([400, 334, 600, 390], fill=BRIGHT)
    d.ellipse([452, 112, 508, 172], fill=(196, 192, 180))                              # 손님 얼굴
    d.polygon([(410, 292), (430, 196), (530, 196), (550, 292)], fill=(110, 112, 116))   # 손님 상체(창 바닥에서 잘림)
    # 가장자리 어둠(비네트): 세 단계, 경계가 딱 끊김
    for i, c in enumerate([(66, 70, 72), (52, 56, 58), (40, 42, 46)]):
        m = 46 - i * 15
        d.polygon([(0, 0), (m, 0), (m * 0.6, H), (0, H)], fill=c)
        d.polygon([(W, 0), (W - m, 0), (W - m * 0.6, H), (W, H)], fill=c)
    # 전경(화면 테두리에 잘림): 왼쪽 아래 부품 상자, 오른쪽 아래 걸어 둔 작업복, 위 오른쪽 늘어진 전선 다발
    d.polygon([(0, 470), (110, 452), (150, 540), (0, 540)], fill=(30, 30, 32))
    d.polygon([(860, 400), (960, 380), (960, 540), (900, 540)], fill=(34, 34, 36))
    d.line([(700, 0), (720, 40), (760, 52), (800, 30), (830, 0)], fill=(28, 28, 30), width=6)
    return im, d


def guide_lines(d, col):
    x0, x1, yb = BACK
    for p in [(0, 0), (W, 0), (0, H), (W, H), (x0, yb), (x1, yb), (x0, 0), (x1, 0)]:
        d.line([VP, p], fill=col, width=1)
    d.line([(0, VP[1]), (W, VP[1])], fill=col, width=1)          # 눈높이(수평선)


# 물건 자리(색 테두리). 이름은 설명판에만 쓴다. 대응표는 요청서 8-17.
SPOTS = [
    ('벽 단말기(상태)', (176, 62, 336, 146), (242, 178, 87)),
    ('감열지 나오는 곳', (236, 146, 286, 196), (255, 230, 120)),
    ('자격패 진열장', (640, 66, 772, 214), (155, 90, 240)),
    ('CRT(왼쪽 책상, 가운데를 향함)', (40, 252, 200, 372), (60, 200, 110)),
    ('작업등(팔이 작업판 위로)', (300, 236, 392, 340), (255, 140, 30)),
    ('손님이 맡긴 물건(작업판 가운데)', (408, 330, 592, 392), (255, 255, 255)),
    ('호출 벨', (596, 286, 628, 312), (255, 60, 60)),
    ('녹음기', (634, 290, 700, 314), (255, 60, 200)),
    ('공구함·공구판', (808, 230, 940, 352), (60, 140, 240)),
    ('가이드북(오른쪽 앞)', (720, 378, 820, 428), (230, 230, 0)),
    ('생활 흔적 선반(왼쪽 옆벽)', (14, 120, 140, 230), (0, 230, 230)),
]


if __name__ == '__main__':
    # 요청용(글자 없음)
    im, d = base()
    guide_lines(d, (120, 126, 128))
    for _, box, col in SPOTS:
        d.rectangle(box, outline=col, width=3)
    im.resize((W * K, H * K), Image.NEAREST).save(ART / 'layouts' / 'shop-composition-v3.png')
    # 설명용
    im, d = base()
    guide_lines(d, (150, 156, 158))
    try:
        f = ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc', 13)
        fb = ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc', 16)
    except OSError:
        f = fb = ImageFont.load_default()
    for name, box, col in SPOTS:
        d.rectangle(box, outline=col, width=2)
        d.text((box[0] + 3, box[1] + 2), name, font=f, fill=col, stroke_width=2, stroke_fill=(0, 0, 0))
    d.ellipse([VP[0] - 4, VP[1] - 4, VP[0] + 4, VP[1] + 4], fill=(255, 80, 80))
    d.text((VP[0] + 8, VP[1] - 18), '소실점(눈높이)', font=f, fill=(255, 120, 120), stroke_width=2, stroke_fill=(0, 0, 0))
    d.text((WIN[0] + 4, WIN[1] + 4), '창(작게, 가까운 복도 무대)', font=f, fill=(200, 220, 255), stroke_width=2, stroke_fill=(0, 0, 0))
    d.rectangle([300, 238, 660, 288], outline=(255, 255, 255), width=1)
    d.text((304, 270), '자막 자리(얼굴을 안 가림, 판 없이)', font=f, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
    d.text((230, 455), '보관함 6칸(위 줄) · 아래 줄은 잠김, 화면 밖으로 이어짐', font=f, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
    d.text((6, 500), '전경(잘림)', font=f, fill=(200, 200, 200), stroke_width=2, stroke_fill=(0, 0, 0))
    d.text((880, 500), '전경(잘림)', font=f, fill=(200, 200, 200), stroke_width=2, stroke_fill=(0, 0, 0))
    # 시선 길: 손님 얼굴 → 맡긴 물건 → 공구·보관함
    path = [(480, 142), (500, 360), (870, 300)]
    path2 = [(500, 360), (480, 470)]
    d.line(path, fill=(255, 70, 70), width=3); d.line(path2, fill=(255, 70, 70), width=3)
    for i, (x, y) in enumerate([(480, 142), (500, 360), (870, 300), (480, 470)]):
        d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(255, 70, 70))
        d.text((x - 4, y - 9), str(i + 1 if i < 3 else 3), font=fb, fill=(255, 255, 255))
    d.text((150, 3), '밝기: 가장 밝음 = 작업판·손님 얼굴, 중간 = 벽, 어두움 = 가장자리·책상 밑', font=f, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
    im.resize((W * K, H * K), Image.NEAREST).save(ART / 'layouts' / 'shop-composition-v3-notes.png')
    print('ok')
