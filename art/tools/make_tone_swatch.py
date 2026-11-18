"""톤앤매너 v2 색 견본(palette-tone-v2.png)을 만든다. 글자 없음. 칸 넓이가 화면에서 차지할 몫을 나타낸다(위 줄이 가장 넓다).
사용: art 폴더에서 `python tools/make_tone_swatch.py` (pillow 필요). 규칙은 art-spec.md 0절."""
from pathlib import Path
from PIL import Image, ImageDraw
ART = Path(__file__).resolve().parent.parent
ROWS = [  # (줄 높이, [(색, 폭)])
    (150, [('#14161B', 150), ('#22252B', 150), ('#323A3E', 170), ('#43504F', 170), ('#56625F', 150), ('#6E7871', 130)]),  # 바탕: 그늘(무채색)~회청·회녹 벽
    (110, [('#8E958D', 160), ('#B9BCB0', 160), ('#E4D8B2', 200), ('#CDBB8E', 160), ('#DDE6E9', 240)]),                    # 밝은 끝: 금속 밝은 면, 종이·화면, 창 조명(차가운 흰빛)
    (90,  [('#7A4A26', 110), ('#B97A35', 110), ('#F2B257', 140), ('#A0502E', 120), ('#C96B3C', 120), ('#2F7A52', 90), ('#7DFFB2', 70), ('#E0608F', 70), ('#4FD0DC', 70)]),  # 포인트: 호박, 녹·주황, CRT 초록, 네온 둘(작게)
]
W = 920
im = Image.new('RGB', (W, sum(h for h, _ in ROWS)), '#000000'); d = ImageDraw.Draw(im); y = 0
for h, cols in ROWS:
    tot = sum(w for _, w in cols); x = 0
    for i, (c, w) in enumerate(cols):
        x1 = W if i == len(cols) - 1 else x + round(w * W / tot)
        d.rectangle([x, y, x1 - 1, y + h - 1], fill=c); x = x1
    y += h
im.save(ART / 'palette-tone-v2.png'); print('palette-tone-v2.png', im.size)
