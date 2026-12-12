"""방 구조 후보 A~D의 화면 스케치(960x540, 색 덩어리). 11-18, 구조를 고르기 위한 비교용이며 게임 재료가 아니다.
결과: art/layouts/structure-options.png (2x2, 설명 글자 포함)
사용: art 폴더에서 `python tools/make_structure_options.py` (pillow, macOS 기본 한글 글꼴)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ART = Path(__file__).resolve().parent.parent
W, H = 960, 540
F = '/System/Library/Fonts/AppleSDGothicNeo.ttc'
f = ImageFont.truetype(F, 16); fb = ImageFont.truetype(F, 30)

WALL, WALL2, DARK, FLOOR = (84, 92, 94), (70, 76, 80), (30, 32, 36), (46, 48, 52)
CREAM, AMBER, GREEN, RUST, TEAL, PINK = (214, 204, 170), (242, 178, 87), (110, 200, 140), (196, 98, 52), (79, 208, 220), (224, 96, 143)
SKIN, CLOTH, GLASS = (196, 170, 150), (60, 70, 92), (120, 150, 160)


def person(d, cx, top, s=1.0, col=CLOTH, lit=True):
    hw = int(26 * s); d.ellipse([cx - hw, top, cx + hw, top + int(56 * s)], fill=SKIN if lit else (120, 104, 96))
    d.polygon([(cx - int(80 * s), top + int(150 * s)), (cx - int(50 * s), top + int(62 * s)), (cx + int(50 * s), top + int(62 * s)),
               (cx + int(80 * s), top + int(150 * s))], fill=col)


def label(d, t):
    d.rectangle([0, 0, W, 44], fill=(0, 0, 0)); d.text((12, 6), t, font=fb, fill=(255, 255, 255))


def note(d, xy, t, c=(255, 255, 255)):
    d.text(xy, t, font=f, fill=c, stroke_width=2, stroke_fill=(0, 0, 0))


def option_a():
    im = Image.new('RGB', (W, H), WALL); d = ImageDraw.Draw(im)
    # 열린 앞면 너머: 상가 통로와 맞은편 가게들(간판 숲)
    d.rectangle([180, 60, 780, 330], fill=(40, 42, 54))
    for i, (x, c) in enumerate([(190, PINK), (330, TEAL), (470, AMBER), (610, GREEN)]):
        d.rectangle([x, 90, x + 120, 300], fill=(56, 58, 70)); d.rectangle([x + 8, 96, x + 112, 126], fill=c)     # 맞은편 가게 + 간판
        d.rectangle([x + 14, 140, x + 106, 290], fill=(70, 72, 84))
    for x in (250, 700): person(d, x, 170, .55, (50, 54, 66), lit=False)                                       # 지나가는 사람
    d.rectangle([180, 300, 780, 330], fill=(34, 34, 40))                                                     # 통로 바닥
    d.rectangle([170, 46, 790, 66], fill=(90, 90, 90)); d.rectangle([170, 56, 790, 62], fill=(60, 60, 60))     # 셔터 통(위)
    # 우리 칸 옆벽: 왼쪽 부품 상자 선반, 오른쪽 공구판
    d.polygon([(0, 0), (180, 60), (180, 330), (0, 420)], fill=WALL2)
    for y in (100, 170, 240):
        d.polygon([(10, y), (170, y + 30), (170, y + 36), (10, y + 8)], fill=(110, 90, 70))
        for k in range(4): d.rectangle([20 + k * 36, y - 26 + k * 6, 46 + k * 36, y + 2 + k * 6], fill=[RUST, CREAM, TEAL, (150, 70, 60)][k])
    d.polygon([(W, 0), (780, 60), (780, 330), (W, 420)], fill=WALL2)
    for k in range(5): d.line([(800, 110 + k * 30), (940, 90 + k * 34)], fill=(140, 140, 130), width=3)
    d.rectangle([300, 20, 660, 30], fill=(230, 240, 240))                                                     # 형광등
    person(d, 480, 150, 1.05, (70, 60, 90))                                                                  # 손님(통로에 서서)
    # 유리 진열장 카운터: 윗면(작업판) + 유리 앞면 안의 부품 칸
    d.polygon([(0, 420), (180, 330), (780, 330), (W, 420)], fill=(170, 172, 164))
    d.ellipse([360, 345, 600, 405], fill=(220, 214, 190)); d.rectangle([420, 360, 540, 388], fill=(150, 150, 160))   # 작업판의 의수
    d.rectangle([0, 420, W, H], fill=(60, 74, 80))
    for i in range(6):
        x = 120 + i * 122
        d.rectangle([x, 440, x + 110, 500], fill=GLASS, outline=(40, 50, 54), width=3)
        d.rectangle([x + 20, 470, x + 60, 492], fill=[CREAM, AMBER, TEAL, RUST, GREEN, PINK][i])
    d.rectangle([0, 506, W, H], fill=(44, 52, 56))
    d.rectangle([40, 300, 170, 400], fill=CREAM); d.rectangle([56, 314, 150, 376], fill=(40, 90, 60))          # CRT(왼쪽)
    d.rectangle([640, 352, 660, 370], fill=(200, 200, 190)); d.rectangle([670, 356, 720, 372], fill=(180, 170, 140))  # 벨, 녹음기
    label(d, 'A. 사이버 전파사: 상가 통로의 열린 매대')
    note(d, (190, 70), '맞은편 가게들(한글 간판은 코드)'); note(d, (180, 50), '셔터 통', (200, 200, 200))
    note(d, (120, 508), '유리 진열장 = 보관함(부품이 보임)'); note(d, (10, 70), '부품 상자 선반'); note(d, (800, 70), '공구판')
    return im


def option_b():
    im = Image.new('RGB', (W, H), (54, 58, 62)); d = ImageDraw.Draw(im)
    d.rectangle([200, 70, 760, 360], fill=(38, 44, 52))                                                       # 창 너머
    person(d, 480, 120, 1.0, (80, 60, 70))
    d.rectangle([200, 70, 760, 360], outline=(150, 150, 140), width=14)                                       # 두꺼운 틀
    for x in range(250, 760, 70): d.line([(x, 70), (x, 360)], fill=(120, 120, 110), width=5)                  # 철창
    d.polygon([(214, 84), (300, 84), (214, 200)], fill=(90, 120, 130))                                        # 유리 반사
    for k in range(5): d.ellipse([460 + k * 10, 300, 466 + k * 10, 306], fill=(20, 20, 20))                   # 말하는 구멍
    d.polygon([(0, 540), (60, 380), (900, 380), (W, 540)], fill=(140, 140, 132))                              # 카운터
    d.rectangle([380, 360, 580, 420], fill=(110, 110, 104)); d.rectangle([396, 372, 564, 412], fill=(70, 70, 66))   # 거래 서랍
    d.rectangle([60, 250, 180, 370], fill=CREAM); d.rectangle([74, 262, 166, 340], fill=(40, 90, 60))
    d.rectangle([760, 300, 900, 380], fill=RUST)
    label(d, 'B. 방탄창 전당포식 거래 창구')
    note(d, (390, 424), '거래 서랍(물건과 돈이 오감)'); note(d, (260, 96), '두꺼운 유리 + 철창')
    return im


def option_c():
    im = Image.new('RGB', (W, H), (70, 64, 70)); d = ImageDraw.Draw(im)
    d.rectangle([0, 44, W, 300], fill=(64, 58, 66))                                                           # 뒤 벽
    for y in (80, 150, 220):                                                                                  # 부품 선반(술병 대신)
        d.rectangle([60, y + 50, 900, y + 56], fill=(110, 90, 70))
        for k in range(14): d.rectangle([70 + k * 60, y + 18, 100 + k * 60, y + 50], fill=[CREAM, TEAL, RUST, AMBER, GREEN][k % 5])
    d.rectangle([380, 60, 560, 110], fill=AMBER)                                                              # 간판/단말기
    d.polygon([(0, 360), (W, 300), (W, 380), (0, 470)], fill=(150, 120, 90))                                  # 긴 카운터(비스듬)
    d.polygon([(0, 470), (W, 380), (W, H), (0, H)], fill=(80, 60, 50))
    person(d, 700, 150, 1.0, (60, 80, 100)); d.rectangle([600, 330, 700, 352], fill=(150, 150, 160))           # 손님이 앉아 팔을 올림
    d.rectangle([660, 440, 740, 460], fill=(60, 60, 60)); d.rectangle([690, 460, 710, 540], fill=(60, 60, 60)) # 의자
    d.rectangle([60, 290, 180, 380], fill=CREAM); d.rectangle([74, 302, 166, 360], fill=(40, 90, 60))          # CRT
    d.ellipse([-80, 380, 160, 620], fill=(40, 36, 40))                                                       # 전경: 주인의 어깨(잘림)
    label(d, 'C. 바 카운터식: 손님이 앉아 팔을 맡김')
    note(d, (600, 300), '손님이 올린 의수'); note(d, (70, 52), '부품 선반(바의 술병 자리)'); note(d, (10, 480), '내 어깨(전경)', (200, 200, 200))
    return im


def option_d():
    im = Image.new('RGB', (W, H), (26, 28, 36)); d = ImageDraw.Draw(im)
    cols = [(56, 60, 70), (64, 58, 66), (52, 64, 62)]
    for r in range(4):
        for c in range(5):
            x, y = 40 + c * 180, 60 + r * 120
            d.rectangle([x, y, x + 170, y + 110], fill=cols[(r + c) % 3], outline=(20, 20, 24), width=4)
            d.rectangle([x + 10, y + 10, x + 50, y + 26], fill=[PINK, TEAL, AMBER, GREEN, CREAM][(r * 2 + c) % 5])   # 이웃 칸의 불빛
    d.rectangle([20, 278, 940, 296], fill=(70, 70, 76))                                                       # 우리 층 통로
    x, y = 400, 180
    d.rectangle([x - 40, y, x + 210, y + 110], fill=(96, 100, 96), outline=AMBER, width=4)                    # 우리 가게(밝게)
    d.rectangle([x - 20, y + 60, x + 190, y + 80], fill=(170, 160, 130))
    person(d, x + 250, y + 20, .5, (80, 60, 90)); person(d, x + 40, y + 20, .45, (60, 70, 60))                # 손님, 주인
    for k in range(8): d.line([(60 + k * 120, 44), (90 + k * 120, 540)], fill=(40, 60, 80), width=1)          # 비
    label(d, 'D. 구룡성채식 단면도: 메가블록 속 한 칸')
    note(d, (x - 36, y + 86), '우리 가게(작업은 확대 창으로)', AMBER); note(d, (40, 300), '우리 층 통로(손님이 걸어 옴)')
    return im


if __name__ == '__main__':
    sheet = Image.new('RGB', (W * 2 + 20, H * 2 + 20), (0, 0, 0))
    for i, im in enumerate([option_a(), option_b(), option_c(), option_d()]):
        sheet.paste(im, ((i % 2) * (W + 20), (i // 2) * (H + 20)))
    sheet.save(ART / 'layouts' / 'structure-options.png'); print('ok')
