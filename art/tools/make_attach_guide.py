"""커스터마이징 부착물 그림 요청용 설계도(11-27). 마젠타 바탕에 회색 칸 = 부착물 하나씩. 칸 비율 = 팔 위 부착 자리 비율.
  attach-guide-01.png: 긴 부착물 5개(위에서 아래로: 레일 투광기, 레일 유압 보조대, 레일 거치대, 외피 방호판, 외피 네온 도장)
  attach-guide-02.png: 작은 부착물 6개(윗줄: 손등 작업등, 손등 보강대, 손끝 발광 캡 / 아랫줄: 레일 끝 신호 수신기, 레일 끝 정식 연결기, 레일 끝 방열 핀)
  attach-guide-03.png: 하위 자리 부착물 3개(보조대 하중 센서, 방호판 경광등, 방호판 돌기). 보조대 끝 90x80(1.13), 방호판 위 92x64(1.44)
칸 좌표는 같은 이름의 .txt에 적고, build_attach.py가 같은 순서(id)로 잘라 쓴다. 사용: python make_attach_guide.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

ART = Path(__file__).resolve().parent.parent
W, H = 1536, 1024
MAG, GRAY = (255, 0, 255), (150, 150, 158)

# (id, x0, y0, x1, y1). 긴 것: 레일 336x70(4.8), 외피 360x58(6.2) 비율. 작은 것: 손등 160x136(1.18), 레일 끝 134x100(1.34), 손끝 캡 1:1
LONG = [('flood', 318, 28, 1218, 216), ('hydro', 318, 244, 1218, 432), ('mount', 318, 460, 1218, 648),
        ('plate', 318, 676, 1218, 821), ('neon', 318, 849, 1218, 994)]
SMALL = [('lamp', 40, 40, 480, 413), ('brace', 540, 40, 980, 413), ('cap', 1120, 120, 1360, 360),
         ('recv', 40, 520, 440, 818), ('linkc', 568, 520, 968, 818), ('fin', 1096, 520, 1496, 818)]
SUB = [('loadc', 60, 326, 480, 699), ('beacon', 560, 366, 980, 658), ('spike', 1060, 366, 1480, 658)]
SHEETS = {'attach-guide-01': LONG, 'attach-guide-02': SMALL, 'attach-guide-03': SUB}


def main():
    for name, cells in SHEETS.items():
        im = Image.new('RGB', (W, H), MAG); d = ImageDraw.Draw(im)
        for _, x0, y0, x1, y1 in cells: d.rounded_rectangle([x0, y0, x1, y1], radius=14, fill=GRAY)
        im.save(ART / 'layouts' / f'{name}.png')
        (ART / 'layouts' / f'{name}.txt').write_text(''.join(f'{i} {x0} {y0} {x1} {y1}\n' for i, x0, y0, x1, y1 in cells), encoding='utf-8')
        print(name, len(cells))


if __name__ == '__main__':
    main()
