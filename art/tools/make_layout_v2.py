"""새 기준 화면(0B) 요청에 첨부할 배치 그림(layouts/shop-layout-v2.png, 1920x1080 = 월드 480x270의 4배)을 만든다.
바탕 그림 없이 회색 판에 색 상자만 그린다(1A의 그림체가 따라오지 않게). 좌표는 game/js/stage.js와 같다. 글자 없음.
사용: art 폴더에서 `python tools/make_layout_v2.py` (pillow 필요). 색과 물건의 대응은 llm-request.md 8-13."""
from pathlib import Path
from PIL import Image, ImageDraw
ART = Path(__file__).resolve().parent.parent
K = 4
BOX = [  # (x, y, w, h, 색) 월드 좌표
    (136, 59, 209, 137, '#FFFFFF'),   # 손님 창(흰 테두리). 창 바닥 = 카운터 윗면(y 196): 창턱과 카운터가 한 면으로 이어져 물건을 주고받는다(11-18, 본인)
    (5, 3, 105, 59, '#F2B257'),       # 벽 단말기(호박)
    (4, 141, 68, 55, '#3CC86E'),      # CRT(초록)
    (76, 170, 34, 26, '#3C8CF0'),     # 분석 장비 왼쪽(파랑)
    (375, 169, 30, 27, '#3C8CF0'),    # 분석 장비 오른쪽(파랑)
    (297, 179, 20, 17, '#FF3C3C'),    # 호출 벨(빨강)
    (319, 182, 28, 14, '#FF3CC8'),    # 녹음기(분홍)
    (408, 169, 35, 27, '#FF8C1E'),    # 공구함(주황)
    (445, 165, 33, 31, '#FFE600'),    # 가이드북과 서류(노랑)
    (376, 81, 58, 66, '#9B5AF0'),     # 자격패 진열장(보라)
    (150, 92, 180, 90, '#00E6E6'),    # 손님 자리(청록, 창 안)
]
im = Image.new('RGB', (480 * K, 270 * K), '#7A7A7A'); d = ImageDraw.Draw(im)
d.rectangle([0, 196 * K, 480 * K - 1, 270 * K - 1], fill='#5E5E5E')        # 카운터 윗면 선(y 196) 아래
d.line([0, 196 * K, 480 * K, 196 * K], fill='#FFFFFF', width=K)
for i in range(6):                                                       # 서랍 6열 x 3줄(보이는 부분)
    x = round(122 + 39.8 * i)
    for j, y in enumerate([230, 246, 261]):
        d.rectangle([x * K, y * K, (x + 38) * K - 1, (y + 15) * K - 1], outline='#FFFFFF' if j == 0 else '#B4B4B4', width=K)
for x, y, w, h, c in BOX:
    d.rectangle([x * K, y * K, (x + w) * K - 1, (y + h) * K - 1], outline=c, width=K * 2 if c == '#FFFFFF' else K)
im.save(ART / 'layouts' / 'shop-layout-v2.png'); print('shop-layout-v2.png', im.size)
