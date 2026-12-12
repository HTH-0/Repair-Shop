> **(11-27 정리)** 이 기록에 나오는 탈락·대체된 그림과 다 쓴 안내 그림은 `_private/art-archive/2026-11-27/`(원래 폴더 구조 그대로, 이 컴퓨터에만 있음)로 옮겼다. 목록은 HANDOFF 3절.

# 그림 생성 요청서 v4 (다른 LLM과 동료에게 넘기는 용)

패킷 게임의 픽셀 아트를 다른 LLM으로 만들기 위한 요청서다. 1절의 공통 지시문을 모든 요청 맨 앞에 붙이고, 3절의 요청을 하나씩 보낸다.

- 기준 문서: [../packet-game-core.md](../packet-game-core.md) (1-3-1 가게 위치, 1-7 그림체)
- 상태: 2026-11-14 v4. 트럭을 빼고 "뒷골목 끝자락의 낡은 회선 중계소"로 바꿨다. 그림체는 본인이 고른 기준 그림의 특징(정상 비율, 어두운 바탕에 선명한 네온)으로 바꿨다. 이전 버전의 생성 그림은 모두 쓰지 않는다.
- **작업 방식 (중요):** 그림은 Claude Code가 만든 것이 아니라 **본인이 Gemini와 ChatGPT 웹에서 요청문을 한 물건씩 직접 넣어서** 만들었다(가게 안, 선반, 풍경, 손님 한 명씩 따로). 결과 중 마음에 드는 것을 원본으로 `generated/`에 저장했다. Claude는 ① 요청문을 쓰고 ② 받은 그림을 보고 평가해서 요청문을 고치고 ③ `tools/WindowTools.cs`로 창구에 합성해 확인하는 일만 했다. 그래서 **본인이 실제로 넣은 문장은 Claude가 쓴 것과 조금 다를 수 있다**(특히 ChatGPT에 넣은 손님 요청문은 정확한 문장을 확인하지 못했고, 8-4와 3절 3단계를 기준으로 적었다). 손님은 **새 대화에서 한 명씩** 뽑는다(같은 대화에서 이어서 하면 이전 그림을 복사한다). 수정 요청은 결과 그림을 붙여서 같은 대화에서 한다.
- **11-14 시행착오에서 배운 것:** 이 도구는 좌표와 배치도를 잘 따르지 못하고, 배치도의 색과 점선을 그대로 그려 버렸다. 그래서 좌표를 강제하지 않는다. **마음에 드는 기준 장면이 나오면 그 그림에 시안의 UI 위치를 맞춘다.** 수정 요청("이 그림을 고쳐 줘")도 잘 반영되지 않아서, 고칠 것이 크면 처음부터 다시 뽑는다.

---

## 1. 공통 지시문 (모든 요청 맨 앞에 붙인다)

```
You are making pixel art assets for a small indie game.

SETTING
A cyberpunk megacity where cybernetic eyes and arms only work while connected to a network line.
Rich people use the expensive corporate network; poor people use cheap, illegal back-alley networks.
The player is a licensed network-line technician who runs a small repair shop inside an old, abandoned network relay station
at the far edge of a shabby back-alley district, close to the corporate district.
Customers come to the shop's service window to get their cybernetic eyes and arms customized, repaired,
or checked for suspicious network records (packets).
Tone: dark but a little playful.

STYLE
- Normal adult proportions: the head is about 1/7 of the body height, broad shoulders. NOT chibi, NOT big-head cute style.
  Characters read mainly through silhouette and clothing, faces are small and simple.
- Colors: a dark navy and teal base, with a few highly saturated neon accents (hot pink/magenta, cyan, lemon yellow, red,
  a little orange). Strong contrast between the dark base and the neon, few mid tones. Neon rim light on edges.
- Pixels: chunky, clearly visible pixels. 2-3 flat shade steps per color, no gradients.
  Medium detail: windows as dots, signs as simple icons.
- NOT photorealistic, NOT a painted or rendered look, NOT western comic inking, NOT smooth anime cel-shading.

PIXEL ART RULES
- Every art pixel is a clean solid square block of one flat color, on a visible pixel grid.
- No anti-aliasing, no blur, no soft brushes, no noise, no photographic texture.
- Limited palette, about 32-48 colors in total, shared by all assets.
- No text, letters, numbers, logos, signatures, watermarks or sparkle marks anywhere in the image.
- Do not imitate any existing game, studio, artist or copyrighted character.

OUTPUT
- Sprites and props: one perfectly flat solid magenta #FF00FF background (no vignette, no gradient, no checkerboard pattern).
- If a reference image is attached, follow only what the request says to take from it.
```

**한국어 요약:** 회선이 있어야 의안과 의수가 움직이는 사이버펑크 도시. 주인공은 자격증을 가진 회선 기사로, 기업 구역과 가까운 뒷골목 끝자락의 버려진 회선 중계소를 고쳐 수리점을 한다. 손님은 창구로 와서 커스터마이징, 수리, 패킷 확인을 맡긴다. **그림체: 정상 비율(머리가 키의 약 1/7, 치비 아님), 어두운 남색·청록 바탕에 채도 높은 네온(분홍, 시안, 레몬 노랑, 빨강), 강한 대비, 가장자리 네온 반사광, 큼직한 점, 음영 2~3단계, 디테일은 중간.** 실사, 렌더링 느낌, 서구 만화, 매끈한 애니메이션풍 금지. 부품은 단색 마젠타 배경.

### 참고 그림을 붙일 때 (라이선스 주의)

| 붙여도 됨 | 붙이면 안 됨 |
|---|---|
| 이 요청서로 만들어 채택한 우리 그림(특히 기준 장면) | 다른 게임 스크린샷 |
| Warped City (ansimuz, **CC0** 확인 2026-11-14): 먼 빌딩과 색 참고용 | 출처를 모르는 그림 (그림체 기준 그림도 여기에 해당. 특징만 글로 옮김) |
| | "AI 학습 금지" 조건이 있거나 라이선스를 확인하지 않은 에셋 |

---

## 색감 규칙 v2 (2026-11-17): "칙칙하다"는 평가에 대한 수정

> **(11-18) 가게 안 물건과 UI에는 이 규칙을 쓰지 않는다.** UI 시안 C(core 1-6)에서 "가게 안은 옛 기계 빛, 네온은 창밖에만"으로 정했다. 물건 요청(8-10, 8-11)은 색 견본을 넣지 않고 1A 재질을 따른다. 이 규칙은 손님(네온 반사광)과 창밖에만 쓴다.

**원인 (요청서를 확인한 결과):** 이 요청서의 손님 틀이 "muted, dark colors"라고 지시했고, 수리 장면 요청(9절)은 "가게 그림에서 색을 따라 하라"고 지시했다. 가게 그림이 이미 청록 회색이라, 새 그림이 만들어질수록 그 색을 물려받아 한 가지 색조로 쏠렸다. 거기에 포인트 색이 레몬 노랑과 시안 하나뿐이라 분홍, 보라, 주황이 없다. 코드로 채도를 올려 시험하면(수리 시연 `repair-bench.html`의 색감 버튼) 같은 파랑이 더 진해질 뿐이라 해결되지 않았다.

**고치는 방법:** 색은 **색 견본 그림만** 따르게 한다. 견본은 `palette-neon-v1.png`(삭제됨)(40칸, 글자 없음). 그림자는 회색이 아니라 남보라, 포인트는 마젠타, 시안, 레몬, 주황, 보라를 함께 쓴다.

**앞으로 모든 요청에 추가하는 문장 (첨부: 색 견본 그림):**
```
COLORS
Attached is a palette image. Use ONLY the colors of that palette image, nothing else.
Shadows are deep violet and indigo, NOT gray or green-gray. Use hot magenta and electric cyan as the two main accent colors,
with small amounts of lemon yellow, orange and purple. Every object has a bright neon rim light on one edge and at least one
glowing part (LED, screen or light strip). Avoid gray, beige, olive and muddy mid-tones. Strong contrast between the dark base and the neon.
If another reference image is attached, take ONLY its pixel size and outline from it, never its colors.
```

---

## 2. 화면 구성 (정면 창구형, 좌표는 기준 장면을 받은 뒤 정한다)

배치 그림: `layouts/shop-layout-A.png`(삭제됨) (core 1-6)

| 구역 | 내용 |
|---|---|
| 창구 (위 가운데, 크게) | 중계소 벽에 낸 넓은 점검창, 화면 너비의 절반 이상. 반쯤 걷어 올린 쇠창살. 너머로 골목과 먼 빌딩. 손님 상반신이 한 명씩 |
| 왼쪽 벽 | 날짜·자리세, 소지금 패널을 얹을 조용한 자리 |
| 오른쪽 벽 | 자격패 진열장을 얹을 자리 |
| 카운터 (화면 전체 폭, 넉넉하게) | 창구 아래 선반과 이어진 금속 카운터. 왼쪽 끝 CRT, 양옆에 분석 장비, 오른쪽 끝 서류. 가운데는 비워 둔다 |
| 카운터 아래 | 넓은 부품 서랍장 |

---

## 3. 요청 (순서대로)

### 1단계: 기준 장면 (가게 안)

여러 번 뽑아서 아래 기준으로 하나를 고른다: 창구와 카운터 선반이 틈 없이 이어지는가, 양옆 벽과 아래가 비어 있는가, 공간이 답답하지 않은가, 마젠타가 깨끗한가, 그림체 기준과 맞는가.

```
11-14 시행착오: "절반 이상"이라고 쓰면 창구가 33%로 나왔고, 크기를 바꾸는 수정 요청은 반영되지 않았다. 그래서 픽셀 숫자와 비율을 박고 처음부터 뽑는다. 셔터(철망)는 배경에 그리지 않는다. 따로 만들어 하루가 끝날 때 코드로 내려오게 한다.

```
TASK: BASE SCENE (the inside of the shop)
Canvas: 1920x1080, filling the whole image, no border.
The inside of a small repair shop, seen from behind the counter, looking straight at the service window.

VIEW (very important): a perfectly flat, straight-on front view of ONE wall, like a 2D side-scrolling game background.
NO perspective and NO vanishing point. The left and right edges of the image are plain straight vertical lines.
The counter is a flat horizontal band with perfectly straight horizontal edges (NOT a trapezoid).

THE SERVICE WINDOW is a heavy, industrial transaction hatch cut into a thick wall. It is the main feature.
Measurements in the 1920x1080 image:
- The whole window block (frame included) spans x=410 to x=1510 (about 57% of the width) and y=40 to y=780.
- TWO THICK STEEL POSTS stand on the left and right, each about 50 pixels wide, from y=40 down to y=780.
  Dark blue-gray worn steel, with rust streaks and chipped paint, especially near the bottom.
- A HEAVY TOP BEAM across the top, about 70 pixels tall (y=40 to y=110), dark worn steel with a small rounded
  handle plate in the center, a few rivets, and two tiny red lights at the right end.
- The OPENING between the posts and under the beam is x=460 to x=1460 and y=110 to y=630 (1000 x 520 pixels).
  Fill the whole opening with ONE perfectly flat solid magenta #FF00FF. Nothing is inside it, nothing is drawn over it.
- Below the opening, the wide counter surface continues into the window as one continuous surface (see below).

THE COUNTER (the place where items are exchanged, it must look wide and thick):
- A wide worn metal counter top, seen from slightly above, drawn as a flat horizontal band spanning the FULL width
  of the image, from y=630 to y=780 (150 pixels tall), light blue-gray metal with scratches and rust spots.
  The part of this surface between the posts is the ledge that sticks out through the window to the outside:
  it is the same surface, flush with the bottom of the opening, with no step, no sill and no wall strip.
- Below it a thick dark front edge about 40 pixels tall (y=780 to y=820), then a wide cabinet of many small
  parts drawers, plain and low in detail (y=820 to y=1080).
- The counter top is completely EMPTY: no objects at all.

THE WALLS (left of x=410 and right of x=1510):
- Calm, dark worn metal panels. Left: a small patch panel with a few tiny blinking lights and a few cables.
  Right: a large calm empty panel with only screw holes. Game panels will be placed on the walls later.
- No lamp, no hanging objects, no light cones anywhere in the image.

No characters. No text, no logos, no watermark.
```

### 2단계: 창구 너머 풍경

**첨부하지 않는다.** (11-14: 가게 그림을 첨부하고 "손님이 설 자리", "카운터에 가려진다"고 썼더니 사람과 탁자, 가게 안 케이블 벽을 그려 버렸다. 넣지 않을 물건은 단어 자체를 쓰지 않는다.)

11-14 시행착오: ① 양옆이 골목 벽이면 "골목에 박힌 가게"처럼 보였다. ② 길이 화면 안쪽으로 뻗는 구도(소실점)는 보는 사람이 길 한가운데 서 있는 것처럼 보이고, 우리 가게만 길 끝에 혼자 있는 꼴이 됐다. 그래서 **길 건너편을 정면으로 보는 평면 구도**로 정했다. 우리 가게도 거리의 한 칸이고, 창밖에는 좌우로 지나가는 길과 건너편 이웃 건물, 그 너머 경계와 기업 빌딩이 보인다. 사람은 넣지 않고, 지나가는 사람은 나중에 작은 실루엣을 따로 만들어 코드로 좌우로 걷게 한다.

```
Pixel art background for a small indie game: the view straight across a narrow street at night, at the edge of a poor
slum district in a cyberpunk megacity. Flat front view like a 2D side-scrolling game background: no vanishing point,
no street running into the distance. Everything faces the viewer, parallel to the image.

Layers from near to far:
- Bottom strip: the wet pavement of the narrow street, running left to right across the whole image,
  with puddles reflecting the neon colors. Keep it simple and empty.
- Across the street: only a FEW low, dark, shabby slum buildings seen from the front, standing far apart from each other
  with wide gaps between them (for example three buildings in total). They are mostly dark silhouettes with flat shapes.
  Only three small lit things in the whole row: one glowing street food stall, one small lit window,
  and one small neon sign in hot pink. Nothing else is bright. No laundry, no crowds of air conditioners, no clutter.
- Behind the gaps: a tall chain-link fence with small red warning lights.
- Far background (upper half): the corporate district's huge towers glowing with rows of tiny lit windows,
  cyan and hot pink lights, one tall tower with a red light on top. This is the brightest and most beautiful part of the image.
  The towers are clean and cold compared to the dark slum.
- The picture must be CALM and SIMPLE, with lots of dark empty space. Do not fill every corner.
  (11-14 세 번째 시도: 건물이 빽빽하고 간판, 실외기, 빨랫줄이 가득하면 창구 안에서 정신 사납고 손님이 묻힌다.)

Style: chunky, clearly visible pixels on a clean pixel grid, 2-3 flat shade steps per color, no gradients, no blur.
Dark navy and teal base with a few highly saturated neon accents (hot pink, cyan, lemon yellow, red). Strong contrast.
About 32-48 colors. Not photorealistic, not painted, not western comic, not anime cel-shading.
Canvas 1920x1080, filling the whole image. Nobody in the scene. No rain, no text, no logos, no watermark.
```

### 3단계: 손님 (1명씩)

기준 장면(가게 그림, 마젠타 창이 있는 것)을 첨부한다. 첫 손님은 4절의 1번(노점 상인). **도구는 ChatGPT.** 두 번째 손님부터는 **확정한 노점 상인 그림을 참고로 첨부**해서 점 크기, 윤곽선, 비율, 얼굴의 단순함을 맞추고, 사람은 새로 그리게 한다(같은 대화에서 이어서 하지 말고 새 대화에서).

**비율 기준 (11-14, 본인이 보여 준 다른 게임의 창구 장면을 재어 본 값. 그 그림은 첨부하지 않는다):** 손님은 창 높이의 약 78%를 차지하고, 어깨 너비는 창 너비의 약 42%다. 보이는 상반신에서 머리(모자나 머리카락 포함)가 약 절반을 차지한다(우리 창구에서 합성해 보니 50%는 얼굴이 커 보여서 **약 40%**로 줄이기로 함. 하늘색 외곽선도 쓰지 않고 어두운 남색 1픽셀 윤곽선만)(상반신이 가슴까지 잘려 있어서 머리가 키의 1/7이어도 이렇게 된다). 상반신 그림의 가로 대 세로 비율은 약 0.85(조금 세로로 긺). 우리 창구(구멍 높이 약 116, 창 바닥 선반이 그중 약 30을 덮음)에서는 선반 위로 보이는 높이가 약 86이고, 손님은 그중 약 78%인 약 67을 차지한다. 그래서 손님 그림은 **가로 약 60, 세로 약 75(480x270 기준 디자인 픽셀)**이고, 얼굴은 가로 약 24 픽셀이라 단순하게 그리고 눈과 팔의 기계 파츠를 크고 분명하게(과장해서) 그린다. 이전에 쓴 "머리가 상반신의 1/3"은 머리가 너무 작아지는 값이라 틀렸다.

```
TASK: CUSTOMER BUST
Attached: the shop interior. Use it ONLY for the color palette and the pixel size. Do not draw anything from it.
Canvas: 1024x1280 (4:5, a little taller than wide). One perfectly flat solid magenta #FF00FF background everywhere
(no vignette, no gradient, no noise, no shadows, no checkerboard pattern).
Front view bust, facing the viewer, centered. The figure is cut flat at the bottom edge at about chest level.
Proportions: normal adult proportions. The head, including hair or hat, takes up only about 40% of the visible figure height
(11-14: 50% looked too big in the window). A long visible torso and broad shoulders reaching nearly the full width of the image
at the bottom, with visible arms and sleeves.
Outline: a dark navy outline of about one pixel around the whole figure. NO cyan, blue or any colored outline,
no glow around the silhouette.
The face is small and simple. The character reads through its silhouette, clothing and cybernetic parts.
Colors: use ONLY the colors of the attached palette image. Dark base clothing is fine, but add bold saturated palette colors (violet, magenta, electric blue, teal, orange); avoid gray, beige and olive.
Customer: [4절 손님 표의 외형 한 줄]
[4절 계층별 겉모습 규칙에서 해당 계층 문장]
Neutral expression.
```

### 4단계: 소품, 부품, UI (모두 마젠타 배경)

**배경에 그리지 않고 따로 만드는 것 (11-14):** 누르거나 상태가 바뀌거나 움직이는 물건은 모두 따로 만든다. 배경 그림을 첨부해 같은 그림체로, 마젠타 배경에 물건 하나씩 요청한다.

| 그림 | 설명 |
|---|---|
| **셔터** (하루가 끝날 때 코드로 내려옴) | a closed roll-up shutter seen straight from the front, made of many thin horizontal metal slats, worn and rusty, with a small handle bar along its bottom edge and two small red status lights; about 1100 pixels wide and 700 pixels tall; no text. 배경과 달리 불투명한 직사각형으로 받고, 창구 위로 내려오는 움직임은 코드로 처리 |
| **창 바닥 선반** (손님 위에 얹어 손님이 선반 뒤에 서게 함) | a wide strip of worn light blue-gray scratched metal with rust spots, seen from slightly above as a flat horizontal band, thin darker line along the back edge, thick dark front lip. 1600x300, 마젠타 배경 |
| **매달린 전등** (빛 원뿔과 깜빡임은 코드) | a small industrial hanging work lamp: thin cable from the top, dark steel conical shade, glowing warm yellow bulb. No light cone. 512x768, 마젠타 배경 |
| CRT 분석 단말 (꺼짐, 켜짐 2장) | an old small CRT computer terminal with a keyboard; one version with a dark screen, one with a glowing green screen. Same size and position in both |
| 정보 패널 | a small old wall display with an empty screen (text is drawn by the game) |
| 진열장 | a small wall display shelf with a rack for badges, empty |
| 자격패 | small badge plaques with a simple symbol, no text |
| 부품 6종 x 2등급 | 아래 부품 표. corporate (sleek white-gray casing, thin cyan light) / back-alley (worn, patched, taped, scratched paint). 같은 모양에 색과 마감만 다르게 |
| 패킷 카드 | a small data chip card with gold contact pins |
| 서류 더미 | a clipboard on stacked papers, no readable text |
| 동전 더미 | a few stacked coins |
| 보관함 칸 | a single drawer slot, empty |
| UI 패널, 버튼, 말풍선 | dark metal panel with a thin neon rim, stretchable edges |

**부품 표** (core 1-2-2)

| 파츠 | 부품 | 영어 설명 |
|---|---|---|
| 의안 | 렌즈 | a cybernetic eye lens module, round, with a colored glass lens |
| 의안 | 표시 모듈 | a tiny eye display module, a thin rectangular chip with a small screen face |
| 의수 | 손 | a cybernetic hand (two variants: precise thin fingers / strong thick fingers) |
| 의수 | 관절 모터 | a small cylindrical joint motor with gears |
| 의수 | 외장 덮개 | a curved arm cover plate |
| 의수 | 통신 모듈 | a small network module with a tiny antenna and contact pins |

### AI로 만들지 않는 것

| 항목 | 방법 |
|---|---|
| 한글 글자, 패킷 표 | 공개 한글 픽셀 폰트(Galmuri, 둥근모꼴 등)로 코드가 그림. 패킷 표는 실제 형식 그대로 |
| 네온 깜빡임, 램프 흔들림, 비, 상태등 점멸 | 코드로 처리 |

---

## 4. 손님 외형

역할과 영어 설명은 Claude 초안이다. 본인이 고친다.

### 계층별 겉모습 규칙 (손님 요청마다 해당 줄을 같이 붙인다)

| 계층 | 한국어 | 붙일 문장 |
|---|---|---|
| 뒷골목 (실용) | 낡고 덧댄 파츠, 맞지 않는 부품, 테이프와 전선 | Back-alley network user: worn, patched cybernetic parts, mismatched pieces, exposed wires and tape, scratched paint, practical clothes. |
| 뒷골목 (화려) | 싸지만 튀게 꾸민 파츠, 싸구려 네온 | Back-alley network user who shows off: cheap but flashy implants with bright pink or green neon glow, loud colors. |
| 기업망 (일반) | 매끈한 규격품, 차가운 흰색과 회색, 얇은 시안 빛 | Corporate network user: sleek standard-issue implants, clean white-gray casing, thin cyan light line, neat clothes. |
| 부유층 | 파츠를 숨기거나 고급 소재로 감춤, 금색 포인트 | Wealthy corporate user: implants hidden under skin-tone covers or luxury materials, small gold accents, expensive clothes. |

### 손님 표

| # | 손님 (가칭) | 회선 / 계층 | 파츠 | 외형 한 줄 (요청에 붙임) |
|---|---|---|---|---|
| 1 | 노점 상인 | 뒷골목 (실용) | 결제 스캐너가 달린 싸구려 의안 | middle-aged street vendor, short brown hair, thick brown beard, green scarf, dark red-brown jacket, friendly; one cheap patched cybernetic eye with a small scanner lens and a red glowing lens |
| 2 | 배달 라이더 | 기업망 (일반) | 길 안내 의안 | young courier, olive-gray hooded jacket with magenta lining, delivery bag strap; one sleek white cybernetic eye with a thin cyan line |
| 3 | 클럽 댄서 | 뒷골목 (화려) | 피부 아래 조명 임플란트 | lavender-pink spiky hair with small studs, sleeveless blue-gray vest, lively; glowing pink light implants on the cheekbones and collarbone |
| 4 | 대학생 | 뒷골목 (실용) | 직접 단 청각 임플란트 | long olive-brown hair, lavender-purple hoodie, youthful; a small DIY ear implant with a taped wire |
| 5 | 부두 노동자 | 뒷골목 (실용) | 산업용 의수 (어깨까지 보임) | long messy dark-brown hair and beard, rough brown clothes, tired; heavy industrial cybernetic shoulder and arm with scratched yellow paint |
| 6 | 은퇴 용병 | 뒷골목 (실용) | 구형 군용 의수 | gray-brown full beard, hooded dark-gray coat with pale blue edge, wistful; an old olive-drab military cybernetic arm, worn and dented |
| 7 | 기업 말단 직원 | 기업망 (일반), 몰래 옴 | 업무용 의안 | gray hair, neat gray jacket with white shirt, serious, slightly nervous; sleek white-gray eye implant |
| 8 | 무면허 정비사 | 뒷골목 (실용) | 직접 개조한 턱 파츠 | orange-brown hair and beard, brown work jacket, goggles on forehead; mismatched custom cybernetic jaw plate |
| 9 | 잠복 수사관 | 기업망 (일반), 평범하게 위장 | 평범한 의안 | auburn hair, dark coat, light blue shirt collar, ordinary and polite; one plain standard cybernetic eye |
| 10 | 도망친 연구원 | 직접 연결 | 머리띠로 가린 관자놀이 접속 단자 | brown hair with a purple headband, light mint shawl, tired but kind; a small neural port at the temple partly hidden by the headband |
| 11 | 노인 | 기업망 (일반) | 의안과 보청기 | bald older man with ruddy complexion, pale teal collar, calm; a white hearing implant behind the ear |
| 12 | **부품 상인** (2일마다 옴) | 뒷골목, 기업 물건도 몰래 다룸 | 금도금 손가락 파츠 | red-bearded man in a wide-brim dark hat, white shirt with a red tie, smug merchant smile; gold-plated cybernetic fingers; a small case of parts on a shoulder strap |
| 13 | 부유층 손님 | 부유층 | 피부색 덮개로 숨긴 파츠 | blond hair, dark navy expensive clothing, confident, impatient; implants hidden under skin-tone covers with a thin gold seam |
| 14 | 마스크 쓴 손님 | 뒷골목 (화려) | LED 마스크 | dark hood with blue-gray highlights, lower face covered by a cheap mask with small green LEDs, sly |
| 15 | 후드 쓴 손님 | 뒷골목 (실용) | 낡은 목 접속 단자 | yellow-tipped deep hood, dark coat, gray scarf, orange stubble, suspicious but not scary; an old worn port on the neck |

- 진상은 따로 정한 인물이 아니라 일반 손님에게 붙는 성격이다(core 1-2-5). 진상일 때는 표정 변형만 쓴다.

---

## 5. 후처리 (받은 그림을 게임에 쓸 수 있게 만드는 순서)

받은 PNG를 폴더(`generated/`)에 넣으면 Claude가 스크립트로 처리한다.

1. 마젠타 배경을 투명으로 바꾼다. (11-14 시험: 마젠타에 옅은 얼룩이 있어도 지워졌고, 떨어져 있는 워터마크도 함께 걸러졌다. 창 모서리처럼 좁은 곳에는 마젠타가 조금 남아서 범위를 넓혀야 한다.)
2. 격자 정리: 점 크기를 감지해 진짜 격자에 맞춘다.
3. 기준 해상도로 줄인다.
4. 공통 팔레트 하나로 색을 맞춘다.
5. 투명 PNG로 저장한다.
6. 어색한 곳이 남으면 그때만 손으로 고친다.

---

## 6. 확인 기준 (그림을 받을 때마다)

1. 그림체 기준(정상 비율, 어두운 바탕에 선명한 네온, 큼직한 점, 음영 2~3단계)과 맞는가
2. 점이 격자에 맞는가, 다른 그림과 점 크기가 같은가
3. 색이 팔레트 안에 있는가
4. 손님이 배경에 묻히지 않는가
5. UI와 글자를 방해하지 않을 만큼 단순한가 (UI 자리, 소품)
6. 그림 안에 글자, 로고, 워터마크가 없는가
7. 창구와 카운터가 이어져 있는가 (기준 장면)

---

## 7. 생성 기록 (공개할 때 AI 사용을 밝히는 근거)

채택한 그림만 적는다. 결과 파일은 `generated/`에 `단계-이름-번호.png`로, 후처리한 최종본은 `final/`에 둔다.

| 날짜 | 도구(모델 이름) | 요청 단계 | 프롬프트 요지 / 바꾼 점 | 결과 파일 | 메모 |
|---|---|---|---|---|---|
| 2026-11-14 | Gemini | 1단계 가게 안 | 평면 정면 + 굵은 기둥, 보, 마젠타 창 (여러 번 수정 요청) | `generated/1A-shop-05.png` | 채택. 선반은 별도 |
| 2026-11-14 | Gemini | 창 바닥 선반 | 마젠타 배경에 선반 하나 | `generated/1D-ledge-01.png` | 채택. 양 끝이 비스듬해서 게임에서 4% 잘라 씀 |
| 2026-11-14 | Gemini | 2단계 풍경 | 길 건너 건물을 크고 가깝게, 먼 빌딩 | `generated/1C-view-04.png` | 채택 |
| 2026-11-14 | Gemini | 3단계 손님(노점 상인) | 머리 절반 비율. 하늘색 외곽선, 얼굴이 큼 | (캡처본만) | 폐기 |
| 2026-11-14 | Gemini | 3단계 손님(노점 상인) 재요청 | 머리 40%, 외곽선 금지. 같은 대화에서 이어서 해서 이전 그림을 거의 복사함 | (캡처본만) | 폐기 |
| 2026-11-14 | ChatGPT | 1단계 가게 안 (첨부 없이 글만) | 비율(%)로 쓴 위치 지시 | (캡처본만) | 폐기. 위치와 크기는 정확히 따랐지만(창 너비 약 56%, 두꺼운 카운터 띠), 케이블과 장비와 조명이 없어서 밋밋한 UI 시안처럼 나옴. 분위기는 제미나이가 더 나음 |
| 2026-11-14 | ChatGPT | 3단계 손님(부두 노동자) | 노점 상인 그림을 참고로 첨부, 새 사람 요청 | (캡처본만) | 수정 필요: 비율, 의수 좋음. 참고 그림의 붉은 의안이 따라 들어옴, 옷 색이 노점 상인과 비슷 |
| 2026-11-14 | ChatGPT | 3단계 손님(부두 노동자) 수정 | "의안 없음, 옷을 청회색으로" 수정 요청 | `generated/1B-dockworker-01.png`(원본 저장 필요) | **후보**. 수정 요청이 잘 먹힘 |
| 2026-11-14 | **ChatGPT** | 3단계 손님(노점 상인) | 같은 요청문(머리 40%, 어두운 윤곽선). 머리가 작고 어깨가 넓게 나옴, 점은 더 굵음 | `generated/1B-vendor-06.png`(원본 저장 필요) | **후보**. 비율 지시는 ChatGPT가 더 잘 따름 |
| 2026-11-17 | ChatGPT | 3단계 손님(배달 라이더) | 노점 상인 그림만 첨부, 8-4 틀 + 손님 줄. 첫 결과는 머리 모양이 노점 상인과 겹침(흐트러진 짧은 갈색 머리). 수정 요청으로 머리만 "짧은 언더컷 + 가는 자홍 줄"로 바꿈 | `generated/1B-courier-01.png`(원본 저장 필요) | **후보(괜찮다고 판단)**. 머리 비율은 눈으로 약 47%로 좋아졌고 머리 너비는 어깨의 약 0.29. 옷과 얼굴 중 보라 계열 포인트(안감, 소매 줄, 머리 줄)가 많아 누끼 때 순수 #FF00FF만 따도록 주의 |
| 2026-11-17 | ChatGPT | 조합식: 머리 시트(8칸) | 색 견본 첨부, 색감 규칙 v2, 정렬 규칙(턱 62%, 목 22%) | `generated/4A-heads-01.png` | **괜찮음.** 색이 살아나고 크기와 목 끝선이 맞음. 6번 긴 머리는 뒤쪽 머리카락 층 분리 필요, 8번 올리브 피부 보정 필요 |
| 2026-11-17 | ChatGPT | 조합식: 몸통 시트 1(6칸) | 색 견본과 머리 시트 첨부 | `generated/4B-torsos-01.png` | 품질은 괜찮으나 실루엣과 색(보라 쏠림)의 다양성 부족. 칼라 구멍이 요청(약 55px)보다 큼(약 100px)이라 몸통마다 앵커를 재서 보정 |
| 2026-11-17 | ChatGPT | 조합식: 몸통 시트 2(6칸) | 몸통 시트 1을 크기 참고로 첨부, 실루엣 6종과 주색 6종 지정 | `generated/4B-torsos-02.png` | **괜찮음.** 맨팔 2벌(탱크톱, 점프슈트), 실루엣과 색이 갈림. 포토 칼라 구멍이 좁아짐 |
| 2026-11-17 | ChatGPT | 조합식: 파츠 시트 1(12칸: 의안 6, 귀 3, 턱, 목 단자, 관자놀이 단자) | 색 견본과 머리 시트 첨부, 점 크기를 머리 시트에 맞추라고 지시 | `generated/4C-parts-01.png` | **괜찮음(조건부).** 12개가 따로 나옴, 색 좋음. 그러나 크기가 요청(의안 80~100px)의 약 2배(150~190px). 후처리에서 공통 점 격자로 줄여 맞출 예정. 1번과 5번은 한 눈 임플란트보다 바이저처럼 보이고, 11번 목 단자는 고리처럼 보임, 3번 피부색 덮개는 피부색별로 색을 바꿔야 함 |
| 2026-11-17 | ChatGPT | 조합식: 소품 시트 1(12칸: 마스크, 방독면, 고글, 머리띠, 헤드셋, 캡, 안경, 밴드, 얼굴 네온선, 귀걸이, 중절모, 목 스카프) | 색 견본과 머리 시트 첨부, "지난번에 2배로 나왔으니 절반 크기로" 지시 | `generated/4D-accessories-01.png` | **괜찮음.** 크기가 이번에는 요청대로 줄어듦(마스크, 안경, 고글은 요청과 거의 같음). 모자류(캡, 머리띠, 중절모)는 요청(280~300px)보다 약간 작아 코드에서 키우면 됨 |
| 2026-11-17 | ChatGPT | 조합식: 의수 시트 1(12칸: 전체 팔 6종 + 팔뚝 6종) | 색 견본과 몸통 시트 2 첨부, 폭 약 95px, 높이 330/175px, 손 없이 손목에서 자르라고 지시 | `generated/4E-arms-01.png` | **괜찮음(조건부).** 12개가 따로 나옴, 손 없이 손목에서 끊김, 색과 질감 좋음. 그러나 크기가 요청보다 큼(전체 팔 약 125x400, 팔뚝은 약 120x295로 요청 175보다 훨씬 김)이고 팔이 곧게 서지 않고 약간 휘어 있음. 몸통의 맨팔 위에 그대로 얹으면 원래 팔이 비어져 나오므로 맨팔을 잘라 낸 몸통 층이 필요(코드에서 피부색 영역을 잘라 냄) |

---

## 8. 확정한 그림을 만든 그대로의 요청문 (다른 컴퓨터나 새 대화에서 다시 만들 때)

확정한 그림은 `generated/`에 원본이 있으므로 **다시 만들 일이 없으면 이 절은 쓰지 않는다.** 아래는 그 그림을 얻은 실제 순서와 요청문이다. 3절의 요청문은 "처음 시도"이고, 이 절의 것이 결과가 나온 것이다.

### 8-1. 가게 안 (`1A-shop-05.png`, 제미나이)
처음부터 한 번에 나오지 않았다. 순서는 이렇다.
1. 3절 1단계 요청문(글만, 첨부 없음)으로 **평면 정면 + 창이 큰 가게**를 뽑는다. 틀이 얇고 창 안에 전등, 셔터 상자 같은 것이 섞여 나오기 쉽다.
2. **전등과 군더더기 지우기** (1번 결과 첨부). 물건 지우기와 색 바꾸기는 이 도구가 잘한다.
```
Edit this image. Keep the window size and position, the counter, the drawers, the walls and the pixel style exactly the same.
Only make these changes:
1. Remove the hanging lamp completely: the lamp, the cable it hangs from, its warm glow and its light cone.
2. Remove the small tan rectangle at the top center of the opening.
3. The magenta inside the opening must be ONE perfectly flat solid #FF00FF everywhere, with nothing drawn over it.
4. Remove the sparkle mark in the bottom right corner.
Do not change anything else.
```
3. **기둥, 보, 벽 두께 덧붙이기** (2번 결과 첨부). 구조(창 크기)는 건드리지 않는 수정만 먹힌다.
```
Edit this image. Keep the magenta window opening exactly the same size and position, keep the flat magenta #FF00FF exactly as is,
and keep everything else (the counter, the drawers, the walls, the colors, the pixel size) exactly the same.
Only add details to the thin frame around the magenta window:
1. Left and right of the magenta opening, make the frame into two THICK vertical steel posts, each about 4% of the
   image width, from the top of the opening down to the counter. Dark blue-gray worn steel with rust streaks and chipped
   paint, especially near the bottom. The posts may grow outward into the wall, but the magenta opening must not get smaller.
2. Above the magenta opening, add a HEAVY horizontal steel beam, about 12% of the window height, running between the posts,
   with a small rounded handle plate in the center, a few rivets, and two tiny red lights at the right end.
   Place the beam above the opening, not over the magenta.
3. Add a thin dark inner shadow along the inside top and sides of the opening, so that the window looks like a thick hole
   cut into the wall, not a flat screen hanging on the wall.
4. Remove the sparkle mark in the bottom right corner.
Do not change anything else.
```
4. **창 바닥 박스 없애기** (3번 결과 첨부). 선반을 창 안에 상자로 그리면 이 요청으로 상자 앞면을 지운다. 결과는 카운터와 이어진 얇은 면이다(선반 두께는 별도 그림 8-2로 보강).
```
Edit this image. Keep the posts, the top beam, the magenta window opening above the ledge, the walls, the counter,
the drawers and the pixel style exactly the same. Only fix the ledge at the bottom of the window.
Right now the ledge looks like a separate box sitting on the counter: it has a thin light top edge and a tall
blue-gray vertical front panel below it. Change it like this:
1. Remove the blue-gray vertical front panel completely.
2. Repaint that whole area (from the ledge's top edge down to the counter top below it, between the two posts) as ONE
   wide, deep, flat surface of the same light blue-gray worn scratched metal as the counter top, so that the ledge and the
   counter top below it are one single continuous surface with no dividing line, no step and no vertical face.
3. Draw only a thin darker line along the back (top) edge of this surface, where it meets the magenta opening.
4. Keep the magenta above the back edge as one perfectly flat solid #FF00FF.
5. Remove both sparkle marks in the bottom right corner.
Do not change anything else.
```

### 8-2. 창 바닥 선반 (`1D-ledge-01.png`, 제미나이, 가게 그림 첨부)
```
Pixel art game sprite on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
The attached image is the shop; use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
Draw ONE object: the ledge of a service window, a wide, DEEP strip of worn light blue-gray scratched metal with a few
rust spots and scratches, seen from slightly above as a flat horizontal band with perfectly straight horizontal edges.
- Canvas 1600x440. The strip fills the full width of the canvas and the lower part of the canvas: about 360 pixels tall,
  so it is DEEP, with a large flat top surface about 290 pixels tall.
- The left and right ends are cut perfectly STRAIGHT and VERTICAL (the tool still draws them slanted; the game trims 4%).
- A thin darker line along the back (top) edge, and a thick dark front lip about 50 pixels tall along the bottom edge.
- Magenta everywhere else.
Style: chunky pixels, 2-3 flat shade steps, no gradients, no blur, no text, no watermark, no sparkle mark.
```
반짝이가 남으면 결과를 붙이고 `Remove only the small sparkle mark on the right side. Do not change anything else.`

### 8-3. 창밖 풍경 (`1C-view-04.png`, 제미나이, 첨부 없음)
3절 2단계의 "건물을 작게, 사이를 띄움" 요청문은 풍경이 **너무 멀어 보여서** 버렸다. 쓴 것은 건물을 크고 가깝게 한 이 요청문이다.
```
Pixel art background for a small indie game: the view straight across a narrow street at night, at the edge of a poor
slum district in a cyberpunk megacity. Flat front view like a 2D side-scrolling game background: no vanishing point,
no street running into the distance. Everything faces the viewer, parallel to the image.
The slum buildings are CLOSE to the viewer, because they are just across a narrow street. They are large.
Layers from near to far:
- Bottom strip: the wet pavement of the narrow street, only about 8% of the image height, running left to right.
- Across the street: a row of three or four shabby slum buildings seen from the front, standing close together with small
  gaps. They are BIG: each is about 45-55% of the image height, with visible details: worn walls, a rolling shutter,
  a glowing street food stall with an awning and steam at ground level, a few small lit windows, hanging cables,
  and one small neon sign with a simple icon (no text) in hot pink. Mostly dark shapes; only a few small bright things.
- Behind the roofs: a tall chain-link fence with small red warning lights, and above and behind it the corporate district's
  huge towers rising above the rooftops, glowing with rows of tiny lit windows, cyan and hot pink lights,
  one tall tower with a red light on top. The towers are far away and take only the upper part of the image.
- Keep the picture calm: not cluttered, lots of dark flat wall areas.
Style: chunky, clearly visible pixels on a clean pixel grid, 2-3 flat shade steps per color, no gradients, no blur.
Dark navy and teal base with a few highly saturated neon accents (hot pink, cyan, lemon yellow, red). Strong contrast.
About 32-48 colors. Not photorealistic, not painted, not western comic, not anime cel-shading.
Canvas 1920x1080, filling the whole image. Nobody in the scene. No rain, no text, no logos, no watermark.
```

### 8-4. 손님 (ChatGPT, 새 대화에서 한 명씩)
- **첫 손님(노점 상인, `1B-vendor-06.png`):** 3절 3단계 요청문 + 가게 그림 첨부. 머리 약 40%, 허리께에서 잘림, 어두운 남색 1픽셀 윤곽선(하늘색 외곽선 금지).
- **두 번째 손님부터:** 확정한 노점 상인 그림만 첨부하고 아래 틀을 쓴다. 손님 설명 줄만 바꾼다. 참고 그림의 특징(붉은 의안)이 따라오므로 **"이 사람에게는 없는 것"을 명시**한다.
```
REFERENCE
The attached image is another customer of the same game. Match its pixel size, its dark outline, its proportions
(small head, broad shoulders, long torso), its simple face and its dark outline exactly. Take the COLORS only from the attached palette image, not from the reference person.
Do NOT copy that person: draw a completely NEW person as described below.

STYLE
- Normal adult proportions. The head, including hair, takes up only about 40% of the visible figure height.
  The head width is only about a third of the shoulder width.
- Chunky, clearly visible pixels on a clean pixel grid, 2-3 flat shade steps per color, no gradients, no blur.
  Use ONLY the colors of the attached palette image. Dark base clothing with bold saturated neon accents; avoid gray, beige and olive mid-tones.
- Outline: a dark navy outline of about one pixel around the whole figure. No cyan, blue or colored outline, no glow.
- The face is small and simple (small dot-like eyes, small mouth). The cybernetic part is drawn LARGE and clear.
- NOT photorealistic, NOT a painted or rendered look, NOT western comic inking, NOT smooth anime cel-shading.
- No text, letters, numbers, logos, watermarks or sparkle marks.

TASK: CUSTOMER BUST
Canvas 1024x1280 (4:5). One perfectly flat solid magenta #FF00FF background everywhere
(no vignette, no gradient, no noise, no shadows). Front view bust, facing the viewer, centered,
cut flat at the bottom edge at about waist level.
Customer: [4절 손님 표의 외형 한 줄]. [이 사람에게 없는 것을 명시: 예) This man has NO cybernetic eye.]
```
- **배달 라이더(`1B-courier-01.png`)의 설명 줄(2026-11-17, ChatGPT):** `a young courier, olive-gray hooded jacket with magenta lining, a delivery bag strap across the chest. One sleek white cybernetic eye with a thin cyan line (the eye is white, NOT red). The other eye is a normal human eye. This person has NO beard. Corporate network user: sleek standard-issue implants, clean white-gray casing, thin cyan light line, neat clothes. Neutral expression.` 첫 결과의 머리가 노점 상인과 비슷해서 아래 수정 요청으로 머리만 바꿨다(잘 먹힘).
```
Edit this image. Keep everything exactly the same: the pixel size, the dark navy outline, the proportions, the face, the white cybernetic eye with the cyan line, the olive-gray hooded jacket with the magenta lining, the bag strap, and the magenta background.
Only change the hair: replace the messy swept hair with a neat short undercut, with very short buzzed sides and a short, flat, swept-back top, in dark gray-black, with one thin magenta streak. The hair must be clearly shorter and a smaller silhouette than before. Do not change anything else.
```
- **다양성 규칙(11-17):** 머리 실루엣이 겹치지 않게 손님마다 다르게 쓰고, 의안 같은 파츠의 좌우 위치도 바꾼다(지금까지 의안은 둘 다 보는 사람 기준 오른쪽). 처음 결과가 겹치면 새로 뽑지 말고 수정 요청으로 머리만 바꾼다.
- **부두 노동자(`1B-dockworker-01.png`)의 설명 줄:** `a tired dock worker. Long messy dark-brown hair and a rough dark-brown beard, rough work clothes with the sleeves torn off. His left arm (on the viewer's right) is a heavy industrial cybernetic arm and shoulder, clearly visible from the shoulder down to the elbow, made of thick dark steel plates with scratched yellow paint, exposed pistons and small rust spots. The other arm is normal. A weary, tired expression.`
- 처음 결과에 의안이 따라 들어오고 옷이 갈색이어서, **수정 요청**으로 고쳤다(결과를 붙임, 이 수정은 잘 먹힘).
```
Edit this image. Keep everything exactly the same, the pixel size, the outline, the proportions, the hair, the beard,
the cybernetic arm and shoulder, and the magenta background.
Only change two things:
1. Replace the red cybernetic eye on the right side of the face with a normal human eye, matching the other eye.
   This man has NO cybernetic eye.
2. Recolor the sleeveless vest and the shirt from brown to dark gray-green work clothes (muted, dark).
Do not change anything else.
```
- **투명 배경 시험(아직 안 해 봄, ChatGPT만):** 위 틀의 `Canvas` 문장을 `Output a PNG with a REAL transparent background (true alpha channel). Do not draw any background color, no magenta, no checkerboard pattern, no shadow, no glow.`로 바꿔 본다. 제미나이에 투명을 요청하면 체크무늬를 그려 넣으니 쓰지 않는다.
---

### 8-5. (대안, 보류) 얼굴별 상반신 세트 시트 (ChatGPT)

**왜:** 머리 시트와 몸통 시트를 따로 뽑아 합치니 목이 칼라에 안 가려지고 점 크기가 달라 이질감이 났다(합성 시험 결과). 그래서 **얼굴 하나에 어울리는 옷 3벌을 상반신 한 장으로 같이** 뽑는다. 파츠와 소품(안경, 마스크, 모자 등)은 지금 시트를 그대로 얹는다(얼굴별 허용 목록).
**첨부:** ① `palette-neon-v1.png` ② `generated/4A-heads-01.png`(얼굴과 머리 모양과 피부색 참고용)
**시트 하나 = 얼굴 2개 × 옷 3벌 = 6칸(3열 2행, 한 칸 512x512).** 같은 줄은 같은 사람이다.

```
(맨 앞에 8절 공통 지시문과 색감 규칙 v2의 COLORS 문장을 붙인다)

REQUEST
Make ONE sprite sheet (1536x1024, flat magenta #FF00FF background): 6 cells in a 3-column x 2-row grid, each cell 512x512 pixels.
Each cell is a front-facing bust of ONE customer: head, shoulders, torso and sleeves, cut off flat at the waist. No legs, no hands (sleeves end at the cuffs).
Each row is the SAME person drawn three times in three different outfits. The face, hair, hair color and skin tone must be exactly identical in all three cells of a row.
The attached heads sheet is the reference for the faces: row 1 is head #5 (young man, spiky black hair with a blue highlight, dark brown skin),
row 2 is head #4 (old woman, silver hair in a bun, wrinkled tan skin). Take only the face, hair and skin tone from it, at the same pixel size. Pixel blocks are about 11 px.

LAYOUT OF EVERY CELL (identical in all 6 cells, so they can be stacked and cut by code)
- Horizontally centered. Top of the hair at y = 40 px, chin at y = 250 px, shoulders at y = 290 px, cut at y = 480 px. Shoulders about 330 px wide.
- NO visible neck. The chin rests directly on the collar, and the collar or scarf covers the throat. The jaw outline overlaps the top of the collar slightly.
- Faces simple and small, calm neutral expression, no accessories, no glasses, no hats, no masks, no earrings, no eye or ear gadgets (those are added later).
- Long sleeves or short sleeves, but the arms must hang straight down at the sides, close to the body, ending at a cuff or glove. No bare forearms.

ROW 1 (young man, three outfits): 1) bright cyan puffer jacket with dark navy sleeves; 2) yellow work coverall with dark suspenders; 3) dark violet hooded jacket with an orange crossbody strap.
ROW 2 (old woman, three outfits): 1) hot magenta wool poncho with a high collar; 2) dark navy tailored jacket with thin gold trim over a white shirt; 3) brown utility vest over a purple sweater.

Each outfit uses a clearly different main color and silhouette. Neon rim light on the right edge of every figure.
No text, no letters, no numbers, no watermark.
```

**받은 뒤:** 칸을 자르고 마젠타를 따서 `art/final/`로 보내고, 칸마다 눈 위치와 칼라 위쪽을 재서 합성 화면의 "얼굴 세트" 방식으로 바꾼다(머리와 몸통을 따로 붙이지 않음). 첫 시트가 괜찮으면 나머지 얼굴 6개를 같은 틀로 뽑는다(시트 3장 더).

### 8-6. 일상복 몸통 시트 3, 4 (ChatGPT, 2026-11-17, 평범한 옷 12벌)

**방향(본인 11-17):** 몸통 12벌이 개성 강한 복장이라 반복이 눈에 띄므로 **평범한 사이버펑크 일상복**을 추가한다. 세계관은 작은 소품 한 가지만 얹는다. **첨부:** 색 견본 `palette-neon-v1.png`, 크기 참고로 `generated/4B-torsos-02.png`. 시트 3은 속에 입는 평범한 상의 6벌, 시트 4는 겉옷과 일하는 사람 옷 6벌. 요청 앞에 8절 공통 지시문과 색감 규칙 v2의 COLORS 문장을 붙인다(채팅에 전문을 이미 합쳐 준 적 있음).

공통 규격(두 시트 모두): 3열 2행 6칸, 한 칸 512x512, 정면, 머리 없음, 목 구멍 중심 x=256 y=60 폭 약 90px(속은 단색 어두운 남색, 머리를 나중에 얹어 가림), 어깨 폭 약 400, 허리에서 평평하게 잘림(y=450), 팔은 몸 옆으로 곧게 내려 소매 끝(손목)에서 끝남, 손 없음, 맨팔 없음(전부 긴팔), 칸마다 주색이 다름, 평범하고 낡지 않은 옷, 세계관 소품은 옷당 하나만.

**시트 3 (속에 입는 평범한 상의):** 1 민무늬 긴팔 티(하늘색) 2 라운드 니트 스웨터(주황, 가슴에 작은 시안 줄) 3 터틀넥(분홍) 4 후드를 내린 맨투맨(남보라, 소매 끝 시안 반사 띠) 5 단추 셔츠(레몬 노랑, 윗단추 두 개 풀림, 가슴에 작은 신분증 카드) 6 카디건을 연 모습(보라 카디건 + 안에 흰 티)

**시트 4 (겉옷과 일하는 사람):** 1 짧은 블루종 점퍼(청록) 2 데님풍 재킷(파랑, 어깨에 수선 천 조각 하나) 3 윈드브레이커 지퍼 턱까지(검은 남색 + 소매에 반사 띠) 4 캐주얼 블레이저(짙은 보라, 가슴 주머니) 5 작업 점퍼(겨자색, 가슴 주머니 두 개) 6 배달 조끼(빨강 조끼 + 남색 긴팔, 조끼 가슴에 작은 아이콘 패치)

### 8-7. 기준 화면 (Gemini, 2026-11-17, 목표 그림이며 게임 재료가 아님)

**목적:** 배경, UI, 카운터 물건, 손님을 다 얹은 완성 화면 한 장으로 톤앤매너(밝기, 색, UI 모양)를 정한다. 이 그림에서 색 목록과 UI 규칙을 뽑아 `art-spec.md`에 적고, 그 뒤의 모든 재료 요청에 이 그림을 첨부한다. 마음에 들 때까지 여러 번 뽑아도 된다.
**첨부 3장:** ① `generated/1A-shop-05.png`(배경) ② `layouts/shop-layout-C.png`(배치, 실제 배경 위에 상자를 그린 그림) ③ `palette-neon-v1.png`(포인트 색)
**결과 저장:** `generated/0A-styleframe-01.png`(번호를 올려 가며)

```
Make ONE finished game screenshot mockup, 16:9, for a small pixel art game about a cyberpunk repair shop.

ATTACHMENTS
- Image 1 is the background: the inside of the shop, seen straight from the front, with a big service window in the middle.
  Keep this room exactly: same walls, posts, beam, counter, drawers, same pixel size, same drawing style. Fill the magenta window with a night street view.
- Image 2 is the SAME background with yellow and blue boxes showing where each element goes. Place every element inside its box.
  Image 2 is only a guide; do NOT copy its boxes, colors or labels.
- Image 3 is a palette. Use it ONLY for the neon accent colors of the UI and the props.

WHAT TO ADD (all drawn in the SAME pixel size and style as image 1: chunky pixels, few outlines, flat shading, no gradients)
1. Behind the window: one ordinary customer, a front-facing bust from the waist up, standing close to the window. Plain everyday cyberpunk clothes.
   Lit softly from the front by the shop's lamp and from behind by cyan and pink street neon (rim light). Not brighter than the props.
2. Inside the top of the window: one white speech bubble with a small tail pointing to the customer, holding two short gray placeholder bars instead of text.
3. Top left, floating over the cables: one game UI panel (not a wall object) for the date, rent, money and reputation.
   A dark translucent indigo panel with a thin cyan neon edge, four small rows with tiny icons and gray placeholder bars instead of text.
4. Right wall: on the empty steel plate right of the window, a license display case, a glass-fronted metal cabinet with two small glowing license plates and several empty slots.
5. On the counter LEFT of the window: an old CRT terminal with a glowing green-cyan screen, and a small analysis device next to it.
   On the counter RIGHT of the window: a small analysis device, a metal toolbox, and a pile of papers with a thick manual on top.
   On the front of the counter just below the right corner of the window: a desk call bell and a small cassette-style voice recorder with a red light.
   The counter area directly in front of the window stays EMPTY.
6. Keep the existing drawer cabinet under the counter (6 drawers per row). The top row has open, usable drawers with a few small parts visible;
   the lower rows are locked behind dark metal covers with small padlock marks.
7. One small hot-pink neon sign (simple icon, no letters) on the left wall above the CRT, softly lighting the wall around it.

MOOD
- The room stays dark and calm (deep teal, indigo). Color and light come from the props, the screens, the neon sign and the street.
- Clickable things (CRT, bell, recorder, toolbox, papers, drawer) have a thin bright edge so they read as usable.
- No text, no letters, no numbers, no logos, no watermark, no sparkle mark anywhere.
```

**받으면 확인할 것(Claude):** ① 배경 구조(창 위치와 크기, 카운터, 서랍)가 원본과 같은지 수치로 비교 ② 배치 B대로 물건이 놓였는지 ③ 점 크기가 배경과 같은지 ④ 손님이 떠 보이지 않는지(밝기 비교) ⑤ 글자와 워터마크가 없는지. 판정은 본인이 "괜찮다 / 별로다"로.

**8-7 결과 (2026-11-17):** 3번 시도해 3번째를 **기준 화면으로 확정**했다(`generated/0A-styleframe-03.png`, 1672x941). 1번째는 서랍이 4칸, 2번째는 창 위치가 약 25px 어긋나고 네온 간판이 랙을 가렸다. 3번째는 요청문에서 **서랍 6칸, 창 크기와 위치 고정, 점 크기, 반짝이 금지, 사이버펑크 손님**을 덧붙였고 네온 간판(7번 항목)은 본인이 뺐다. 위 요청문의 1번(손님)은 3번째 시도에서 다음으로 바꿨다: `one customer ... Clearly cyberpunk, but a regular shop visitor, not a hero: a high-collar techwear jacket with a thin reflective cyan stripe on the sleeve, short asymmetrical hair with one pink dyed streak, a small glowing earpiece device on one ear, and a small port-like chrome plate at the neck. No large implants, no weapons, no mask.` 규격은 [art-spec.md](art-spec.md).

### 8-8. UI 재료 (Gemini, 2026-11-17, 마젠타 배경, 새 대화에서 한 장씩)
**공통:** 첨부는 ① `0A-styleframe-03.png` ② (틀 이후부터) `1E-uipanel-01.png`(점 크기와 테두리 기준) ③ `palette-neon-v1.png`. 문장 구조는 `ATTACHMENTS`(이 그림에서 무엇만 가져올지) → `DRAW`(그릴 것, 안은 비운다) → `STYLE`(굵은 점, 2~3단 음영, 글자와 반짝이 금지). **빈 틀만 뽑고 글자와 숫자는 코드가 쓴다.**

| 파일 | 내용 | 고른 것 / 요점 |
|---|---|---|
| `1E-uipanel-01.png` | 왼쪽 위 UI 패널 틀(8:5, 모서리 깎음, 청록 한 줄 테두리, 4줄) | 2개 중 구분선 3개로 4칸이 고른 것 선택(02는 5칸이라 폐기) |
| `1F-icons-01.png` | 아이콘 5개(달력 청록, 집 분홍, 동전 노랑, 별 청록, 경고 주황), 3x2 칸 중 6번째 비움 | 16px 이상으로 써야 읽힘(12px부터 달력과 집이 뭉개짐) |
| `1G-bubble-01.png` | 말풍선 몸통(꼬리 없음)과 꼬리 2개(왼쪽 아래, 오른쪽 아래, 윗변이 열림) | 9분할로 늘려도 깨지지 않음. 꼬리는 몸통 아래 윤곽선 위로 겹쳐 붙인다 |
| `1H-buttons-01.png` | 빈 버튼 3상태(평상=청록 테두리, 누름=분홍 테두리, 비활성=빛 없는 회보라) | 누름의 분홍(#F828E2)이 마젠타 키에 가까워 **임계값 22**로 따야 함. 비활성이 평상보다 밝아서 후처리에서 어둡게 한다 |
| `1I-window-01.png` | 작업 창 틀(제목 띠 + 안쪽 빈 칸, 청록 테두리, 분홍 금지) | 9분할 자르는 값 L=R=B=60, T=140(1266x656 기준) |
| `1J-log-01.png` | 대화 기록 줄 2개(손님=청록 줄, 나=노랑 줄, 같은 크기 1214x144)와 메모 꽂힘 압정(노랑) | 줄은 늘려서 쓰고 왼쪽 100px 칸은 말하는 사람 표시. 분홍을 쓰지 않음 |
| `2D-drawer-01.png` | 서랍 칸 하나를 상태별로: 빈 열린 칸, 선택(청록 테두리), 잠김(자물쇠 덮개), 부품 있음(일반 더미 + 청록 칩), 개수 판(빈 칸) | 6칸 x 4줄(24칸)로 깔아 확인. 위 줄만 열고 아래 3줄은 잠김. 부품 아이콘은 3번 묶음에서 따로 뽑아 얹는다 |
| `1K-tags-01.png` | 이름표(790x204, 청록 테두리, 위쪽 밝은 띠), 알림 띠 2개(청록=일반, 주황=경고, 같은 크기 1402x151) | 분홍을 쓰지 않음(마젠타 키와 가까워 처리가 어려움) |

**요청문 (그대로 넣은 것):** 아이콘 시트는 `Canvas 1536x1024. A grid of 3 columns and 2 rows ... each icon must stay readable when shrunk to 10 pixels tall. ... 6. bottom right: leave EMPTY magenta.`, 말풍선은 `three separate pieces ... 1. TOP: an EMPTY speech bubble body ... NO tail ... all four straight edges are perfectly straight ... 2. BOTTOM LEFT: a tail alone, top edge flat and open (no outline on the top edge) ... 3. BOTTOM RIGHT: the same tail mirrored`, 버튼은 `Three EMPTY wide buttons stacked vertically ... EXACT same outer size ... 1. normal ... 2. pressed ... 3. disabled`, 창은 `An empty game UI window frame ... title bar ... inset content area with a 40px margin ... Do NOT use any pink or magenta on this window`. 전문은 이 대화 기록이 아니라 위 요점으로 다시 쓰면 된다(틀의 요점은 같다).

**후처리:** [tools/cutout_ui.py](tools/cutout_ui.py) `python tools/cutout_ui.py generated processed`(시트 1E~1K 전부). 배경색이 그림 안에서 지역마다 달라서 거리 22와 "초록이 낮은 마젠타" 규칙을 함께 쓰고, 배경 근처의 분홍 잔여물을 지운다(누름 버튼만 분홍 테두리를 살림). 기존 `cutout.py`는 분홍 계열을 통째로 지워서 누름 버튼의 테두리가 날아가므로 쓰지 않는다. 결과는 `processed/1E-uipanel.png`, `1F-icon-*.png`(5), `1G-bubble-body/tail-left/tail-right.png`, `1H-button-normal/pressed/disabled.png`(같은 크기 칸에 가운데 맞춤), `1I-window.png`, `1J-log-customer/player.png`(같은 칸), `1J-pin.png`, `1K-nametag.png`, `1K-banner-info/alert.png`(같은 칸), `2D-drawer-empty/selected/locked/stocked.png`(아래 가장자리를 맞춘 같은 칸 632x200), `2D-count-badge.png`.

### 8-9. 부품 아이콘 (Gemini, 2026-11-17 요청문 작성, **아직 못 뽑음: 생성 제한**)
**순서:** 시트 1(기업) → 결과를 첨부해서 시트 2(뒷골목). 저장 이름 `generated/3B-parts-corp-01.png`, `3C-parts-alley-01.png`(3A는 수리 UI가 씀). 한 시트에 6종을 3x2 칸에 넣고, 같은 번호의 두 등급 아이콘은 윤곽과 크기가 같아야 서로 바꿔 끼울 수 있다. 분홍 금지(마젠타 키). 손은 한 변형만(가는 / 두꺼운 변형은 나중에).
**첨부:** 시트 1은 `1F-icons-01.png`(아이콘 굵기와 윤곽), `0A-styleframe-03.png`, `palette-neon-v1.png`. 시트 2는 `3B-parts-corp-01.png`를 맨 앞에 추가.
**공통 문장:** `Pixel art game item icon sheet on a perfectly flat solid magenta #FF00FF background ... Canvas 1536x1024, six icons in 3 columns and 2 rows, each icon centered in a 512x512 cell and about 300x300 large ... drawn on a coarse grid of about 24x24 pixel blocks, so it stays readable when shrunk to 16 pixels ... Do not use any pink or magenta in any icon.`
**6종(칸 순서):** 1 렌즈(둥근 금속 고리에 유리 렌즈), 2 표시 모듈(얇은 사각 칩, 작은 빛나는 화면), 3 손(편 손, 손바닥이 정면), 4 관절 모터(원통에 톱니 2개), 5 외장 덮개(길게 살짝 굽은 껍질), 6 통신 모듈(짧은 상자에 안테나와 접점 핀 줄).
**기업 등급 문장:** `sleek standard-issue casing in clean pale blue-white with a darker blue shade, a thin electric cyan light line or small glowing LED on each, neat and unscratched.`
**뒷골목 등급 문장:** `the same shape as its corporate twin but cheap and worn: dull blue-teal and dark steel casing with scratched, chipped paint showing dark patches, one orange tape patch or one small visible bolt-on repair plate, a short exposed wire, and a dim lemon yellow or orange LED instead of the thin cyan line. Mismatched, a little crooked on the surface only; the overall silhouette stays the same as the twin.`
**다음:** 12개가 확정되면 출처 불명 표시와 중고 마모 덧씌움 2단계(부품 위에 겹치는 투명 조각)를 작은 시트로 뽑는다. 받으면 확인: 쌍 아이콘의 윤곽 일치(겹쳐 측정), 16px로 줄여 구분되는지, 등급 구분, 분홍 없음.

### 8-10. UI 시안 C의 물건 그림: 벽 단말기, 감열지 (1차 Gemini, 11-18 재요청부터 ChatGPT)

**왜:** UI를 시안 C로 정했다(core 1-6 "UI 시안 C", `art-spec.md` 3절). UI 틀은 코드가 그리고, 그림은 **가게 안 물건**만 뽑는다. 시안 화면 `../prototype/ui-mockups.html`(4번 키)에서 코드로 그려 둔 자리표시를 이 그림으로 바꾼다. 감열지는 단말기 아래 틈에서 나오므로 **출력기를 따로 그리지 않고 단말기에 출구를 넣는다.** 그래서 뽑을 것은 단말기 하나와 종이 시트 하나다.

**순서:** ① 단말기 → 마음에 들면 ② 감열지(단말기 결과를 첨부) → (선택) ③ 녹취록 종이. 새 대화에서 한 장씩. 저장 이름 `generated/1L-terminal-01.png`, `1M-slip-01.png`, `1N-transcript-01.png`.

**첨부:** ① `1A-shop-05.png`(재질, 색, 점 크기의 기준. 가장 중요) ② `0A-styleframe-03.png`(카운터 위 낡은 기계들의 생김새 참고). 색 견본(`palette-neon-v1.png`)은 **넣지 않는다**(네온을 끌어온다). ②번부터는 단말기 결과도 첨부.

**피할 것(문장에 쓰지 않고, 받은 뒤 확인만):** 청록·분홍 네온 테두리, 깎은 모서리, 위쪽 밝은 띠, 화면 안의 글자나 무늬. 지난번처럼 "그리지 마라"로 쓴 단어는 오히려 그려 버리므로 **있어야 할 것만 쓴다.** 분홍은 마젠타 키와 겹치므로 물건에 쓰지 않는다.

**점 크기 계산:** 배경의 점은 원본(2752폭)에서 약 6px다. 단말기는 원본 기준 약 600x276px로 놓이므로, 약 1400px 폭으로 받으면 2.3배 → 점 하나가 약 14px이어야 한다. 감열지는 원본 기준 약 336px 폭이고 약 1000px 폭으로 받으면 3배 → 약 18px.

#### ① 벽 단말기 (`1L-terminal-01.png`)
```
Pixel art game sprite on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
ATTACHMENTS: the first image is the shop. Use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
The second image shows old machines on the shop counter; use it only as a reference for how old devices look.
DRAW ONE object, seen straight from the front, centered, with a wide margin of magenta around it:
an old wall-mounted ledger terminal, a wide flat metal box bolted to a wall, about 2.2 times wider than tall.
- Body: dull dark teal-gray steel, worn and slightly dented, a few rust spots and scratches, four bolts in the corners,
  a short bundle of dark cables coming out of the top right corner.
- Front: one large wide screen taking most of the front. The screen is one evenly dark, flat, empty brown-black glass area
  with a very faint warm amber glow at its edges, set back inside a thick dark rim.
- Below the screen: a narrow horizontal paper slot across the lower edge of the body, a dark thin gap.
- One small amber status light at the right end, beside the slot.
Canvas 1536x768. The terminal is about 1400 pixels wide.
Style: drawn on a coarse grid of about 14x14 pixel blocks, 2-3 flat shade steps, no gradients, no blur,
no text, no numbers, no logo, no watermark, no sparkle mark.
```

#### ② 감열지 조각 (`1M-slip-01.png`, 단말기 결과를 첨부)
```
Pixel art game sprite sheet on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
ATTACHMENTS: the first image is the shop (material, colors, pixel size only). The second image is the wall terminal;
these paper slips come out of its paper slot.
DRAW three separate blank receipt-paper slips side by side, each centered in its own third of the canvas, with magenta between them:
1. a short slip, 2. a medium slip, 3. a long slip that curls slightly at the bottom.
- All three have the same width. The top edge is straight; the bottom edge is a small zigzag tear.
- The paper is a dull, slightly yellowed off-white, as if seen in a dark room: muted warm gray-beige, never bright white.
- A few faint creases and one slightly darker smudge. The paper surface is plain and empty.
Canvas 1536x1024. Each slip is about 360 pixels wide.
Style: drawn on a coarse grid of about 18x18 pixel blocks, 2-3 flat shade steps, no gradients, no blur,
no text, no numbers, no logo, no watermark, no sparkle mark.
```

#### ③ (선택) 녹취록 종이 (`1N-transcript-01.png`)
지금은 코드로 그린 종이(`#9F9880`)로 충분하다. 단말기와 감열지를 넣어 본 뒤 종이가 떠 보이면 뽑는다. ②의 문장에서 대상만 바꾼다: `one blank sheet of printed transcript paper, portrait, about 1.2 times taller than wide, with a row of small round perforation holes along the left and right edges (old continuous printer paper), slightly wrinkled`, Canvas 1024x1024, 점 약 12px.

**결과 (11-18, 첫 시도에 채택):** `1L-terminal-01.png`(1774x887): 네온 테두리 없음, 화면은 고르게 비어 있음(평균 색 #271B14), 아래 틈과 호박색 표시등, 반짝이 없음. 점 약 10.5px → 0.262배로 줄이면 배경 점(약 2.75px)과 맞고 폭 301px라 배치 C의 자리와 같다. 화면 영역은 누끼 기준 (77,188)~(1072,515), 틈은 (175,546)~(963,578). 화면 높이가 시안 기준 약 86px라 상태를 세 줄로 줄였다(평판은 작은 칸 5개). `1M-slip-01.png`(1536x1024): 요청보다 좁고(약 270px) 밝아서 0.5배(점 약 4px, 배경의 1.4배)로 쓰고 코드로 어둡게 한다(brightness .68). 굵은 검은 윤곽선이 있다. **(재생성 `1M-slip-02.png`, 채택)** 수정 요청문(폭 460px, 어두운 `#8F8872`, 종이 톤 윤곽선, 가운데 비움)으로 다시 뽑아 문제 4가지가 모두 고쳐졌다. 폭 약 335px(요청보다 좁음), 평균 색 `#9F8F77`, 점 약 8px → 0.4배(폭 134px, 점 약 3.2px, 배경의 1.2배)로 쓰고 어둡게 하는 보정은 뺐다. 윤곽선은 아직 꽤 진하지만 단말기 틈에서는 튀지 않는다. 시안 C는 이 그림을 쓴다(`1M-slip-01`은 폐기). 원본은 Gemini에서 webp로 받아 png로 바꿨다. 누끼: `cutout_ui.py`에 두 시트를 추가 → `processed/1L-terminal.png`, `1M-slip-short/medium/long.png`.

**재판정 (11-18, 같은 기준 10개, 1차 `1L-terminal-01` 불합격):** 처음 채택 때 색과 윤곽선을 재지 않았다(Claude 판정 누락). 통과: 배경, 글자 없음, 네온 없음, 빈 화면(갈색빛 유리는 계획대로), 모양(폭/높이 2.29), 정면 시점, 점 크기(게임에서 0.96px로 배경과 같음). **불합격: 색** — 몸체 채도 6%의 거의 무채색 회색(게임에서는 베이지 회색으로 보임), 1A 벽 장치는 색상 222~224°·채도 25%의 남색. **밝기** 31/60/9%(1A 벽 49/47/4%)로 밝아 떠 보임. **윤곽선** 새까만 한 줄이라 스티커처럼 보임. 배치는 1A 왼쪽 위 배전함을 덮는 문제가 있어 새 그림을 받은 뒤 본인이 위치를 고른다.
**재요청 (`1L-terminal-02.png`):** 첨부는 1A 한 장. 몸체 색을 1A 값으로 박음(그늘 `#16172B`, 중간 `#222C3E`·`#263746`, 밝은 곳 `#334454`·`#47545B`, 회색·베이지·올리브·갈색 금지, 대부분 어두운 톤), 윤곽선은 검정 대신 가장 어두운 몸체색, 1A 벽 배전함과 같은 벽 물건으로, 점은 "블록 약 110개 폭"(1차 크기 유지). 나머지는 1차와 같다.
**2차 판정 (11-18, ChatGPT로 생성, 불합격이지만 가까움):** 통과: 배경, 글자, 네온, 빈 화면(편차 0.7), **밝기 46/52/1%(1A 49/47/4%, 1차의 문제 해결)**, 모양(몸체 2.08), 정면, 점 크기(약 0.95px). **불합격: 색** — 몸체 채도 3%의 무채색 회색(지정 색 값을 따르지 않음). 부분: 윤곽선이 남보라(263°)지만 밝기 6이라 검정에 가까움(1A 가장 어두운 점은 밝기 14). 원인 추정: 이미지 생성은 글자로 쓴 색 값을 잘 못 지킨다. **3차:** 같은 ChatGPT 대화에서 모양은 그대로 두고 색만 바꾸게 하고, 색은 1A에서 뽑은 견본 그림 `art/palette-room-v1.png`(윗줄 남색 철판 6단계, 아랫줄 녹 2색, 글자 없음)를 붙인다. 그래도 회색이면 밝기 단계를 견본에 대응시키는 팔레트 교체를 쓸지 본인이 정한다.
**3차 판정 (11-18, 채택, `1L-terminal-03.png`):** 같은 ChatGPT 대화에서 견본을 붙여 색만 바꾸게 했더니 맞았다. 철판(녹 제외) 색상 216°·채도 21%·명도 18(1A 벽 장치 218~223°·25~29%·19~21), 밝기 단계 49/48/3%(1A 49/47/4%), 단계별 `#121217`/`#28313F`/`#384655`. 모양 2.12, 빈 화면(편차 0.6) 유지. 남은 것(재생성 안 함): 윤곽선이 남색(237°)이지만 명도 6으로 1A 가장 어두운 점(14)보다 어두움, 다시 그려지며 점이 7~9px로 조금 고와짐(게임에서 배경 점의 약 0.75~0.95배). 게임 좌표: 폭 105, 화면 유리 (16,21) 83x28, 출구 가운데 (57,56). **교훈: 모양이 맞으면 같은 대화에서 색 견본 그림을 붙여 색만 고친다.** 2차는 `_private/art-archive/`.
**받으면 확인:** 화면 부분이 고르게 어둡고 비어 있는지(코드가 호박색 글자를 얹음), 네온 테두리가 없는지, 점 크기(시안 화면에 얹어 배경과 비교), 분홍 없음. 누끼는 `tools/cutout_ui.py` 방식(거리 22)으로 하고, 화면 영역의 좌표를 재서 `ui-mockups.html`의 장부 단말기 자리표시를 교체한다.

### 8-11. 카운터 물건 ①: CRT 단말기 (11-18, 1차는 임시, 재요청 중. 본인이 ChatGPT로 작업 중)

**왜:** 본게임은 실제 배경 1A 위에 물건을 하나씩 입힌다(0A는 기준만, 재료 아님). CRT는 카운터 왼쪽 끝, 패킷 분석을 여는 물건이다. 자리는 배치 C (18,400)~(168,518) → 월드 (6,140) 52x41.
**방식:** 8-10(단말기)과 같다. 새 대화에서 한 장, 마젠타 배경, 색 견본은 넣지 않는다(시안 C: 가게 안은 옛 기계 빛, 네온은 창밖에만). 저장 `generated/4F-crt-01.png`.
**첨부:** ① `1A-shop-05.png`(재질, 색, 점 크기) ② `0A-styleframe-03.png`(카운터 왼쪽 CRT의 생김새 참고) ③ `1L-terminal-01.png`(같은 가게 물건으로 맞출 질감과 마감).
**점 크기:** 월드에서 폭 약 52px. 약 620px 폭으로 받으면 점 하나가 약 12px.
**화면은 비운다:** 화면 안의 글자와 파형은 코드가 그린다(대기 중 깜빡임, 분석 중 표시).

```
Pixel art game sprite on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
ATTACHMENTS: the first image is the shop. Use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
The second image is a mockup of the finished game screen; look only at the old CRT terminal on the left end of the counter, as a reference for its shape.
The third image is a wall terminal from the same shop; match its worn steel finish, bolts and level of detail.
DRAW ONE object, seen straight from the front with the top surface slightly visible, centered, with a wide margin of magenta around it:
an old boxy CRT computer terminal standing on a flat base unit, used by a network technician to read line records.
- Monitor: a deep, chunky box of dull dark blue-gray plastic and steel, worn, with scratches and a few chipped corners,
  a small vent grille on the side, and a short bundle of dark cables coming out of the back.
- Screen: one rounded-rectangle glass screen taking most of the monitor front, set in a thick dark bezel.
  The screen is one evenly dark, flat, empty green-black glass area with a very faint green glow at its edges.
- Base unit: a low flat box under the monitor, a little wider than the monitor, with one horizontal disk slot,
  two small square buttons, and two tiny status lights (one amber, one red).
- Overall about 1.25 times wider than tall.
Canvas 1536x1024. The terminal (monitor and base together) is about 620 pixels wide.
Style: drawn on a coarse grid of about 12x12 pixel blocks, 2-3 flat shade steps, no gradients, no blur,
no text, no numbers, no logo, no watermark, no sparkle mark.
```

**결과 (11-18):** `4F-crt-01.png`(1536x1024) 채택. 네온과 분홍 없음, 화면 비어 있음, 받침의 틈·버튼·표시등, 단말기와 같은 녹슨 철판. 모니터가 요청보다 얇고 옆 통풍구가 글자처럼 보이지만 게임 크기에서는 안 보인다. **게임에 넣을 때 고친 것:** 처음엔 배치 C 상자(52x41)에 맞췄더니 ① 벽선에 걸려 떠 보였고 ② 0A보다 작았고 ③ 올리브빛에 밝아서 붙여 넣은 티가 났다. → 0A 비율로 68x54, 받침이 카운터 윗면(y 196)에 오게 내리고 바닥 그림자, `build_world.py`의 `fit_room`으로 색을 방의 빛(1A 벽 평균) 쪽으로 60% 당김(화면 유리와 표시등은 그대로). **본인 판단(11-18): "crt가 이상하면 다시 요청해야지".** 색(올리브)과 모양(얇음)은 그림 자체의 문제라 코드 보정으로 덮지 않고 다시 뽑는다. 위치, 크기, 바닥 그림자는 배치라 코드로 한다. 1차 그림은 2차가 나올 때까지 임시로 둔다.
**재요청 (2차, `4F-crt-02.png`):** 첨부는 같고 이전 CRT는 넣지 않는다. 바꾼 점: 첫 번째 첨부를 "색까지 따르라"로, 색은 1A 벽과 같은 어두운 청록·남색(올리브·카키 금지, 어두운 방이라 대부분 어두운 톤), 모양은 깊이가 폭만큼인 무거운 상자에 뒤가 불룩하고 위·오른쪽 옆면이 보이게(0A 비율), 통풍구는 글자처럼 안 보이는 단순한 홈, 폭과 높이가 거의 같게. 전문은 이 대화에서 준 문장(1차 요청문에 위 항목을 바꾼 것).
**2차 판정 (11-18, 불합격, 그림은 `_private/art-archive/4F-crt-02-rejected.png`):** 기준 10개로 확인. 통과: 배경, 글자 없음, 네온 없음, 빈 화면, 밝기 단계(어두운/중간/밝은 50/45/5%, 1A 벽 49/47/4%), 단말기와 같은 마감, 받침 구성. **불합격: 색** — 몸체 색상 124°(초록)로 1차(133°)와 같고 1A 벽(212°)과 90° 가까이 다름. 말로 쓴 색 지시가 먹지 않음. **계획과 다름: 시점** — 0A의 CRT는 가운데를 향해 돌아 왼쪽 옆면이 보이는데 2차는 오른쪽 옆면(요청문에 "왼쪽에서 본다"고 잘못 씀). 부분: 폭/높이 1.25(0A 약 1.0), 점 약 7px(요청 12px, 게임에서 배경 점의 0.6배), 가장자리 마젠타 번짐(누끼에서 처리).
**3차 요청 (`4F-crt-03.png`):** 첨부는 1A와 0A만(단말기 1L은 따뜻한 회갈색이라 뺌). 몸체 색을 1A에서 뽑은 값으로 박음(그늘 `#16172B`, 중간 `#222C3E`·`#263746`, 밝은 곳 `#334454`·`#47545B`), 화면은 거의 검은 유리에 어두운 청록빛, 시점은 0A처럼 가운데(오른쪽)를 향해 돌아 왼쪽 옆면이 보이게, 폭과 높이가 같게, 점은 "물건 전체가 블록 약 50개 폭"으로.
**받으면 확인:** 화면이 고르게 어둡고 비어 있는지, 네온 테두리와 분홍이 없는지, 단말기(1L)와 같은 가게 물건으로 보이는지, 점 크기. 처리: `cutout_ui.py`에 시트 추가 → `build_world.py`에 `crt.png` 추가(폭 52px) → `stage.js`의 CRT 점선 자리를 그림으로 바꾼다.

**3차를 ChatGPT용으로 고침 (11-18):** 첨부를 `1A-shop-05.png`, `0A-styleframe-03.png`, `palette-room-v1.png` 세 장으로 하고, 색 값을 글자로 쓰는 대신 견본 그림을 따르게 했다(단말기 3차에서 효과 확인). 모양이 맞고 색만 틀리면 같은 대화에서 색만 고친다.

**3차 판정 (11-18, 채택, `4F-crt-03.png`, 원본 webp는 본인 보관):** 색 212°·채도 25·명도 22(1A와 같은 계열), 밝기 48/49/3%, **왼쪽 옆면이 보여 0A와 같은 방향**, 윤곽 232°·명도 9, 점 약 0.86px, 화면 편차 6, 받침 구성 모두 있음. 남은 것: 폭/높이 1.24(0A 약 1.04, 두 번 연속 납작하지만 CRT로 읽힘), 단말기와 같은 "네 모서리 볼트" 반복(AI 티, 다음 요청부터 막음). 본게임 CRT를 교체하고 색 보정(`fit_room`)은 쓰지 않는다.

### 8-12. 카운터 물건 ②: 호출 벨, 녹음기 (ChatGPT, 2026-11-18 요청문 작성)

**자리:** 창 오른쪽 아래 카운터 앞, 바닥 y 196. 월드 크기 목표: 벨 폭 약 20px, 녹음기 폭 약 28px(배치 C, 0A 비율로 판정 때 다시 봄). 두 물건을 한 장에 같이 뽑아 크기와 질감을 맞춘다. 저장 `generated/4G-bell-recorder-01.png`.
**첨부:** `1A-shop-05.png`, `0A-styleframe-03.png`(카운터 앞의 벨과 녹음기 생김새), `palette-room-v1.png`.
**색:** 녹음기 몸체는 견본의 남색 철판. 벨은 크롬이라 견본보다 밝은 차가운 회청색 반사를 허용하되 형광·분홍은 금지. 녹음기의 빨간 불, 벨의 밝은 반사점 하나만 빛.
**점 크기:** 월드에서 벨 약 20블록, 녹음기 약 28블록 폭이 되게 블록 수로 지정.
**판정 (11-18, 둘 다 채택, `4G-bell-recorder-01.png`, 원본 webp는 본인 보관):** 벨 색 207°·채도 20·명도 27(크롬이라 밝은 점 14%, 허용), 녹음기 208°·21·23, 윤곽 남색, 녹음기/벨 폭 1.44(요청 1.4), 구성(돔·받침·꼭지 / 카세트 창·버튼 셋·빨간 불) 모두 있음. 남은 것: 요청보다 2배 곱게 그려져 게임에서 점이 배경의 약 0.5배(형태는 남음), 빨간 불이 1점이라 장면 빛(코드, 숨쉬는 빛)으로 살렸다.

> **8-13~8-18은 지난 방향(v2 회색 픽셀, 복도 부스 구도, 구조 후보 시안)의 기록이다.** 지금 기준은 art-spec v3와 8-19 이후.

### 8-13. 새 기준 화면 0B: 톤앤매너 v2 (ChatGPT, 2026-11-18 요청문 작성)

**왜:** 지금 화면이 칙칙하고 AI 그림 티가 난다(본인). 참고작을 재 보니 밝은 끝이 없고(상위 10% L 35, 참고작 54 이상), 1A가 진짜 점그림이 아니었다. 규칙은 [art-spec.md](art-spec.md) 0절. 0B는 0A처럼 **목표 그림이고 게임 재료가 아니다.** 여기서 색, 밝기, 빛, 소품 분위기를 정한 뒤 배경과 물건을 다시 만든다.
**첨부 2장:** ① `layouts/shop-layout-v2.png`(바탕 없는 배치. 좌표는 `game/js/stage.js`와 같고 4배 크기) ② `palette-tone-v2.png`(색 견본). 1A, 0A, 참고작 그림은 넣지 않는다(옛 그림체와 남의 그림이 따라오지 않게).
**결과 저장:** `generated/0B-styleframe-01.png`(번호를 올려 가며). 원본 webp는 본인 보관.

```
Make ONE finished game screenshot mockup, wide 16:9, for a small pixel art game about a run-down repair shop in a cyberpunk city.
The player sits behind the counter, looking straight ahead through a service window at a customer outside.

ATTACHMENTS
- Image 1 is a LAYOUT GUIDE only: gray background with colored boxes. Put each element inside its box. Do NOT copy the gray, the boxes or their colors.
  white thick box = the service window opening. cyan box = the customer (behind the glassless window, waist up).
  white line = the top edge of the counter; everything below it is the counter front and a drawer cabinet.
  white small boxes at the bottom = top row of 6 drawers (open, usable); light gray boxes below = locked drawers.
  orange-yellow box top left = a wall-mounted status terminal with a dark empty amber-tinted screen.
  green box = an old boxy CRT terminal on the counter, empty dark green screen, turned slightly toward the center so its left side shows.
  blue boxes = two small analysis devices on the counter.
  red box = a desk call bell. pink box = a small cassette voice recorder with one red light.
  orange box = a metal toolbox. yellow box = a thick worn manual on a small pile of papers.
  purple box = a license display case on the wall: a glass-fronted cabinet with two small cream license plates and empty slots.
- Image 2 is the COLOR SWATCH. Use ONLY these colors. The width of each patch shows how much of the picture it should cover:
  top row = walls, metal and shadows (most of the picture), middle row = the bright things, bottom row = small accents.

STYLE (most important)
- Real hand-made pixel art: the whole picture is drawn on a 480x270 pixel grid and enlarged with hard square pixels. Every pixel the same size.
- Flat color areas, 2-3 shades per material, no gradients, no blur, no soft airbrush glow, no noise or grain, no smudgy texture.
- Outlines are a dark color of the object, not pure black.
- Calm, readable and simple. Large plain wall areas. Details are grouped around the counter and the window, not spread evenly everywhere.

LIGHT AND MOOD
- The shop interior is muted gray-teal and gray-green at MEDIUM brightness, not dark navy. Shadows are almost colorless dark gray.
- Two light sources only:
  1) a cold white light falling from above the window onto the customer, like a stage spotlight, with a soft-edged oval of light on the window sill;
  2) a warm amber desk lamp on the counter, lighting the bell, recorder and the drawer handles.
- The usable objects (terminal, CRT, bell, recorder, toolbox, manual, drawers, license case) are the BRIGHTEST things in the shop, clearly lighter than the walls.
- Outside the window: a night street, dark and cool, with only one or two small neon signs (pink, cyan) far away. The neon stays outside.
- The customer: an ordinary cyberpunk shop visitor, techwear jacket, one small cybernetic detail, lit by the white spotlight from above
  and with a thin pink or cyan rim light from the street behind.
- Cyberpunk feeling comes from props, not from neon: a torn wanted poster and an advertisement poster with pictures only (no letters) on the wall,
  a spare cybernetic hand on a hook, loose cables hanging from the ceiling, a few stickers on the CRT. Rust in a few spots only.

DO NOT
- No text, letters, numbers or logos anywhere (screens, posters, stickers, labels). No UI panels, no speech bubbles, no buttons.
- No watermark, no sparkle mark, no neon edges on the interior objects, no purple-navy color cast.
```

**받으면 확인할 것(Claude, 기준표 + 숫자):** ① 배치 상자대로 놓였는지(4배 좌표로 비교) ② 진짜 점그림인지(점 크기가 고른지, 4x4 칸 중 평평한 칸 비율, 색 수) ③ 밝기 L 하위10/중앙/상위10, 그늘 채도, 강한 색 비율과 계열을 art-spec 0절 목표와 비교 ④ 쓰는 물건이 벽보다 밝은지 ⑤ 빛이 두 가지인지 ⑥ 글자·로고·워터마크·반짝이 없는지 ⑦ Probably Stolen과 닮지 않았는지(`_private/refs/ps-08.jpg`와 나란히). 판정은 본인이 "괜찮다 / 별로다"로.
**모양은 맞고 색만 틀리면** 같은 대화에서 색만 고친다(ChatGPT는 같은 대화의 색 수정이 먹었다).

**1차 판정 (11-18, `0B-styleframe-01.png`, 1672x941, 보류: 같은 대화에서 수정):** 숫자는 art-spec 0절 목표와 비교.
- 통과: 중앙 밝기 L 29(목표 30 안팎, 지금 게임 17), 어두운 곳 9%(지금 59%), 그늘 채도 3(목표 10 이하), 손님 창 위 흰 조명과 그 출처(등), 창밖 네온은 작은 분홍·청록 둘, 소품(수배지, 의수 광고, 걸린 의수, 늘어진 전선, CRT 스티커), 진열장, 벨·녹음기·CRT·단말기·책·왼쪽 분석 장비 자리 맞음, 서랍 6칸, 벽이 넓게 비어 읽기 쉬움, Probably Stolen과 닮지 않음(훨씬 단색).
- 불합격 ① **밝은 끝 부족:** 상위 10% L 48(목표 60 이상). ② **쓰는 물건이 벽보다 밝지 않음:** 물건 중앙 L CRT 28, 단말기 21, 공구함 37, 진열장 31 vs 빈 벽 32~38(벨 47만 밝음). ③ **색이 너무 적음:** 강한 색 1.0%(목표 3~10%), 채도 중앙 4. 회색 단색이라 이번엔 "회색으로 칙칙". ④ 호박색 작업등이 그림에 없고 카운터 위 빛만 그러데이션으로 번짐. ⑤ 오른쪽 분석 장비가 없고 공구함이 그 자리로 옴. ⑥ 창이 유리 낀 금속 액자처럼 보여 손님이 화면 속 사람 같음(요청은 유리 없는 창구). ⑦ 손님 테두리빛이 몸 전체를 감싼 선(스티커 윤곽처럼 보임). ⑧ 서랍 아래 줄 자물쇠 없음, 수배지에 글자 같은 줄.
- 점그림: **여전히 가짜.** 색 85,070개, 블록 간격 3~6px로 고르지 않고 경계가 흐림. 다만 1A보다 덩어리가 크고 단순하다. 0B는 목표 그림이라 이 단계에서는 색·밝기·구성을 보고, 점그림은 배경을 다시 만들 때 해결한다.
- **2차(같은 대화에서 수정 요청):** 위 ①~⑧을 고치는 문장. 원문은 이 대화에서 준 것.
**2차 판정 (11-18, 같은 대화 수정본 두 장 `0B-styleframe-02a.png`, `02b.png`):**

| | 02a | 02b | 목표 |
|---|---|---|---|
| 중앙 / 상위 10% 밝기 | L 29 / 48 | 30 / 45 | 30 안팎 / 60 이상 |
| 강한 색 | 2.7% (노랑 64, 초록 28) | 2.2% (노랑 75, 주황 12) | 3~10% |
| 쓰는 물건 vs 빈 벽 (중앙 L) | CRT 50, 단말기 37, 서랍 48, 책 44 vs 벽 27~35 | CRT 41, 단말기 31, 서랍 42, 책 48 vs 벽 24~32 | 물건이 더 밝게 |
| 배치 | 벨·녹음기 맞음. 오른쪽 장비와 공구함은 약 30 왼쪽 | 벨·녹음기가 약 20 왼쪽으로 밀림 | layout-v2 |
| 글자 | 없음(화면에 가로 줄만) | **간판 두 개와 수배지에 글자 같은 모양** | 없음 |
| 자물쇠 | 5개(오른쪽 끝 하나 빠짐) | 6개 | 6개 |

공통 통과: 유리 없는 창(액자 느낌 사라짐), 작업등이 그려지고 빛 웅덩이 생김, 손님 테두리빛이 한쪽(분홍)만, 오른쪽 분석 장비 추가, 그늘 채도 3. 공통 남음: 그림 전체 상위 10%가 48 이하(넓은 벽이 대부분이라. 물건만 보면 02a는 60~70), 가짜 점그림(색 10만 개 이상).
**추천: 02a.** 물건이 벽보다 확실히 밝고 색(CRT 초록, 단말기 호박)이 살아 있으며 글자가 없다. 02b는 글자 모양과 배치 밀림이 있다.

### 8-14. v2 층별 재료 ①: 빈 가게 껍데기 (ChatGPT, 0B-02a를 뽑은 대화에서 이어서, 2026-11-18 요청문 작성)

**왜:** 0B는 목표 그림이라 잘라 쓰지 않는다. 코드로 그릴 것(화면 글자, 빛 웅덩이, 램프 등)을 뺀 나머지를 층마다 따로 만들어 합친다(art-spec 0절 "만드는 방식"). 같은 대화에서 이어서 요청해 색, 질감, 시점을 맞춘다. 첫 층은 물건이 하나도 없는 가게 껍데기다.
**저장:** `generated/5A-shell-01.png`. 받으면 창 구멍(마젠타)을 투명으로 빼고 480x270으로 줄여 `game/img/shop.png` 자리에 넣는다.
**껍데기에 넣는 것:** 벽, 창틀(유리 없음), 카운터 윗면과 앞판, 천장 등 기구(빛 원뿔은 빼고), 수배지와 의수 광고 포스터, 걸린 의수, 늘어진 전선과 관, 녹 몇 군데. **빼는 것:** 쓰는 물건 전부, 서랍장, 손님, 창밖, 빛 웅덩이.

```
Now make the EMPTY version of this exact same shop, for use as a game background layer.
Same camera, same framing, same size and position of every part, same colors, same pixel size and drawing style.

KEEP: the walls, the window frame, the counter top and the counter front panel, the ceiling lamp fixture (only the fixture),
the wanted poster, the cybernetic arm poster, the spare cybernetic hand on its hook, the hanging cables and pipes, the few rust spots.

REMOVE completely, and paint plain wall or plain counter where they were:
- every object on the counter: the CRT, both analysis devices, the desk lamp, the bell, the recorder, the toolbox, the books and papers
- the wall status terminal and the license display case (plain wall behind them)
- the whole drawer cabinet under the counter (plain dark counter front panel there)
- the customer and the whole street outside: fill the window opening with flat solid magenta #FF00FF, edge to edge, no gradient
- all light effects: no white light cone, no amber pool of light on the counter. Light the room evenly and softly from above, medium brightness.

No text, no letters, no logos, no watermark, no sparkle mark.
```

**받으면 확인할 것:** ① 창 구멍, 카운터 윗면 선(y 196), 서랍 자리가 0B-02a와 같은 자리인지(겹쳐 보기) ② 지운 자리가 얼룩 없이 평평한지 ③ 마젠타가 창 구멍에만 있고 가장자리에 번짐이 없는지 ④ 색과 밝기가 0B-02a의 벽과 같은지(벽 중앙 L 27~35, 채도 3~4) ⑤ 빛 원뿔·빛 웅덩이가 남지 않았는지.
**1차 판정 (11-18, `5A-shell-01.png`(원본 `사이버펑크 산업 공간과 마젠타 창문.webp`), 1672x941, 불합격: 같은 대화에서 수정):** 통과: 물건·서랍장·손님·빛 원뿔 모두 빠짐, 마젠타가 창 안에만 있고 평평함(x 484~1188, y 207~601 = 월드 139~341, 59~173), 벽 L 35~36·채도 4~5(0B-02a 벽 27~35, 조금 밝음), 등 기구·포스터·의수·전선 남음, 카운터 윗면 y 672~690(월드 193~198). **불합격(본인 지적): 창 바닥과 카운터가 떨어져 있다.** 창 구멍 아래 끝(월드 173)과 카운터 윗면(196) 사이에 창틀과 벽이 약 19 높이로 있어 창이 벽에 걸린 액자처럼 보이고, 손님과 물건을 주고받을 수 없어 보인다. 이건 Claude가 만든 배치 그림(`shop-layout-v2.png`, 창 바닥 y 178)과 0B에서 온 문제다. → 배치 그림의 창 바닥을 카운터 윗면(y 196)으로 내렸다. 그 밖: 왼쪽 분석 장비 자리(월드 약 85~110, 150~162)에 얼룩 한 덩어리, 수배지에 글자 같은 줄.
**2차(같은 대화):** 창 바닥을 카운터 윗면과 같은 높이로, 카운터 판이 창 밖으로 이어져 창턱이 되게. 원문은 이 대화에서 준 것.
**2차 판정 (11-18, `5A-shell-02.png`(원본 `마젠타 창구의 낡은 산업 작업실.webp`), 채택):** 창 구멍 x 484~1188, y 210~647(월드 139~341, 60~186), 그 아래로 카운터 판이 창 안까지 이어져 y 648~690(월드 186~198)이 한 면의 창턱이 됨 → 물건을 밀어 주고받을 수 있어 보임. 창 아래 띠와 액자 느낌 없어짐. 얼룩 지워짐(그 자리 L 37 = 벽 38), 수배지는 얼굴만. 벽 L 38·채도 5. 남은 것(작음): 창 앞 카운터가 양옆보다 조금 밝고 따뜻함(L 59·채도 14 vs 51~53·6), 작업등 빛이 약하게 남은 것. 코드 빛을 얹을 때 거슬리면 그때 고친다. 마젠타 가장자리 분홍 점 약 1,100개는 누끼(`cutout_ui.py`의 번짐 처리)에서 뺀다.

**다음 층(같은 대화):** 물건을 하나씩 마젠타 배경에 따로 뽑는다(벽 단말기 → CRT → 분석 장비 → 작업등 → 벨·녹음기 → 공구함·책 → 자격패 진열장 → 서랍장). 화면은 비워 두고(글자는 코드), 빛은 굽지 않는다.

### 8-15. v2 층별 재료 ②: 물건 하나씩 (ChatGPT, 0B-02a·껍데기와 같은 대화, 2026-11-18 요청문 작성)

**규칙:** 한 번에 물건 하나, 마젠타 배경, 0B에 보이는 크기 그대로(점 크기를 껍데기와 맞추려고), 정면, 화면은 비우고 빛은 굽지 않는다. 저장은 `generated/5B-<이름>-01.png`(원본 webp는 그대로 두고 PNG로 옆에 저장). 받으면 크기(0B 대비), 점 간격(껍데기 약 4px), 몸체 밝기(벽 L 38보다 밝게), 빈 화면, 글자 없음을 잰다.

**벽 단말기 1차 판정 (11-18, `5B-terminal-01.png`, 원본 `마젠타 배경의 픽셀 모니터.webp`, 보류):** 모양(위 고리 둘, 오른쪽 손잡이, 아래 받침)과 색(밝은 크림 몸체 L 중앙 24·상위 74, 채도 16, 어두운 호박 화면 비어 있음)은 0B와 맞다. **불합격: 크기.** 폭 745px로 0B(약 340px)의 2.2배인데 점 간격은 5~7px로 0B·껍데기(4~5px)와 비슷하다. 게임 크기로 줄이면 점이 껍데기의 약 0.5배로 곱게 남는다(전에 벨에서 생긴 문제). 작은 것: 옆 통풍 홈이 글자처럼 보임, 네 모서리 볼트(AI 티). → 같은 대화에서 크기만 고친다(아래 ①).

**벽 단말기 2차 판정 (11-18, `5B-terminal-02.png`, 원본 `마젠타 배경의 픽셀 터미널.webp`, 보류):** 폭 512px(요청 340, 1.5배), 점 간격 7~8px. 크기는 코드로 줄이니 문제가 아니고 점 비율이 중요하다: 0B 크기(월드 폭 98)로 줄이면 점이 껍데기의 약 1.3배(경계선). 몸체 L 중앙 29·상위 78. 모서리 볼트 넷, 옆 홈은 단순해짐. **글자 시험(코드로 상태 3줄을 얹어 봄):** 월드 폭 98이면 화면 안쪽이 약 67x29라 첫 줄(날짜, 평판 칸 6개)이 넘친다. 폭 124면 들어가지만 점이 1.7배로 거칠고 벽을 많이 가린다. 화면 안 모서리의 호박색 꺾쇠가 글자와 겹친다. → 화면이 앞면 대부분을 차지하게(테두리 얇게), 꺾쇠와 옆 홈을 빼서 다시 받는다(3차).

**벽 단말기 3차 판정 (11-18, `5B-terminal-03.png`, 원본 `마젠타 배경의 레트로 픽셀 모니터.webp`, 채택):** 꺾쇠·옆 홈 없어짐, 볼트 둘, 화면은 고른 어두운 호박색. 화면 비율은 폭 약 71%·높이 58%(요청 85%·65%에는 못 미침). 몸체 L 상위 77로 벽(38)보다 밝음. **글자 시험:** 월드 폭 105면 상태 3줄이 들어가지만 양끝이 테두리에 붙고, **폭 116이면 여백 있게 들어간다 → 게임에서 폭 약 116으로 쓴다**(점은 껍데기의 약 1.45배, 0B보다 조금 큼). 시험 화면은 글꼴 Galmuri9, 시안 C 글자 크기(배경 점의 2/3).

**물건 1차 판정 (11-18, 7장, 원본 webp 옆에 `5B-*-01.png`로 저장):** 모두 0B보다 약 2배(작업등 약 1.9배) 크게 그려졌다. 크기는 코드로 줄이므로 기준은 **게임 크기로 줄였을 때 점이 껍데기(약 4px)의 몇 배인지**와 **가로세로 비율**.

| 물건 | 원본 크기 | 점 비율 | 가로세로(목표) | 판정 |
|---|---|---|---|---|
| CRT `5B-crt-01` | 519x405 | 0.85 | 1.28 (칸 1.24) | 채택. 왼쪽 옆면(0B와 같은 방향), 화면 테두리 얇고 고른 어두운 초록, 옆면 그림 스티커, 받침 디스크 홈 |
| 분석 장비 왼쪽 `5B-devices-01` | 355x291 | 1.0 | 1.22 (1.31) | 채택. 손잡이, 화면, 호박 불, 노브 |
| 분석 장비 오른쪽 | 249x291 | 0.95 | 0.86 (1.11) | 채택(칸을 그림에 맞춤). 다이얼, 초록 불, 화면, 볼트 둘 |
| 작업등 `5B-lamp-01` | 358x409 | 약 1.05(높이 기준, 0B 약 165x215. 요청문의 "폭 95"는 Claude 잘못) | — | 채택. 갓 오른쪽 아래, 전구만 노랑, 빛 없음 |
| 호출 벨 `5B-bell-recorder-01` 왼쪽 | 223x183 | 0.72 | 1.22 (0B 약 1.4) | 채택. 0B의 은색 대신 황동빛 |
| 녹음기 같은 장 오른쪽 | 188x193 | 0.84 | **1.0** (0B·칸 2.0~2.4) | **다시.** 정사각형 라디오 모양, 빨간 불이 십자(+)라 의료 기호처럼 읽힘 |
| 공구함 `5B-toolbox-book-01` 왼쪽 | 343x222 | 1.0 | 1.55 (1.3) | 채택. 녹슨 주황(채도 58, 화면의 포인트 색), 볼트 없음 |
| 가이드북 같은 장 오른쪽 | 313x221 | 1.15 | 1.42 (1.06) | 채택(칸을 그림에 맞춤). 표지는 행성 문양만 |
| 자격패 진열장 `5B-license-case-01` | 443x539 | 0.85 | 0.82 (0B 0.70) | 채택. 유리 반사선 둘, 자격패 둘, 빈 칸 넷, 볼트 둘 |
| 서랍 4종 `5B-drawers-01` | 약 275x152 | 0.8 | **1.8** (게임 칸 38x15 = 2.5) | **다시.** 상태 넷은 맞지만 칸에 맞추면 높이 21 > 줄 간격 16이라 겹침. 모서리 볼트 자국이 흐리게 남음 |

공통: 글자·글자 같은 무늬 없음, 7장이 크림·올리브·황동으로 한 세트, 벽(채도 4~5)보다 밝음. 분홍 번짐 70~1,500점은 누끼에서 뺀다. 자격패와 가이드북의 같은 행성 문양은 회사·기관 마크로 보고 둔다(추천).
**재요청(같은 대화):** 녹음기만(납작하고 넓게 약 2:1, 빨간 점 하나), 서랍 4종(2.5:1, 모서리 자국 없이). 원문은 이 대화에서 준 것.

**재요청 판정 (11-18):**
- **녹음기 `5B-recorder-02.png`(원본 `마젠타 배경의 레트로 카세트 레코더.webp`), 채택:** 457x177, 가로세로 2.58(0B·칸 2.0~2.4보다 조금 넓음), 납작한 탁상형, 카세트 창, 버튼 셋, 점 스피커, 빨간 불은 네모 점 하나(번짐 없음), 색은 벨과 같은 크림·올리브(L 중앙 49, 채도 23), 번짐 125점. 요청문에 폭 190으로 적어 0B(약 95)의 두 배를 달라고 한 것은 Claude 실수라 점이 곱다: 칸 폭 28로 줄이면 점 비율 0.42로 버튼·스피커가 뭉개진다. **게임 크기로 얹어 본 결과 폭 약 40이면 카세트 창, 버튼, 빨간 점이 읽힌다 → 폭 약 40으로 쓴다**(벨은 22).
- **서랍 두 장이 왔다.** `5B-drawers-02a.png`(원본 `마젠타 배경의 픽셀 서랍 4종.png`): 회색 철판에 녹 몇 점, 황동 손잡이, 무채색(채도 2~3), 가로세로 3.7(요청 2.5보다 납작). 잠긴 서랍에 손잡이가 남음(요청은 손잡이 없이, 자물쇠가 있어 잠김은 읽힘). `5B-drawers-02b.png`(원본 `픽셀 아트 서랍 아이콘 행.png`): **남보라색(채도 36)이라 불합격**(v2 금지 색).
- **02a 채택, 서랍 칸을 그림에 맞춘다:** 폭 38로 줄이면 높이 10. 4줄(간격 2)이 카운터 앞판 안에 모두 들어가(y 약 208~256) 원래 계획한 6x4 = 24칸이 전부 보인다(1A에서는 3줄만 보였다). 게임 크기 미리보기에서 손잡이와 자물쇠가 읽히고 껍데기의 회색과 맞는다. `stage.js`의 서랍 줄(y 230, 246, 261, 높이 15)은 넣을 때 바꾼다.
- 미리보기 그림: 이 대화에서 만든 임시 파일(커밋 안 함).

각 문장은 이 대화에서 그대로 쓴 것이다. 공통 끝부분:
`Same look, colors and drawing style as in the mockup. Seen straight from the front. No light glow, no cast shadow. Center it on a perfectly flat solid magenta #FF00FF background with a wide magenta margin. Nothing else in the picture. No text, no letters, no numbers, no logos, no watermark, no sparkle mark.`

### 8-16. 바탕 한 장: 0B-02a를 바탕용으로 고친다 (ChatGPT, 2026-11-18 요청문 작성, **멈춤: 8-17 구조·시점 v3로 바뀜**)

**왜 바꿨나:** 8-14·8-15처럼 물건을 하나씩 따로 뽑아 합쳤더니 정면 아이콘 모양, 굵은 윤곽, 카운터 위 한 줄 진열, 제각각인 시점, 납작한 그림자 때문에 스티커처럼 보였다(본인: "진짜 짜친다"). AI는 한 장면 안에서는 빛·시점·윤곽을 맞추지만 따로 그린 물건끼리는 못 맞춘다. 본인 제안("다 붙어 있는 배경도 있잖아")으로, 물건까지 한 장에 맞춰진 0B-02a를 바탕용으로 고쳐 쓴다. 원칙도 "목표 그림을 그대로 쓰지 않는다, 바탕용으로 고쳐 만든 것은 쓴다"로 바꿨다(art-spec 0절).
**따로 얹는 것:** 손님, 창밖, 위 줄 서랍 상태(열림, 선택 램프, 부품 표시등), 화면 글자, 표시등, 마우스 올림 밝힘. 작업등을 끄는 것은 바탕 두 장(켜짐/꺼짐)을 바꿔 끼운다(코드 빛 도형은 뺀다).
**대화:** 0B-02a를 뽑은 대화에서 이어서 하고, **`generated/0B-styleframe-02a.png`를 다시 첨부한다**(대화가 길어져 어느 그림인지 헷갈리지 않게).
**저장:** ① 켜짐 `generated/5C-scene-on-01.png` ② 꺼짐 `generated/5C-scene-off-01.png` (원본 webp는 그대로 두고 PNG를 옆에).

① 켜짐(첨부: 0B-02a)
```
Use the attached picture as the base and make the game BACKGROUND version of it.
Keep everything else exactly the same: the same camera, the same wall, posters, hanging hand, cables, ceiling lamp,
the same objects in the same places (wall terminal, CRT, both analysis devices, desk lamp, bell, recorder, toolbox, manual, license case, drawer cabinet),
the same colors, the same lighting and the same pixel size and drawing style.

Change only these:
1. Remove the customer and the whole street outside: fill the window opening with flat solid magenta #FF00FF, edge to edge, no gradient.
2. The window must reach down to the counter: its bottom edge is exactly at the height of the counter top, so the counter top runs straight
   through the window opening as one flat sill. No wall strip and no frame bar between the window and the counter.
   Keep the bell and the recorder standing on the counter in front of the window opening.
3. Wall terminal: make its screen much bigger, about 85% of the device's width, with a thin frame. The screen is one plain, evenly dark amber glass:
   no bars, no lines, no corner marks.
4. All other screens are plain and empty too (CRT: plain dark green; analysis devices: plain dark).
5. Drawer cabinet: all drawers the same size, the top row has brass handles (usable), the lower rows each have a small padlock.
6. Add a little everyday clutter on the counter so it feels used, without covering any object: a coffee mug next to the CRT,
   a few loose screws and a small coiled cable near the analysis device on the right.

Keep the same image size. No text, no letters, no numbers, no logos, no watermark, no sparkle mark.
```

② 꺼짐(①을 받은 직후, 같은 대화)
```
Now make the SAME picture with the desk lamp switched off. Everything stays identical, pixel for pixel, except:
the lamp bulb is dark, and there is no warm amber light on the counter, the bell, the recorder or the drawer handles anymore;
those areas show the normal room light instead. The white ceiling light stays on. Same image size, same magenta window.
No text, no letters, no logos, no watermark, no sparkle mark.
```

**받으면 확인할 것:** ① 물건 자리와 크기가 0B-02a와 같은지(겹쳐 보기) ② 창 바닥이 카운터 윗면과 한 면인지 ③ 단말기 화면 안쪽이 월드에서 약 82x33 이상인지(글자 3줄) ④ 화면들이 비었는지 ⑤ 마젠타가 창 안에만 있는지 ⑥ 켜짐/꺼짐 두 장이 램프 빛 말고는 같은지(차이 지도) ⑦ 잡동사니가 물건을 가리지 않는지 ⑧ 글자 없음.
**게임에 넣을 때:** `shop.png`를 이 그림(켜짐/꺼짐 두 장)으로 바꾸고, 따로 얹던 물건 그림(5B-*)과 코드 빛 도형은 뺀다. 누르는 물건은 그림 위에 투명한 클릭 자리만 둔다.

### 8-17. 새 기준 화면 0C: 구조·시점 v3, 960x540 (ChatGPT 새 대화, 2026-11-18 요청문 작성)

**왜:** art-spec 0-1절. 정면 입면도 + 상자 채우기가 웹게임처럼 보여서, 1점 투시로 내려다보는 카운터 작업판 중심 구도로 바꾼다. **8-16은 멈춘다**(정면 시점이라).
**첨부 3장:** ① `layouts/shop-composition-v3.png`(구도: 원근선, 밝기 덩어리, 색 테두리) ② `palette-tone-v2.png`(색) ③ `generated/0B-styleframe-02a.png`(물건 생김새와 재질만. 카메라와 배치는 따르지 않음).
**새 대화**에서 한다(이전 대화의 정면 시점이 따라오지 않게). 저장 `generated/0C-styleframe-01.png`.

```
Make ONE finished game screenshot mockup, 16:9, for a pixel art game about an unlicensed repair counter in a cyberpunk corridor.
The player sits at the counter. We look through the player's eyes, slightly DOWN onto the counter, with one-point perspective.

ATTACHMENTS
- Image 1 is the COMPOSITION GUIDE. Follow its camera, perspective lines, and its light-and-dark masses exactly:
  the vanishing point is at the center of the small window; the side walls and the side desks recede toward it; the counter top is a big
  trapezoid work surface in the lower middle of the picture. Its colored outlines mark where things go (do NOT draw the outlines, the gray tones or the lines):
  orange-yellow = wall status terminal with one big empty dark amber screen and a thin frame;
  small light-yellow = a receipt printer slot under the terminal;
  purple = a license display case on the back wall (two small cream plates, empty slots);
  green = an old beige CRT terminal on the left desk, turned toward the center, empty dark green screen;
  orange = a bent-arm desk lamp whose head hangs over the work mat;
  white = the job: a customer's broken cybernetic forearm lying open on a rubber work mat, lit by the desk lamp (the brightest spot);
  red = a desk call bell; pink = a small flat cassette recorder with one red dot light;
  blue = a rust-orange toolbox on the right desk and a pegboard of hand tools on the right wall;
  yellow = a thick worn repair manual; cyan = a small shelf of personal things on the left wall;
  the grid at the bottom = the front of a drawer cabinet: the top row has 6 drawers with brass handles, the row below has small padlocks,
  and it continues past the bottom edge of the picture;
  dark shapes at the corners = foreground things cut off by the frame: a crate of salvaged parts (bottom left), a work jacket hanging on a chair (bottom right),
  a bundle of cables hanging from the ceiling (top right).
- Image 2 is the COLOR SWATCH: walls and shadows from the top row, bright things from the middle row, accents from the bottom row.
- Image 3 shows how some of the objects look (CRT, terminal, bell, recorder, toolbox, manual, license case). Use it ONLY for their design and materials.
  Do NOT copy its camera, its flat front view or its layout.

THE PLACE
- A cramped corridor booth where the owner also lives: a small hot plate with a kettle and empty instant noodle cups, overdue bills and a seizure notice pinned
  to the wall (blank paper, no letters), a few photos, a small fan, boxes of salvaged cyberware parts. Busy and lived-in, but the counter work area stays clear.
- The window is SMALL. Behind it is a close, narrow corridor with depth; one ordinary cyberpunk customer stands right behind the window,
  lit from above by a cold white light. Glassless opening; its bottom edge is the back edge of the counter.
- Each group of objects has its own color: tools rust-orange, comms gear cream and teal, personal things dull red and green, the terminal amber, the CRT green.
  Walls stay muted gray-teal. Corners and the area under the desks are dark; the work mat under the lamp and the customer's face are the brightest.

STYLE
- Real pixel art drawn on a 960x540 pixel grid and enlarged with hard square pixels. Flat color clusters, 2-3 shades per material,
  outlines in a dark color of the object (not black), no gradients, no blur, no noise. Objects overlap naturally; nothing is lined up in a neat row.

DO NOT
- No text, letters, numbers or logos anywhere (screens, papers, labels are blank). No UI panels, no speech bubbles, no buttons.
- No sleeping bag, no food vending machine, no advertisement posters. No watermark, no sparkle mark.
```

**받으면 확인할 것:** ① 소실점과 원근(옆벽·책상이 창 가운데로 모이는지) ② 밝기 덩어리(작업판·얼굴이 가장 밝고 가장자리가 어두운지: 흐린 3단 지도로 비교) ③ 시선 길 ④ 색 테두리 자리에 물건이 있는지 ⑤ 디테일 칸 비율(목표 60% 안팎)과 색 다양성(목표 2.3 이상) ⑥ 전경이 테두리에 잘리는지 ⑦ 글자 없음 ⑧ Probably Stolen(ps-08)과 나란히 봐서 따라 한 티(침낭, 디스펜서, 광고, 같은 ㄱ자 책상 모양)가 없는지.

### 8-18. 방 구조 후보 A~D 외관 시안 (ChatGPT, 2026-11-18 요청문 작성, 구조를 고르기 위한 비교용)

**왜:** 복도 부스 + 창 너머 손님 + 아래 보관함은 Probably Stolen과 구조가 거의 같다. 본인 제안으로 방 구조 자체를 바꿀 후보 네 가지(A 사이버 전파사 열린 매대, B 방탄창 거래 창구, C 바 카운터식, D 구룡성채식 단면도)를 같은 조건으로 그려 비교한다. 코드 스케치는 `layouts/structure-options.png`(`tools/make_structure_options.py`). 고르기 전까지 8-17(0C)은 넣지 않는다.
**방식:** 새 대화 하나에서 A → B → C → D 순서로 한 장씩. 첨부는 `palette-tone-v2.png` 한 장. 저장 `generated/0D-concept-A.png` ~ `-D.png`. 게임 재료가 아니다.
요청문은 이 대화에서 준 네 문장(공통 STYLE 블록을 각각 끝에 붙임).

### 8-19. 기준 화면 0F(의체 가게 정체성) + 손님 8명 시트 (ChatGPT, 0E와 같은 대화, 2026-11-18 요청문 작성)

**스타일 비교 판정(0E, 11-18):** ① 플랫 평평한 칸 64%·32색 차이 3.4, ② 리뉴 클레르 54%·4.1, ③ 셀화 57%·4.5. 숫자는 ①이 가장 평평했지만 확대하면 빛 번짐·에어브러시가 남았고, ②는 같은 굵기 선·평평한 면·딱 잘린 빛 도형으로 가장 깔끔했다. 따로 얹을 그림이 많아 경계가 분명하고 판정이 쉬운 ②로 확정(본인). 규칙은 art-spec 0-2절. 세 장 모두 손님이 흔한 AI 애니 소년이고 손목 포트 케이블이 흐지부지 끝났다.
**① 0F:** ②를 바탕으로 의체 가게 정체성(셔터 밑 의수·손·다리 걸이, 진열장 의안 칸과 빈 가격표, 왼쪽 벽 엑스레이 판독등, 인공 피부 두루마리, 셔터 위 빈 손글씨 간판, 왼쪽 전경 의족, 손님 손목 포트에 꽂힌 빨간 케이블), 손님을 지친 40대 배달 라이더(산업용 의수)로. 참고: 2077·에지러너스 리퍼닥, 알리타 이도 진료소, 블레이드 러너 츄 작업장, 의수족 보장구 가게, 안경점, 치과 기공소, 원단 가게, 세운상가 손글씨 간판. 저장 `generated/0F-styleframe-01.png`.
**② 손님 8명:** 같은 스타일, 2x4, 같은 크기·눈높이, 마젠타 배경. 흔한 한국 직업 + 그 일 때문에 단 의체(배달 라이더, 시장 할머니, 고등학생, 공사장 반장, 회사원, 택시 기사, 조직원, 야간 간호사), 사실적인 만화 비율, 작은 눈, 실루엣 하나·포인트 색 하나. 참고: 에지러너스, 2077 갱단, 아키라, 공각기동대, 블레이드 러너 2049, 뫼비우스·에르제. 저장 `generated/6A-customers-01.png`.
요청문 원문은 이 대화에서 준 것.

### 8-20. 0F 판정과 3차 방향(빛·색, 화면 속 UI, 손님을 사펑 의뢰인으로) (2026-11-18 밤)

**0F-01 판정(`0F-styleframe-01.png`):** 본인 "왼쪽 상자가 사펑스럽지 않고 너무 어수선, 전등이 공부용, 선이 이상하게 연결". 3x3 구역 디테일이 65~93%로 고르게 빽빽하고 손님 구역이 가장 낮았다(50%). 작업판에 떼어 낸 의수 + 손님 의수 + 사람 손목 케이블로 이야기가 꼬였다.
**0F-02 판정(`0F-styleframe-02.png`, 같은 대화 수정):** 전체 디테일 69% → 56%, 오른쪽 87 → 56%, 왼쪽 상자 대신 회선 랙, 링 확대경 조명, 팔 하나, 걸이 둘, 공구 그림자판. **남은 것:** ① 손님 구역이 여전히 가장 덜 그려지고(40%) 왼쪽 랙이 가장 빽빽·밝음(72~76%, L 38 > 손님 얼굴 25) ② 색 다양성 1.59, 강한 색 0.7%로 회청색 일색이 되어 깨끗하지만 밋밋함 ③ 빨간 케이블이 작업판 모서리에서 끝나 손목 포트에 안 꽂힘 ④ 손님이 배달 가방을 멘 일반인이라 "의체를 고치러 온 사펑 세계 사람"으로 안 보임(본인).
**3차 방향:** 가게 안 자체 네온(분홍·청록 관, 글자는 코드)으로 손님 테두리빛과 색을 주고, 랙은 어둡고 단순하게, 손님 얼굴과 의수를 가장 밝게. 화면 속 UI(엑스레이 판독등 = 이번 손님 부위 스캔, 분석기 화면, POS, 번호판, 간판, 연체 시 셔터의 빨간 압류 딱지, 맞은편 셔터가 하나씩 내려가는 시계). 화면 아래 가장자리에 주인의 손(한쪽 의수). 손님은 의체가 몸의 일부인 거리 사람(손상된 부위가 보임). 요청문은 이 대화에서 준 것(0F-03, 손님 8명 2차).

**11-18 밤 이후 바뀐 것:** 압류 딱지와 맞은편 셔터 시계는 뺐다(본인). 손님은 조합식으로 정해서 손님 8명 시트 2차는 보류한다(art-spec 5절).

**0F-03 요청문 (0F-02를 뽑은 대화에서 이어서, 저장: `generated/0F-styleframe-03.png`):**
```
Keep this exact stall, camera, layout and style (one thin consistent line, flat colors, one hard shadow tone, no gradients, no glow blur, no gloss), same image size.
It is clean now but too flat and gray. Change these:

1. LIGHT AND COLOR: add the stall's own neon tube sign on the inner right wall (a blank glowing magenta tube frame, no letters) and a thin cyan neon strip
   along the left edge of the opening. Their light gives the customer a magenta rim light on one side and cyan on the other, and colored highlights on metal.
   Shadows stay dark and colorless.
2. PRIORITY: the customer's face and the broken cyber arm on the mat are the brightest and most detailed things. Make the left line rack darker and simpler
   (a calm dark shape with only a few small lit jacks) so it does not compete.
3. THE CABLE: the single red cable from the rack must clearly PLUG INTO a port on the wrist of the cyber arm on the mat. Visible connector, no loose end.
4. THE SHOPKEEPER'S HANDS at the bottom edge of the picture, cut off by the frame, reaching toward the arm: the left hand human in a worn fingerless glove
   holding a thin probe, the right hand an old dull-metal cyber hand.
5. NEW CUSTOMER instead of the delivery rider: a woman in her 30s from the cyberpunk streets, tired and wary, techwear jacket with unlit LED piping,
   undercut hair, thin subdermal implant lines on her cheek and a small optic implant by one eye. Her own matte black cybernetic left arm rests on the mat;
   it is cracked at the elbow with exposed orange wiring and a few tiny sparks. Realistic comic proportions, NOT a pretty anime face.
6. Make the X-ray lightbox a clean bright panel (blank skeleton diagram of an arm), the number board and the signboard blank.
Keep the glass trays of eyes, ears and fingers, the tool shadow board, the skin rolls, the ring magnifier lamp, the POS, the microphone.
No text, letters, numbers or logos. No watermark, no sparkle mark.
```
**받으면 확인할 것:** ① 손님 얼굴과 의수가 랙보다 밝은지(상위 10% 밝기) ② 색 다양성 2.0 이상, 강한 색 3~8% ③ 케이블이 손목 포트에 꽂혔는지 ④ 의체가 몸의 일부이고 고장 부위가 보이는지, 애니 얼굴이 아닌지 ⑤ 스타일 ②(같은 굵기 선, 평평한 면, 번짐 없음)가 유지됐는지.

## 9. 수리 장면 요청문 (제미나이, 2026-11-15, 아래 9-4가 실제로 쓴 최종본)

수리 미니게임(코드 시연: `../prototype/repair-demo.html`)의 자리표시를 그림으로 바꾸기 위한 요청이다. 동작은 코드가 하고, 그림은 **고정된 물건 한 장씩**만 필요하다. 상세한 이유는 core 1-2-3과 HANDOFF 3절.

**공통 방법:** 새 대화마다 ① 1절 공통 지시문을 맨 앞에 붙이고 ② 가게 그림 `generated/1A-shop-05.png`를 첨부하고 ③ 아래 틀에 한 물건씩 채워 넣는다(8-2 선반과 같은 방식). 한 대화에 한 물건, 마음에 드는 것을 `generated/`에 `2A-...`로 저장한다. 같은 대화에서 이어서 하면 이전 그림을 복사하고, "그리지 마라"로 쓴 단어는 오히려 그려 버리니 **있어야 할 것만 쓴다.**

### 9-1. 작업대 배경 (수리 창 뒤, 배경이라 마젠타 아님)
```
The attached image is the shop; use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
Draw ONE image: a technician's workbench seen straight from the front, filling the whole canvas.
- Canvas 1600x900.
- The lower two thirds is a wide dark worn steel work surface with scratches and a few faint stains. Its middle part is a large, smooth,
  empty area where small parts will be placed later.
- The upper third is a dark navy wall with a metal pegboard, a few empty hooks, and one small dim cyan neon strip along the top.
- Mood: dark, a little cozy, lit from above.
Style: chunky pixels, 2-3 flat shade steps, no gradients, no blur, no text, no watermark, no sparkle mark.
```

### 9-2. 부위 내부도 (틀 + 8개 줄, 마젠타 배경)
```
Pixel art game sprite on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
The attached image is the shop; use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
Draw ONE object: [부위 줄], shown as a technical close-up, centered, with a wide margin of magenta around it.
Canvas 768x768. The part is drawn large and clearly readable, with simple blocky shapes.
Style: chunky pixels, 2-3 flat shade steps, no gradients, no blur, no text, no watermark, no sparkle mark.
```

| # | 부위 | [부위 줄] 에 넣을 문장 |
|---|---|---|
| 1 | 렌즈 | an opened cybernetic eye, a round metal housing with the cover removed, showing a stack of glass lenses and a small adjustable alignment screw at its rim |
| 2 | 조리개 | an opened cybernetic eye iris, a round ring of thin metal blades around a dark center, with a small drive ring and a tiny gear beside it |
| 3 | 안구 구동부 | an opened cybernetic eyeball mount, a small spherical socket with two tiny motors on its sides and thin cables |
| 4 | 손가락 관절 | a cybernetic finger opened at one joint, showing a small hinge, a tiny gear and thin cables inside the metal casing |
| 5 | 관절 모터 | a cybernetic elbow joint opened, showing a cylindrical motor with gears and a few bolts around it |
| 6 | 촉각 센서 | a cybernetic fingertip opened, showing a small pad of sensor dots on a thin circuit board with fine wires |
| 7 | 유압 계통 | a cybernetic forearm opened, showing two thin hydraulic cylinders, small valves with bolts, and a short hose |
| 8 | 신경 접속부 | a neural port socket on a metal plate, with a row of small contact pins, a few fine wires and a small solder point |

### 9-3. 도구 아이콘 (틀 + 줄, 마젠타 배경)
```
Pixel art game sprite on a perfectly flat solid magenta #FF00FF background (no vignette, no gradient).
The attached image is the shop; use it ONLY for the material, the colors and the pixel size. Do not draw the shop.
Draw ONE object: [도구 줄], centered, tilted slightly, with a wide margin of magenta around it.
Canvas 512x512. Chunky blocky shapes, a dark handle with a bright neon accent color.
Style: chunky pixels, 2-3 flat shade steps, no gradients, no blur, no text, no watermark, no sparkle mark.
```

| 도구 | [도구 줄] |
|---|---|
| 드라이버 | a small precision screwdriver with a thin metal shaft |
| 기름 | a small oil dropper bottle with a pointed tip |
| 다이얼 조정기 | a small handheld tuning knob tool with a round dial |
| 핀셋 | a pair of fine metal tweezers |
| 납땜 인두 | a small soldering iron with a glowing tip |

### 확인할 것
- 먼저 **9-2의 1번(렌즈) 한 장**을 뽑아 그림체가 가게 그림과 맞는지 보고, 맞으면 나머지를 뽑는다.
- 요청문에 넣은 크기(768x768 등)는 제미나이가 잘 못 따른다. 크게 받은 뒤 후처리로 줄인다.
- 8개 내부도는 손동작이 바뀌어도(윤활을 조준으로 등) 쓸 수 있게 "고장 난 모습"이 아니라 "열린 모습"만 그린다.


### 9-4. 실제로 쓴 최종 문장 (2026-11-15)
위 틀(9-2, 9-3)에서 **바뀐 점**만 적는다. 공통: 색 문장을 `a few highly saturated neon accents (cyan and lemon yellow only, no pink, no magenta)`로 바꾸고, 부위마다 **손댈 곳에 밝은 레몬 노랑 포인트**를 넣는다(미니게임에서 만지는 자리). 금지 문장에 `symbols`를 더했다(유압 그림의 노란 손잡이에 글자 같은 무늬가 생겨서). 결과 파일은 원본을 따로 보관하고 `art/processed/`에 누끼 결과가 있다.

| 그림 | 바꾼 점 |
|---|---|
| 렌즈 | `seen from a slight angle, with its front cover removed`, `three separate round glass lens discs stacked`, `ONE LARGE alignment screw with a bright lemon-yellow head` |
| 조리개 | 날 여러 장이 둥근 구멍을 만들고 `one bright lemon-yellow adjustment tab`과 작은 톱니 |
| 안구 구동부 | 첫 결과(헤드폰 모양)는 반려. `eyeball sphere with a dark glass pupil`, `curved track ring`, `two small gears`, 양옆 모터에 노란 볼트 한 개씩 |
| 손가락 관절 | 첫 결과(원통)는 반려. `single long, slender cybernetic robot finger ... three dark metal segments joined by two joints`, `middle joint is opened`, 노란 기름 구멍 |
| 관절 모터 | `elbow joint ... exactly four bolts around it, each bolt head bright lemon yellow` |
| 촉각 센서 | `fingertip opened, sensor dots on a thin circuit board`, 노란 보정 다이얼 |
| 유압 계통 | 첫 결과(상자)는 반려. `robot forearm lying diagonally ... a large rectangular window is cut into the side`, 안에 피스톤 둘과 밸브 블록, 노란 밸브 손잡이 둘 |
| 신경 접속부 | `a row of four small contact pins ... the tip of each pin glows lemon yellow` |
| 도구 5종 | 드라이버(노란 고리), 기름통(노란 뚜껑과 방울), 다이얼 조정기(2차: `twelve clear evenly spaced notches ... one dark pointer line`), 핀셋(노란 끝), 납땜 인두(노란 끝) |
| 작업대 | 2차: `ONE continuous wide ... work surface ... no vertical seams`, 갈고리는 `simple empty metal hooks`. 3차는 결과 그림을 붙이고 `Remove only the small yellow square device ... Replace the curved J-shaped hooks with short straight round pegs` |
| UI 4종 | 공구 트레이(칸 5개), 게이지 틀과 글자 패널 틀(`inner area filled with solid flat magenta`로 안쪽을 비워 누끼 때 뚫림), 버튼(표면은 비움). 트레이는 `floats alone in the middle ... at least 150 pixels on every side`를 넣어야 아래가 작업대와 이어지지 않았다 |

**시행착오:** 제미나이 미리보기와 내려받은 파일이 다를 수 있다(트레이는 내려받은 것이 아래가 작업대 면과 이어져 있었음). 이름 뒤에 `(1)`이 붙은 중복 다운로드는 같은 파일이다.

### 8-21. 0F-03·0F-04 판정, 가게 겹 1차 (2026-11-19)

**0F-03(`0F-styleframe-03.png`):** 강한 색 0.7 → 1.8%, 머리 테두리빛(청록·분홍), 랙 어두워짐(상위 10% L 38 → 35), 엑스레이·번호판·간판 비움은 됨. 불합격: 얼굴 상위 10% L 40으로 통로(48)·일감(55)보다 어두움, 케이블이 작업판 왼쪽에서 바늘처럼 끝남, 팔이 둘처럼 보임(0F-01과 같은 꼬임), 분홍 네온이 통로에 달림, 주인의 손이 진열장을 짚음, 유리 반사광.
**0F-04(`0F-styleframe-04.png`, 같은 대화 수정):** 강한 색 3.2%로 합격, 팔 하나로 이어짐. 나머지(얼굴 L 39, 케이블은 팔꿈치에 따로 꽂힘, 네온 위치, 손, 반사)는 그대로. 같은 그림 수정은 원래 그림을 지키려는 성향이 강해 더 고치지 않기로 했다. **0F-04를 스타일·색·물건 자리 기준으로 쓰고, 케이블(코드), 손님 얼굴(손님 겹), 주인의 손(4겹)은 각 겹에서 맞춘다.**

**가게 겹 요청문(0F-04 첨부, 같은 대화):**
```
Use the attached picture as the base and make the empty SHOP LAYER of it for a game.
Keep exactly the same camera, size, layout, colors and drawing style (one thin consistent line, flat colors, one hard shadow tone).

Remove these completely:
1. The customer, and everything seen through the open front (the aisle, the shops across, the people, the neon signs out there).
   Fill the whole opening with flat solid magenta #FF00FF, edge to edge, no gradient. Keep the hanging cyber arm and leg on their hooks in front of it.
2. The cyber arm on the mat, both red cables (the rack jack stays empty), the sparks, and the shopkeeper's hands. The empty work mat stays.
3. All baked light: no light beam under the ring lamp, no light pools, no glow around the neon tubes, no reflections or shine on the counter
   and the glass. The counter top and the glass are matte. The ring lamp and the neon tubes are drawn as plain flat colored shapes.

Change these:
4. Add a blank magenta neon tube frame (no letters) INSIDE the stall on the right wall, above the tool board. Keep the cyan strip on the left edge of the opening.
5. Leave a small clear gap between objects so none of them touch: the ring lamp base and the pen cup, the ticket dispenser, the microphone and its
   recording deck, the POS register and its receipt printer. Each tray in the glass case is separate.

Keep the X-ray panel, the number board and the signboard plain and blank.
No text, letters, numbers or logos. No watermark, no sparkle mark.
```
**판정(`7A-shop-01.png`): 합격.** 마젠타는 한 덩어리(49만 점, 색 표준편차 3 이하, 떨어진 점 66개). 물건 자리는 0F-04와 0~2px 차이(링 조명 받침만 띄우느라 19px 이동). 빛 원뿔과 손·케이블·손님이 빠짐. 남은 것: 안쪽 분홍 네온은 안 생김(→ 깜빡임 움직임과 함께 코드로 그린다), 마이크·녹음 데크와 POS·영수증 프린터는 붙어 있음(→ 둘 다 한 기능이라 하나의 누르는 물건으로 묶는다), 진열장 유리 안에 딱 잘린 빛 띠가 남음(평평한 도형이라 허용). 램프 꺼짐 판은 빛을 굽지 않았으므로 그림 대신 코드(링 부분만 어둡게)로 한다.

**통로 겹 판정(`7B-aisle-01.png`, 1671x941): 합격(11-19).** 사람·글자 없음, 소실점이 가게 겹의 열린 앞면 가운데와 맞음(겹쳐 보기). 손님 자리(아래 가운데) L 중앙 24·상위 10% 28로 차분하고 어두움. 통로 그림이 캔버스 전체라 열린 앞면(약 990px 폭)보다 넓어 시차 여유가 충분하다. 0.8배로 줄여 넣으면 양옆 가게의 분홍·주황 간판이 열린 앞면 안에 들어와 색이 더 산다(게임에서 배율을 정할 때 비교). 처리할 것: 가게 겹 마젠타 가장자리에 보라 번짐이 1~2px 남아 키잉 때 번짐 제거가 필요하다.

**일감 시험 1차(`7C-job-arm-01`, 저장 안 함):** 스타일·마젠타는 맞았지만 열린 앞면 가운데에 950x280으로, 옆에서 본 팔(손바닥 위)로 그려져 작업판(위에서 비스듬히 본 판) 위에 얹으면 붕 뜸. 각도는 코드로 못 고쳐 다시 요청.
**일감 시험 2차(`7C-job-arm-02.png`): 합격(11-19).** 손등이 위인 위에서 본 팔, 길이:높이 4.6, 손목 포트가 위를 봄, 마젠타 흔들림 2 이하. 코드로 폭 430px(작업판 약 530px)로 줄이고 **세로를 0.7배로 눌러**(→ 11-19 시제품에서 길쭉해 보여 폭 370px, 세로 0.92배로 바꿈. 길이:두께 6.5 → 4.9, 0F-04는 약 4) 작업판의 기울기에 맞추고 그림자 한 단계를 얹으니 작업판 위에 놓인 것으로 읽힌다(비교 그림은 임시). 눌러도 선 굵기 차이가 이 크기에서는 눈에 띄지 않는다. 일감은 앞으로 "위에서 본 모습, 크게 가운데, 마젠타, 그림자 없음"으로 뽑고 자리·크기·누르기·그림자는 코드가 맡는다.

### 8-22. 손님 조합식 1차: 몸과 머리 (2026-11-19)

규격은 art-spec 5절 "규격 1차". 0F-02~04를 뽑은 같은 대화에서 이어서 하고 `0F-styleframe-04.png`를 다시 첨부한다(스타일과 손님 크기 기준).

**① 몸 한 판** (저장: `generated/8A-body-mid-01.png`)
```
In EXACTLY the same style as the attached picture (one thin consistent dark line, flat colors, one hard shadow tone, no gradients, no glow blur, no gloss),
draw a CHARACTER BODY SHEET for a game on a perfectly flat solid magenta #FF00FF background. No head: these bodies get separate heads later.

Two bodies side by side, the SAME person and the SAME pose, front view, waist up, same size, a wide magenta gap between them:
- medium build adult, standing straight, both arms hanging down at the sides, hands not visible (the picture ends at the waist).
- clothes: a dark gray-green techwear jacket with a TALL STAND-UP COLLAR that is open at the top like an empty ring (the neck hole is empty, filled with magenta),
  unlit LED piping along the zipper, a small chest strap. Simple, readable shapes.
- LEFT body: both arms are human arms in the jacket sleeves.
- RIGHT body: identical, but the person's LEFT arm (on the viewer's right) is a matte black cybernetic arm from the shoulder down, the sleeve cut off
  at the shoulder, with a visible joint ring where it meets the shoulder.
The bottom edge of both bodies is a straight horizontal cut at the waist. Nothing else in the picture.
No text, letters, numbers or logos. No watermark, no sparkle mark.
```

**② 머리 4개** (①을 받은 뒤 같은 대화, 저장: `generated/8B-heads-01.png`)
```
Same style. Draw 4 HEADS for the same game on a perfectly flat solid magenta #FF00FF background, in one row, same size, same eye height, wide gaps.
Each head is front view with a LONG NECK that ends in a straight horizontal cut (the neck will slide into a tall jacket collar).
Realistic comic proportions, NOT pretty anime faces, tired or wary expressions, people of a cyberpunk street:
1. a woman in her 30s, undercut dark hair, thin implant lines on one cheek;
2. a man in his 40s, stubble, short gray-streaked hair, a small metal plate at the temple;
3. a woman in her 70s, short permed gray hair, deep wrinkles, one glowing optic eye;
4. a man in his 20s, shaved sides with a short mohawk, a scarred lip, a neural jack behind the ear.
Same lighting as the stall: soft front light from the work lamp, a thin cyan rim light on the left side of each head. No hair or shoulders touching the cut edge.
No text, letters, numbers or logos. No watermark, no sparkle mark.
```
**받으면 확인할 것:** ① 몸 두 판의 자세·크기·옷깃이 같은지(차이 지도) ② 옷깃 구멍이 비었는지(마젠타) ③ 머리 4개의 크기·눈높이·목 굵기가 고른지 ④ 머리를 옷깃 뒤에 넣었을 때 이음매가 안 보이는지(시제품에 끼워 봄) ⑤ 얼굴 밝기가 가게 물건보다 높은지 ⑥ 스타일 ②.

**결과와 방향 변경(11-19):** 몸 시트(`8A-body-mid-01`)와 머리 4개(`8B-heads-01`)는 받았지만, 머리를 따로 그리니 목이 원기둥이라 끼우면 기괴했다(본인). 이어서 "몸은 픽셀 그대로, 머리만 추가"(목적 설명 포함)로 요청한 40대 남성(`8C-bust-02`)은 인물은 좋았지만 몸을 다시 그렸다(폭 638 → 778px, 55px 이동, 일치 0.38). → **조합식을 접고 통 인물 4명씩 한 줄 시트로 바꿨다**(art-spec 5절). 시험 요청에 쓴 몸 하나짜리 첨부는 `layouts/body-mid-human.png`.

**통 인물 시트 요청문(0F-04와 8C-bust-02 첨부, 저장 `8D-customers-01.png`):**
```
Context: these are customers for a game set in the attached cyberware repair stall. Each customer appears alone behind the counter, seen from the head
down to the hips; everything lower is hidden behind the counter. I need a lineup where every person has the SAME scale and framing,
to cut them apart and use them one by one. The second attached picture (the man in the gray-green jacket) is the reference for scale, pose and style.

Draw a LINEUP of 4 different customers side by side on a perfectly flat solid magenta #FF00FF background, with a wide magenta gap between them.
Same style as the references: one thin consistent dark line, flat colors, one hard shadow tone, no gradients, no glow blur, no gloss.
Every person: front view, standing straight, arms hanging down at the sides, drawn from the top of the head down to the upper thighs,
the bottom edge a straight horizontal cut across the upper thighs (hands may show at the sides of the thighs).
The same eye height and the same shoulder height as the reference man, a natural neck. Soft front light, a thin cyan rim light on the left side.
Each person has their own clothes, silhouette and one accent color. Cybernetics are part of the body (plates under the skin, implant lines, optics, ports).
Realistic comic proportions, varied ages and body types, tired or wary expressions, NOT pretty anime faces.
1. a cargo worker woman in her 30s, broad build, undercut dark hair, implant lines on her cheek, a sleeveless padded vest over a work shirt, matte black cyber arm;
2. a market grandmother in her 70s, small and thin, short permed gray hair, one glowing amber optic eye, a flowered scarf and a quilted coat;
3. a gang member in his 20s, lean, short mohawk, a scarred metal jaw plate, a red bomber jacket, a chrome arm up to the shoulder;
4. a night-shift nurse in her 30s, tied-back hair, a neural port on her neck, scrubs under a light blue puffer jacket, tired eyes.
No text, letters, numbers or logos. No watermark, no sparkle mark.
```
**판정(`8D-customers-01.png`): 합격.** 머리 위 y 174~247(키 차이 자연스러움, 할머니가 가장 작음), 아래끝 모두 y 892 일직선, 간격 18~25px로 좁지만 떨어져 있음, 얼굴 상위 10% L 64~67로 가게 물건보다 밝음. 머리 크기가 0F-04 손님과 같아 1.15배로 시제품에 넣었다. ChatGPT가 이 요청에서 남의 캐릭터 그림 2장을 웹에서 찾아 함께 보여 줬다(작가 워터마크 있음) — 저장하지 않았고, 다음부터 요청문 첫머리에 "Do not search the web; generate the image directly."를 넣는다.

**시트 2·3 (11-19):** 처음 준 시트 2·3 요청문(배달 라이더, 학생, 회사원, 택시 기사 / 노점상, 부두 노동자, 노인, 스트리머)은 직업이 앞에 있어 평범한 옷의 손님이 나온다는 본인 지적("세계관에 맞게, 아까 고글 단발녀처럼")으로 버리고, **겉모습 먼저** 쓰는 요청문으로 바꿨다(art-spec 5절 디자인 원칙: 머리의 기계 하나, 좌우 비대칭, 하네스·끈·케이블, 강조색 하나, 머리 모양 실루엣). 넷러너·경호원·해결사·크롬 중독 청년(`8D-customers-02`), 고물상·클럽 가수·회사 도망자·퇴역 군인(`8D-customers-03`). **판정: 둘 다 합격.** 머리 폭(위에서 60px 아래) 128~174px로 01(109~192)과 같은 범위라 같은 배율 1.06·같은 기준으로 넣었다. 아래끝 911·908 일직선, 사람 사이 떨어져 있음, 얼굴 부근 상위 10% L 60~70. 해결사는 담배 든 손을 올려 손이 보이지만 자연스럽다. 시제품 손님 12명.

**01 다시 뽑기 1차(`8D-customers-04.png`, 원본 webp는 옆에 둠):** 요청한 네 명(화물 노동자, 할머니, 갱단원, 의사) 대신 젊고 마른 "용병" 넷이 나왔다(크기·잘림·마젠타는 합격, 얼굴 상위 10% L 57~64). 02 넷러너와 겹치는 둘(빨간 바이저 여자, 청록 단발 마스크 여자)은 빼고 **노란 재킷 남자·보라 모히칸만 풀에 넣었다**(본인). 같은 대화에 "목록을 안 따랐다, 나이·체형·옷 종류를 다르게, 짧은 상의 금지, 하네스는 한 명만"을 덧붙인 재요청문을 줬다(저장 예정 `8D-customers-05.png`). 시제품 손님 14명.

### 8-23. 수리 v3 그림 (2026-11-19)

크롬 팔을 뽑은 대화에서 이어서 받았다(요청문 원문은 대화에 있음, 요지만 적음).
- `9A-arm-closed-01`, `9A-arm-open-01`: 위에서 본 큰 크롬 팔, 덮개 판 + 별 머리 나사 4개 / 같은 팔의 모듈 4개(모터, 풀리, 칩, 단자). 위치는 0~1px로 맞고 윤곽선만 살짝 다시 그려짐(덮개를 열 때 0.25초 겹쳐 바꿈).
- `9B-parts-faults-01`: 교체 부품 4개 + 고장 덧그림 6개(그을음, 녹, 실금, 냉각액, 오염, 휜 핀). 반투명 얼룩의 보라 기운은 처리 스크립트에서 뺌.
- `9C-mat-close-01`: 작업판 가까운 배경.
- `9D-meter-01` 측정기, `9E-manual-01` 정비 지침서(빈 표 + 빨강·노랑·파랑 탭), `9F-plate-port-01` 명판·낡은 명판·진단 포트, `9G-tools-01` 공구 8개(비트 셋은 끝 모양과 손잡이 색으로 구분), `9H-parts-02` 부품 두 번째 모델, `9I-tray-tags-01·02` 쟁반·가격표·메모 카드. 모두 합격. 확대경 렌즈에 비친 마젠타는 유리색으로 바꿈. 본인: "없던 파츠들 직접 만들지 말고 요청문으로 자료 뽑아서 쓰는게 좋아보임".
- `9A-arm-empty-01`: 모듈을 뺀 빈 칸 판. 팔을 다시 그려 연 그림과 (5, 35)px 어긋나고 칸 모양도 달라 통째로는 못 씀 → 칸마다 같은 자리를 잘라 덧댐 조각(`empty-*.png`)으로 씀. 이음매는 칸 안쪽이라 눈에 거슬리지 않음.
- `9A-arm-closed-02`(11-19): 작은 덮개(01)는 열린 칸보다 작아 덮개 밖까지 열렸다(본인: "완성 기준의 저 부분에 그 파인 부분만큼"). 열린 그림을 첨부해 "열린 칸 전체를 덮는 판으로만 닫아라"고 다시 받음 → 열린 그림과 0~1px 일치. 바탕은 늘 열린 그림, 덮개는 두 그림이 다른 곳만 잘라 냄. 단 잘라 낸 덮개에 주변 장갑 조각과 꼬리가 붙어 치웠을 때 들쭉날쭉 → 덮개만 따로(같은 캔버스·같은 자리, 나사 구멍 빈 채) `9J-cover-02`로 요청 중.
- `9K-meter-probes-01`: 선 없는 측정기(빨강·검정 소켓) + 탐침 둘. 측정기는 작업판 오른쪽에 늘 놓이고, 잴 때 탐침이 대상(진단 포트, 모듈, 부품함 부품)에 꽂히며 선은 코드로 그림(두 점을 잇는 줄이라 그림으로 받기 어려움).
- **덮개 다시 받기(진행 중, 다른 컴퓨터에서 이어서):** `9A-arm-closed-02`(판 위 장갑 조각이 덮개에 딸려 옴), `-03`(판은 깔끔하지만 나사가 십자이고 위쪽 장갑이 살짝 다시 칠해짐)은 둘 다 열린 그림과 0~1px로 맞지만 덮개 모양이 기준과 달랐다. 본인: "덮개는 사이즈가 정확하게 재어져야지", "대놓고 선으로 가이드라인 있지 않아?" → 열린 그림의 칸 윤곽선을 그대로 따서(검은 선을 벽으로 장갑을 칠해 나가고 남은 곳) 안내 그림을 만들었다. 가운데 나사 테두리는 나사를 박아야 하므로 테두리 바깥선까지 넓혔고, 전선 칸 오른쪽 위는 비스듬한 모서리선을 따라 고쳤다(본인 지적). 안내 그림 `layouts/cover-guide-01.png`, 꼭짓점 좌표 `layouts/cover-guide-01.txt`(1672x941 기준, 팔 밖 0점). 나사 자리 = 칸 테두리에 실제로 뚫린 구멍 (1042,334) (1361,334) (1042,526) (1362,525).

  요청문(크롬 팔 대화, `9A-arm-open-01.png`와 `layouts/cover-guide-01.png` 첨부, 저장 `generated/9A-arm-closed-04.png`):
```
Do not search the web; generate the image directly.
Attached: (1) the open arm, (2) the same open arm with a GUIDE drawn on it: a cyan outline and 4 red dots.

Make the CLOSED version of the open arm (1). Keep everything outside the cyan outline EXACTLY as in picture (1), pixel for pixel:
same arm, same position, same size, same angle, same colors and lines. The canvas stays 1672 x 941.

Inside the cyan outline, draw ONE armored cover plate that fills the outline EXACTLY and follows its shape: it is NOT a plain rectangle —
it is lower on the left (over the motor recess), taller in the middle (over the rim with the 4 holes) and lower again on the right (over the connector and cables).
Same chrome as the arm, a thin beveled edge along the whole outline, one or two simple panel seams. Nothing of the inside may be visible.
Put exactly 4 star-head (Torx, six-pointed star socket) screws, one centered on each red dot, at exactly those positions.
Do NOT draw the cyan outline or the red dots in the result. Do not change the armor outside the outline.
Same flat solid magenta #FF00FF background. Same style (one thin consistent dark line, flat colors, one hard shadow tone). No text, no watermark, no sparkle mark.
```
  받으면: ① 덮개 밖이 열린 그림과 0~1px인지 ② 판이 청록 윤곽에 맞는지 ③ 나사 4개가 빨간 점 ±5px인지 ④ 별 나사인지 잰다. 맞으면 `tools/build_repair_v3.py`의 `SRC['closed']`를 04로, 덮개 자르기를 "두 그림이 다른 곳" 대신 `cover-guide-01.txt` 다각형(경계 몇 px 여유)으로, `SCREWS`를 위 네 점으로 바꾸고, 페이지의 덮개 누르는 범위를 판 모양(덮개 그림의 불투명한 곳)으로 줄인다. 나사가 십자로 오면 정답 비트를 십자로 바꿔도 된다(모델마다 나사 종류가 다르면 비트 고르기가 판단이 됨).


### 8-24. 덮개를 따로 받기: 본인이 그린 선 기준 (2026-11-19)

8-23의 "닫힌 팔을 통째로 다시 그리게 하는" 방식(`9A-arm-closed-02`, `-03`, 안내 그림 01)을 접고, **빈 팔(`9A-arm-empty-01`)은 그대로 바탕에 두고 덮개 판만 같은 캔버스에 따로 받아 코드로 얹는다.** 닫힌 팔을 다시 그리면 덮개 밖의 장갑이 매번 조금씩 변해 어긋났기 때문이다. 덮개만 받으면 바탕은 늘 같은 그림이다. 닫힘 = 빈 팔 + 덮개, 열림 = 빈 팔(+ 모듈).

- **본인이 `9A-arm-empty-01` 위에 빨간 선을 직접 땄다**(`generated/제목 없음.png`). 칸 테두리 전체에 중앙 테두리의 나사 보스 4개까지 감싸는 선이다. 8-23의 01 안내 선(열린 그림 기준)과 달리 **이 선이 기준이다.**
- **선을 다각형으로 정리했다:** `tools/make_cover_guide.py`가 빨간 선의 가운데를 따서 꼭짓점 35개로 단순화(허용 오차 1.6px)한다. 결과 `layouts/cover-guide-02.png`(빈 팔 + 청록 윤곽 + 빨간 점 4개), `layouts/cover-silhouette-02.png`(마젠타 바탕에 덮개 모양만), 좌표 `layouts/cover-guide-02.txt`(1672x941 기준).
- **나사 자리 4곳**(보스 구멍의 어두운 덩어리 중심을 잰 값): (1042, 368) (1366, 369) (1035, 551) (1367, 553). 8-23의 값(1042,334 등)은 팔이 (5, 35)px 어긋난 열린 그림 기준이라 **이 그림에는 쓰지 않는다.**

요청문(크롬 팔 대화, `layouts/cover-silhouette-02.png`와 `layouts/cover-guide-02.png` 첨부, 저장 `generated/9J-cover-03.png`):
```
Do not search the web; generate the image directly.
Attached: (1) a flat gray SILHOUETTE on a magenta canvas with 4 red dots, (2) the open robotic forearm with a cyan outline and the same 4 red dots drawn on it.
The cyan outline in (2) is exactly the silhouette in (1), at the same position on the same canvas.

Draw ONLY the armored cover plate that closes that opening, as a separate object on the magenta canvas.
Canvas 1672 x 941, same as (1). The plate must fill the gray silhouette in (1) EXACTLY: same outline, same position, same size.
Do not draw the arm, the hand, or anything else. Everything outside the plate is flat solid magenta #FF00FF.

The plate is seen from straight above, same view and same style as the arm in (2): same gunmetal chrome, one thin consistent dark outline, flat colors, one hard shadow tone.
It is NOT a plain rectangle: lower on the left, taller in the middle where the four screws are, lower again on the right. Keep the notched corners of the silhouette.
Give it a thin beveled edge along the whole outline and one or two simple panel seams. The surface is closed and solid: nothing of the inside is visible.
Put exactly 4 screw heads, one centered on each red dot, at exactly those positions. Use star-head (Torx, six-pointed star socket) screws.
Do NOT draw the red dots or the cyan outline in the result. No text, no watermark, no sparkle mark.
```
받으면 잰다: ① 판 바깥이 전부 마젠타인지(팔이 남지 않았는지) ② 판 윤곽이 실루엣과 몇 px 어긋나는지(어긋나도 코드가 실루엣 다각형으로 잘라 맞추므로 ±4px면 쓴다, 판이 더 작으면 불합격) ③ 나사 4개가 빨간 점 ±5px인지 ④ 별 나사인지. 맞으면 `tools/build_repair_v3.py`에서 닫힌 그림 대신 `9A-arm-empty-01` 위에 이 덮개를 얹고(자르기는 `cover-guide-02.txt` 다각형), `SCREWS`를 위 네 점으로 바꾼다. 나사가 십자로 오면 정답 비트를 십자로 바꿔도 된다(HANDOFF 5절).

**8-24 결과 기록(11-19):** 1차(`9J-cover-03`)는 판이 윤곽보다 약 30% 크고 아랫줄 나사가 27px 아래(불합격). 2차(재요청, 안내 `layouts/cover-fix-01.png`)는 크기·모양은 거의 맞고(가로 770~1546, 세로 369~584) **판 전체가 약 20px 아래로 밀리고** 윗줄 나사가 구멍 23px 아래, 아랫줄 8px 어긋남(불합격). 모델은 첨부 윤곽을 따라 그리지 않고 참고해 새로 그려서 좌표가 몇십 px씩 틀린다. 3차는 "새로 그리지 말고 이전 그림을 고쳐라" + 좌표를 숫자와 비율로 전부 적는 요청문(아래, 첨부 `layouts/cover-fix-02.png`)으로 한다.

요청문 3차(같은 대화에서, `cover-fix-02.png`(이전 결과 + 청록 윤곽 + 빨간 점)과 `cover-silhouette-02.png` 첨부, 저장 `generated/9J-cover-04.png`):
```
Do not search the web; generate the image directly. This is an EDIT of your previous plate, not a new drawing.

Attached: (1) your previous result with a cyan TARGET outline and 4 red TARGET dots drawn on it, (2) the flat gray target silhouette on magenta with the same 4 red dots.
Both attachments use the same 1672 x 941 canvas. Keep that canvas exactly: no crop, no resize, no margin change.

KEEP: the design of the plate exactly as in your previous result (same chrome, same dark outline, same bevels and panel seams, same star-head screws, same lighting).
CHANGE ONLY the position and size, as follows. Everything outside the plate stays flat solid magenta #FF00FF.

1) The plate's OUTER EDGE must lie exactly on the cyan line (the edge of the gray silhouette in (2)), within 3 px all the way around.
   Bounding box of the plate: left x = 766, right x = 1549, top y = 349, bottom y = 572 (pixels from the top-left corner).
   That is 783 px wide and 223 px high. In percent of the canvas: left 45.8%, right 92.6%, top 37.1%, bottom 60.8%.
   Your previous plate was 20 px too LOW at the top (top edge at y = 369) and 12 px too LOW at the bottom (bottom edge at y = 584): move it UP and make it slightly taller (about 4% more height). Width is almost right (previous 770 to 1546).
2) The outline, walking clockwise from the left end (x, y in pixels):
   left end is a vertical edge at x = 767 from y = 420 down to y = 511;
   upper-left corner is cut diagonally from (769, 420) to (819, 391);
   the upper-left shoulder runs almost flat from (833, 388) to (1010, 379);
   then it steps UP along a short diagonal to the raised middle section: (1019, 362), (1033, 351);
   the raised top edge is flat at y = 349 to 352 from x = 1033 to x = 1383;
   then it steps DOWN along a short diagonal: (1393, 362), (1397, 375), (1403, 381);
   the upper-right shoulder runs almost flat from (1403, 381) to (1466, 384), then (1477, 382);
   upper-right corner is cut diagonally from (1477, 382) to (1541, 416);
   right end is a vertical edge at x = 1548 from y = 424 to y = 511;
   lower-right corner is cut diagonally from (1547, 511) to (1500, 548);
   the lower-right shoulder is flat at y = 548 from x = 1500 to x = 1405;
   then it steps DOWN along a short diagonal to the lowered middle section: (1386, 568), (1374, 572);
   the lowered bottom edge is flat at y = 570 to 572 from x = 1374 to x = 1042;
   then it steps UP along a short diagonal: (1026, 568), (1004, 547);
   the lower-left shoulder is flat at y = 547 from x = 1004 to x = 820;
   lower-left corner is cut diagonally from (814, 549) to (766, 511).
   So the plate is higher in the middle (between x = 1010 and x = 1400, top at y = 349 and bottom at y = 572) and shorter at both ends (top at y = 379 to 391 and bottom at y = 547 to 548).
3) The 4 screws: one star-head (Torx) screw centered on each red dot, each about 28 px across:
   top-left (1042, 368), top-right (1366, 369), bottom-left (1035, 551), bottom-right (1367, 553).
   In percent of the canvas: 62.3% / 39.1%, 81.7% / 39.2%, 61.9% / 58.6%, 81.8% / 58.8%.
   Your previous screws were 23 px too low on the top row and the bottom row was 8 px off: move them onto the dots.
   Each screw sits just inside the raised part of the plate, about 19 px from the plate's top edge (top row) or 21 px from its bottom edge (bottom row).
   If the outline and the screws cannot both be exact, keep the outline exact and keep the screws as close to the dots as possible.

Before you output, check: (a) the plate edge follows the cyan line, (b) the plate covers the whole gray silhouette and does not stick out of it, (c) each screw is centered on its red dot, (d) everything else is flat magenta.
Do NOT draw the cyan line, the red dots or the gray silhouette in the result. No text, no watermark, no sparkle mark.
```
받으면 8-24의 "받으면 잰다" 네 항목으로 잰다(윤곽 ±4px, 나사 ±5px). 또 어긋나면 나사를 판에서 빼고 따로 받는다(나사는 수리 장면에서 풀리는 물건이라 판과 따로 움직여야 한다).

**8-24 3차 결과(`9J-cover-04`, 11-19): 윤곽 합격, 나사는 코드에서 실제 위치를 쓴다.** 판 가로 770~1552, 세로 356~571, 실루엣과 겹침(IoU) 0.962. 판이 실루엣 밖으로 최대 5px, 덮이지 않은 곳은 4,762px(평균 2px 두께, 모서리 대각선에서 최대 13px). 나사는 빨간 점에서 8~14px 어긋났다: 실제 중심 (1048,376) (1357,377) (1043,545) (1356,545). 어긋난 나사는 판이 칸 구멍을 모두 덮으므로 보이지 않는다 → `SCREWS`를 이 네 점으로 쓴다. 코드에서 할 것: 실루엣 모양의 어두운 받침을 판 아래에 깔아 모서리 틈으로 칸 안쪽이 비치지 않게 하고, 판 바깥 5px는 실루엣으로 자른다.


### 8-25. 덮인 모습과 열린 모습 (2026-11-19)

본인 정리(11-19): **덮개, 덮인 모습, 열린 모습 셋을 모두 LLM 요청으로 받는다.** 덮개는 `9J-cover-04`로 끝(8-24). 세 그림은 같은 캔버스(1672x941)와 같은 위치여야 열고 닫을 때 어긋나지 않으므로 **기준을 모두 빈 팔 `9A-arm-empty-01`로 둔다**(기존 `9A-arm-open-01`은 이 빈 팔과 (5, 35)px 어긋나 있어 열린 모습도 다시 받는다).

**8-25a. 덮인 모습** (크롬 팔 대화, 첨부 `processed/9A-arm-closed-comp-01.png`(빈 팔 + 덮개를 코드로 합친 것)와 `generated/9A-arm-empty-01.png`, 저장 `generated/9A-arm-closed-05.png`). 합성본의 약점은 판 가장자리에 검은 윤곽선이 없는 것과 판 색이 팔보다 밝고 평평한 것이다. 이를 고쳐 하나의 그림으로 마무리하게 한다. 받으면 **판 부분(`cover-guide-02.txt` 다각형 + 5px)만 잘라 빈 팔 위에 얹으므로 판 밖은 어긋나도 된다**(8-23의 실패 원인이 판 밖 장갑이 변하는 것이었다).
```
Do not search the web; generate the image directly. This is a FINISHING EDIT of the attached image (1), not a new drawing.

Attached: (1) a robotic forearm with an armored cover plate already placed on it (a rough composite), (2) the same forearm WITHOUT the plate, for reference only.
Canvas 1672 x 941. Keep the canvas, the arm, its position, size and angle EXACTLY as in (1), pixel for pixel.

Everything outside the cover plate stays exactly as in (1): the hand, the fingers, the wrist, the brass bolts, the other armor pieces, the magenta background. Do not redraw or move any of it.

The cover plate: keep its outline, position and size EXACTLY as in (1) (bounding box x 770 to 1552, y 356 to 571; the raised middle section between x 1010 and x 1400; the four star-head screws where they are in (1), at about (1048, 376), (1357, 377), (1043, 545), (1356, 545)). Keep the bevels, the panel seams and the screws as they are. Fix ONLY these three things:
 1) The plate has no dark outline on its edge. Draw one thin dark outline all around the plate's outer edge, with the same line weight (about 3 px) and the same near-black dark navy color as the outline of the arm's other armor pieces in (1). The outline must follow the plate's edge exactly; do not make the plate bigger.
 2) The plate is lighter, grayer and flatter than the arm. Recolor it to the arm's bluish gunmetal chrome: slightly darker and a little more blue, with the same flat shading style: light from the upper left, a lighter top half, a darker lower half, one hard shadow tone. Keep the bevel highlights.
 3) Add one thin hard shadow tone line just below the plate's lower edge, as the arm's other raised panels have.
The plate is closed and solid: nothing of the inside is visible, no gaps between the plate and the arm, no magenta or pink edge pixels.

Same flat solid magenta #FF00FF background. Same style (one thin consistent dark line, flat colors, one hard shadow tone). No text, no watermark, no sparkle mark.
```

**8-25b. 열린 모습** (크롬 팔 대화, 첨부 `generated/9A-arm-empty-01.png`(기준, 위치를 지킬 그림)와 `generated/9A-arm-open-01.png`(모듈 그림 참고용), 저장 `generated/9A-arm-open-02.png`). 받으면 칸 밖이 빈 팔과 0~1px인지, 모듈이 칸 안에 들어갔는지 잰다(판 밖이 어긋나면 `9A-arm-empty-01`의 칸 안쪽만 잘라 얹는다).
```
Do not search the web; generate the image directly. This is an EDIT of the attached image (1).

Attached: (1) a robotic forearm with an open, empty cavity on the forearm, (2) the same kind of arm with four modules installed in the cavity, for reference of the modules' design only. The arm in (2) is NOT in the same position as (1): use (1) as the base.
Canvas 1672 x 941. Keep the canvas, the arm, its position, size, angle and every line outside the cavity EXACTLY as in (1), pixel for pixel. Do not redraw the hand, fingers, wrist, other armor or the magenta background.

Install the same four modules as in (2), inside the cavity of (1): a cylindrical motor with a small gear (left pocket), two stacked cylindrical pulleys or pistons with cables (center-left), a square circuit board with a microchip (center), a connector block with colored cables (right pocket).
The cavity is between x 766 and x 1549 and between y 349 and y 572 (the empty cavity with the rim and the screw holes in (1)). Fit the modules to the cavity of (1): the motor in the left pocket, the circuit board in the middle between the four rim screw holes, the connector in the right pocket, sitting on the dark floor.
The cavity's rim, its four rim screw holes and the existing red and blue wires of (1) stay where they are; connect the modules to those wires where they meet.
Nothing may stick out of the cavity or cover the rim. Keep the same style as the arm: one thin consistent dark line, flat colors, one hard shadow tone, the same chrome and the same bluish gunmetal. Modules may use teal, brass and green circuit colors as in (2).
Same flat solid magenta #FF00FF background. No text, no watermark, no sparkle mark.
```


**8-25 결과(11-20): 열린 모습은 새로 받지 않고 합성.** 본인: "열린 모습을 기반으로 만들었는데 기존 9A-arm-open-01 이거 쓰면 되잖아", "마젠타 따면 비슷하잖아". 재 보니 `closed-05`는 빈 팔과 0~1px인데 `open-01`과는 부위마다 (−15~12, 23~31)px로 달라 통째로는 못 쓴다. 대신 `open-01`을 (5, 35)px 옮겨 **칸 안쪽(`cover-guide-02.txt` 다각형에서 14px 안)만** 빈 팔에 얹었더니 이음매 없이 맞았다 → `processed/9A-arm-open-comp-01.png`(처리 스크립트가 매번 만듦). 8-25b 요청은 필요 없다. 커밋 "1"의 `generated/마젠타 배경의 사이버네틱 손.png`는 `closed-05`와 같은 자리의 덮인 모습 다른 판(쓰지 않음).


### 8-26. 의안 수리 그림 (2026-11-20)

순서(본인 11-20: "기본 의안부터 만들고 의안 열린 거, 덮개"): **① 기본 의안(덮인 모습) → ② 같은 그림에서 덮개를 연 모습 → ③ 같은 그림에서 모듈을 뺀 빈 칸 → ④ 덮개(①과 ②가 다른 곳을 잘라 씀, 모양이 지저분하면 ③ 위에 본인이 선을 따서 덮개만 요청)**. 겉모양(나중에 커스터마이징할 바깥)이 먼저 정해진다. ②·③은 편집 요청이고 같은 캔버스(1672x941)·같은 위치여야 한다. 어긋나면 의수처럼 칸 안쪽만 합성한다. 새 대화에서 시작하고 스타일 기준으로 `generated/9A-arm-closed-05.png`를 첨부한다. 나사는 십자(의수는 별).

**1차(11-20) 판정:** 길쭉한 캡슐형으로 나와 카메라·손전등처럼 보였다(본인: "눈에 넣기엔 너무 긴 거 아닌가요"). → **구형 의안 + 시계 뒷뚜껑식 둥근 뒷덮개**로 다시 받는다. 앞 반은 흰 실리콘 공막(사람 눈), 뒤 반은 크롬 기계, 홍채는 금속 조리개 날, 렌즈 둘레 꺼진 발광 고리(코드로 켬), 꼰 시신경 케이블.

**① 기본 의안** (같은 대화, 저장 `generated/9M-eye-closed-01.png`)
```
Do not search the web; generate the image directly.
This is a NEW design, not an edit. That eye was too long, like a camera or a flashlight. An eye must be a SPHERE that fits in an eye socket.

Same style as before (one thin consistent dark line, flat colors, one hard shadow tone, no gradients, no glow blur, no gloss),
same canvas 1672 x 941, perfectly flat solid magenta #FF00FF background, the object lying on a workbench seen from above at a slight angle.

Draw ONE cybernetic eyeball, a sphere about 60% of the canvas height in diameter, centered:
- the FRONT half (lower left) looks like a human eye: white silicone sclera with a few fine scratches, a clear glass cornea dome,
  and an iris made of thin overlapping metal aperture blades in steel blue around a dark pupil, with a thin unlit ring around the iris;
- the BACK half (upper right) is a round chrome CASEBACK, like the back of a mechanical watch: a flat round cover with a beveled edge
  and a visible seam where it meets the front half, held by 4 cross-head (Phillips) screws evenly spaced near its rim, a little worn around the screws;
- from the very back, a short neck and a braided optic-nerve cable bundle of thin colored fibers leaves toward the right edge and is cut off there;
- a small blank metal tag on the neck (no text).
The caseback is closed: nothing inside is visible.
No text, letters or numbers. No watermark, no sparkle mark.
```

**② 열린 모습** (같은 대화, 저장 `generated/9M-eye-open-01.png`)
```
Now the SAME picture, pixel for pixel the same eyeball, size, position and angle. Change ONLY the round caseback:
remove the caseback and its 4 screws, leaving 4 empty screw holes on the rim, and show the inside like a watch movement,
with 4 clearly separate modules in a round chamber:
1. in the CENTER, a lens stack: a short metal barrel holding round glass lenses;
2. around it, an iris drive ring: a ring with a small gear and tiny linkage arms to the aperture blades;
3. on one side, a small focus motor with fine teeth;
4. on the side toward the cable, a signal connector block with a row of small brass pins, wired to the optic-nerve cable.
Everything outside the caseback area stays exactly the same. Same magenta background. No text, no watermark, no sparkle mark.
```

**③ 빈 칸** (같은 대화, 저장 `generated/9M-eye-empty-01.png`)
```
Now the SAME picture as the open eye, pixel for pixel, with all 4 modules removed:
the round chamber is empty, showing its dark metal floor, mounting holes, small bolt points and cut wire ends where each module sat.
Everything else stays exactly the same. Same magenta background. No text, no watermark, no sparkle mark.
```

**받으면 잰다:** ① 캔버스·마젠타·구형인지·뒷덮개와 십자 나사 4개·꼬리표 ② ①과 덮개 밖 0~1px, 모듈이 칸마다 하나씩 떨어져 있는지 ③ ②와 칸 밖이 맞는지.

**8-26 진행(11-20):** 처음 길쭉한 캡슐(`9M-eye-closed-01`)은 카메라 같아 버림 → 받침 컵에 엎어 놓고 위에서 본 뒷면 `9M-eye-closed-02`, 구형으로 보이게 다듬은 `9M-eye-closed-03`(확정). 앞면 `9M-eye-front-01`(컵 겹침 0.998, 홍채·각막 정면 원), 조리개 오므린 `9M-eye-front-iris-01`(공막 실핏줄이 다시 그려져 홍채 원 안쪽만 잘라 얹는다). 열린 뒷면 `9M-eye-open-01`은 안쪽 무브먼트는 좋았지만 목·꼬리표가 사라지고 방이 작아져, 방 안쪽(반지름 276)만 닫힌 뒷면에 합성(`processed/9M-eye-open-comp-01`). 그런데 가운데에 유리 렌즈가 보여 앞면을 연 것처럼 읽혀(본인 지적) 가운데를 "렌즈 통 뒤 끝 + 이미지 센서 기판"으로 고쳐 다시 받는다(`9M-eye-open-02`).

**8-26 정리(11-20 밤, 다른 컴퓨터에서 이어서):**
- 받은 것: 뒷면 닫힘 `9M-eye-closed-03`(확정), 앞면 `9M-eye-front-01`(합격, 컵 겹침 0.998), 조리개 오므린 앞면 `9M-eye-front-iris-01`(홍채 원 안쪽만 잘라 얹기), 빈 칸 `9M-eye-empty-01`(합격, 나사 구멍 0~3px), 열린 모습 `9M-eye-open-01`(안쪽 무브먼트는 좋았음, 방 안쪽만 닫힌 뒷면에 합성 → `processed/9M-eye-open-comp-01.png`, 다만 가운데에 유리 렌즈가 보여 **앞면을 연 것처럼 읽혀 불합격**). 재요청 `9M-eye-open-02`도 가운데 렌즈가 그대로 남아 불합격(나사 구멍도 7~25px 어긋남).
- **방향 전환:** 열린 모습을 통째로 다시 받지 않고, **빈 칸(`9M-eye-empty-01`)을 바탕으로 두고 모듈 낱개 그림을 칸에 얹는다**(의수의 교체 부품 9B와 같은 방식). 모듈 시트 `9N-eye-parts-01`(렌즈·센서 뒷모습 / 조리개 구동부 / 초점 모터 / 신호 단자)를 요청해 받음.
- **9N 판정:** 마젠타 깨끗(흔들림 1 이하), 부품 4개가 따로 떨어져 있고 화풍이 맞다. 렌즈·센서는 뒤에서 본 모습(유리 없음, 센서 칩과 녹색 기판, 십자 나사 4개, 띠 케이블)이라 요청대로다. **다만 크기 점검이 필요**하다: 렌즈 뭉치 314x361(원형), 조리개 377x253, 모터 398x166, 단자 138x326. 빈 칸의 모듈 자리(대략 가운데 260x260, 위 270x130, 아래 300x110, 오른쪽 100x170)에 맞춰 코드가 **줄여서** 얹는다. 비율이 칸과 크게 다르면(모터·단자) 칸 안에서 회전·축소로 맞추고, 안 맞으면 재요청.
- **다음 순서(이어서):** (1) 9N 부품을 빈 칸 칸 자리마다 얹어 열린 모습 합성 시험, 가운데 칸에서 유리가 안 보이는지 확인 (2) 덮개 = 닫힌 뒷면 `9M-eye-closed-03`에서 둥근 덮개 원(중심 약 (836,459), 반지름 약 288)과 나사 4개(12·3·6·9시)를 잘라 씀. 덮개는 원이라 의수처럼 선을 따지 않아도 됨 (3) `tools/build_repair_v3.py`에 의안 입력(앞면, 오므린 앞면, 빈 칸, 모듈 4개, 덮개, 나사) 추가, 의안 부품 수치(렌즈·센서=선명, 조리개=밝기, 초점 모터=초점, 신호 단자=신호)와 교체 부품 두 번째 모델 (4) `prototype/repair-v3.html`을 의안도 받도록 일반화(의수 고정 좌표·부품 그림을 데이터로), **뒤집기**와 **빛 시험**(링 조명 → 조리개 오므림, 앞면 그림 두 장 교대) 추가 (5) 의안 증상·대사를 `prototype/v3/jobs.js`에 추가(렌즈 흐림, 렌즈 금, 조리개 걸림, 초점 느림, 신호 끊김).

**8-26 열린 모습 합성(11-20, 9N → 빈 칸):** `art/tools/build_eye_open.py`가 `9N-eye-parts-01`에서 모듈 4개를 마젠타 기준으로 잘라(314x361, 377x253, 398x166, 138x326, 기록과 일치) 빈 칸 `9M-eye-empty-01` 위에 얹어 `processed/9M-eye-open-comp-02.png`로 저장한다. 배치(캔버스 1672x941, 중심 / 배율): 렌즈·센서 (836,462) 0.72 → 227x261, 조리개 구동부 (836,300) 0.40 → 151x102(센서의 띠 케이블 끝이 구동부 아래 단자에 닿음), 초점 모터 (836,613) 0.45 → 180x75, 신호 단자 (1003,462) 0.40 → 56x131(빈 칸의 전선 끝을 물게 약간 왼쪽). 모듈마다 어두운 남색 50% 단단한 그림자를 (4,5)px 옮겨 깔았다. 확인: 가운데에 유리 렌즈 없음(기판 + 센서 칩 + 십자 나사 4개), 모터와 센서 원판 겹침 거의 없음. 빈 칸 왼쪽 홈(파란·회색 전선 끝)은 모듈이 없어 비어 있다. 모듈 낱개(크기·회전 적용, 투명)와 위치는 `processed/9N-eye-parts/`(`placement.json`)에 있어 게임에서 모듈을 따로 빼고 끼울 때 쓴다.

**8-26 열린 모습 정정(11-20):** 위 comp-02(9N 모듈 4개를 빈 칸에 얹음)는 의수와 나란히 보니 단순하고 모듈이 오려 붙인 느낌이라(본인 지적) **접었다**. 모듈 시트는 따로 뽑아 의수 그림과 비교하지 않은 채 "화풍이 맞다"고 판정한 것이 잘못이었다. 본인이 `9M-eye-open-comp-01`은 잘 나왔다고 해서, 그 그림(안쪽 무브먼트 밀도가 의수와 같음)을 바탕으로 **가운데 렌즈만** 9N 센서 기판(0.68배, 중심 (838,452), 기판은 의수 회로판처럼 어둡게)으로 덮은 **`processed/9M-eye-open-comp-03.png`**를 만들었다(`tools/build_eye_open.py --on-open01`). 렌즈 유리 중심은 (838, 464), 푸른 영역 반지름 약 48이다.

**8-26 덮개 자르기(11-20):** `tools/build_eye_cover.py`가 닫힌 뒷면 `9M-eye-closed-03`(폭 1671 → 1672로 늘림)에서 덮개 가장자리의 어두운 윤곽선을 방향별로 찾아 원을 맞췄다(오른쪽 목 부분 ±40° 제외, 잔차 0.5px): **중심 (835.69, 456.20), 반지름 288.69**. 빈 칸 `empty-01`의 방 바깥 고리는 중심 (837.6, 455.6), 반지름 259.2라 덮개가 2px 안쪽으로 맞고 방 전체를 덮는다. 나사 머리 4개는 가운데에서 232.7~236.9px 거리에 있다. 덮개는 윤곽선 바깥까지(반지름 290.59) 1px 부드럽게 잘랐고, 나사 머리는 지우고 둘레 판 색으로 메운 뒤 구멍(반지름 11)만 남겼다. 나사 머리는 반지름 27+2로 낱개 저장. 결과 `processed/9M-eye-cover/`.

### 8-27. 의안 교체 부품 두 번째 모델 (2026-11-20, 요청 전)

`build_repair_v3.py`의 의안 데이터에 부품 모델이 슬롯마다 둘(1번=9N, 2번=더 좋은 모델)이 필요하다. 2번 모델 그림(`eye-part2-lens·iris·focus·signal`)은 아직 없어 `ready:false`이다(없는 부품을 코드로 만들지 않고 요청문으로 받는다는 본인 원칙). **9N과 의수 그림을 나란히 보니 9N은 의수보다 단순하다(본인 지적, 11-20)** 그래서 이번 요청에서는 9N을 구도 기준으로만 첨부하고, **그림체는 의수(밀도, 윤곽선, 닳음)에 맞추게 한다.** 2번 모델이 잘 나오면 1번(9N)도 같은 방식으로 다시 받을지 본인이 정한다.

요청문(크롬 팔 대화, 첨부 `generated/9N-eye-parts-01.png`(구도·종류 기준)와 `processed/9A-arm-open-comp-01.png`(그림체 기준), 저장 `generated/9O-eye-parts2-01.png`):
```
Do not search the web; generate the image directly.
Attached: (1) a sheet of four cybernetic-eye modules in a row: a lens-and-sensor module seen from behind, an iris drive, a focus motor, a signal connector block;
(2) the open forearm of a cybernetic arm with its inner modules, for STYLE reference only (line weight, level of detail, wear).

Draw a SECOND sheet: the same four kinds of modules in the same order from left to right, but a higher-grade, different MODEL of each.
Canvas 1672 x 941, perfectly flat solid magenta #FF00FF background, the four modules in one row, each fully separate with a wide magenta gap, nothing touching or overlapping, each module roughly the same size and the same viewing angle as in (1).

The style must match the arm in (2), not the plainer sheet (1):
- thick, dark navy outline (about 3 px) on every shape, like the arm's armor plates and modules;
- bluish gunmetal chrome with the arm's flat shading and a little surface texture, hard shadow tone, small scratches, worn edges, a little aged brass;
- circuit boards are NEAR-BLACK with gold edging and tiny gold pads and many small parts, like the arm's circuit board; no bright green;
- lots of small mechanical detail: screws, rivets, cable clips, panel seams. Cross-head (Phillips) screws only.

1) Lens-and-sensor module, back view: a round metal housing, a dark circuit board with a larger image-sensor chip, a copper heat spreader, six cross-head screws, a thin ribbon cable with a connector tab at the top.
2) Iris drive: a ring-shaped geared drive with two brass gears and a steel linkage arm with small pivots, compact and heavier than the first model.
3) Focus motor: a longer, slimmer cylinder in dark blue-gray metal with a brass gear at one end, mounting brackets with holes, a small encoder disc.
4) Signal connector: a wider block with ten gold pins in two rows and a locking latch, two mounting ears with holes.

No text, no letters, no numbers. No watermark, no sparkle mark.
```
**결과(11-21, `generated/9O-eye-parts2-01.png`, 1672x941): 채택.** 마젠타 깨끗, 모듈 4개 따로, 초록 기판 없음(초록 픽셀 65개), 윤곽선 굵고 건메탈·황동·검은 기판으로 9N보다 의수에 가깝다. 크기는 9N 대비 렌즈 +8/+5%, 조리개 +7/+11%, 초점 모터 +9/+13%, 신호 단자 +22/+7%(폭이 넓은 블록을 요청해서). 요청과 다른 점: 렌즈 모듈에 구리 방열판과 나사 6개가 없고(나사 4개), 표면이 의수보다 얼룩덜룩함. 붙임: `build_repair_v3.py`가 2번 모델을 `eye-part2-*`로 만들고 모델마다 끼운 크기(w, h)를 첫째 모델과 같은 배율로 정함. 이하는 요청 때의 확인 목록: ① 마젠타 깨끗함, 모듈 4개가 따로 떨어져 있음 ② 의수 그림과 나란히 놓고 윤곽선 굵기, 밀도, 기판 색(초록이 아닌지) ③ 크기가 9N과 ±10%. 맞으면 `tools/build_repair_v3.py`의 `SHEETS`에 `9O-eye-parts2-01.png`를 `eye-part2-lens·iris·focus·signal`로 추가하고 `EYE_DATA`의 `ready`를 `True`로 바꾼다(크기가 달라지면 `EYE_INSTALL`의 `w`·`h`도 다시 정한다).

**8-26 의안 입력 추가(11-20, 3번):** `tools/build_repair_v3.py`에 의안을 추가했다(`--eye-only`는 의안만 다시 만들고 `data.js`의 `eye`만 바꾼다). 처음에는 comp-03(센서를 구워 넣은 것)을 열린 바탕으로 썼더니 렌즈만 빼면 빈 칸 조각이 조리개 구동부 아래를 잘라 먹었다 → **comp-01의 가운데 렌즈 통을 빈 칸 바닥으로 갈아 낸 것을 바탕으로 두고, 센서는 부품 그림으로 겹쳐 얹는 방식**으로 바꿨다. 빈 칸 조각의 사각 이음매는 가장자리 6px 부드럽게 + 주변 바닥 픽셀에서 맞춘 2차 곡면 색 보정으로 줄였다(렌즈 자리의 둥근 바닥은 희미하게 남음). 검증: `data.js`의 팔 데이터는 그대로, 닫은 모습(덮개+나사)과 `eye-closed.png` 평균 차이 0.258, 모듈을 빼고 새 부품을 끼운 그림과 홍채 오므림 조립을 눈으로 확인.

### 8-28. 의안 교체 부품 첫째 모델을 9O 그림체로 다시 (2026-11-21, 요청 전)

9N(첫째 모델)이 의수보다 밋밋하고 9O(둘째 모델)만 의수 그림체라 한 칸에 두 모델의 그림체가 섞인다(본인 지적 11-21: "9n은 필요없는게 아닌가요?"). 9O와 같은 그림체로 **한 단계 낮은 등급**의 같은 네 종류를 한 장 더 받아(9P) 9N을 대신한다. 9O 한 장을 두 모델에 같이 쓰면 그림이 같아 부품 고르는 선택이 안 된다. **의수 그림이 구도가 아니라 그림체 기준임을 분명히 적는다(팔을 그리지 않게).**

요청문(크롬 팔 대화, 첨부 `generated/9O-eye-parts2-01.png`(구도·그림체 기준)와 `processed/9A-arm-open-comp-01.png`(그림체 기준만), 저장 `generated/9P-eye-parts1-01.png`):
```
Do not search the web; generate the image directly.
Attached: (1) a sheet of four cybernetic-eye modules in a row (a lens-and-sensor module seen from behind, an iris drive, a focus motor, a signal connector block): use it as the reference for LAYOUT and for ART STYLE;
(2) the open forearm of a cybernetic arm, for STYLE reference only (line weight, level of detail, wear). Do NOT draw an arm or any part of one.

Draw a NEW sheet with the same four kinds of modules in the same order from left to right, but a STANDARD-grade, plainer and cheaper MODEL of each. They must look clearly different from the modules in (1): different shapes and fewer parts, but exactly the same art style as (1).
Canvas 1672 x 941, perfectly flat solid magenta #FF00FF background, the four modules in one row, each fully separate with a wide magenta gap, nothing touching or overlapping, each module roughly the same size and the same viewing angle as in (1).

Style (same as (1) and (2)):
- thick, dark navy outline (about 3 px) on every shape;
- bluish gunmetal chrome with flat shading and a little surface texture, hard shadow tone, small scratches, worn edges, a little aged brass;
- circuit boards are NEAR-BLACK with gold edging and tiny gold pads; no bright green;
- screws, rivets and panel seams, cross-head (Phillips) screws only.

1) Lens-and-sensor module, back view: a slightly smaller round metal housing with a thick plain rim and four cross-head screws, a flat near-black circuit board with a smaller sensor chip, NO copper heat spreader, a short flat ribbon cable with a small connector tab at the top.
2) Iris drive: an arc-shaped drive with ONE brass gear and ONE straight steel lever with a single pivot, light and simple, no triangular linkage.
3) Focus motor: a shorter, thicker cylinder in silver-gray steel with a brass gear at one end and ONE mounting bracket with a hole, no encoder disc.
4) Signal connector: a narrower block with six gold pins in one row, a simple flip latch and one mounting ear with a hole.

No text, no letters, no numbers. No watermark, no sparkle mark.
```
**결과(11-21, `generated/9P-eye-parts1-01.png`): 채택.** 마젠타 깨끗, 모듈 4개 따로, 팔 없음, 초록 기판 없음(초록 픽셀 102개), 9O와 같은 그림체에 모양은 확실히 다름. 크기는 9O 대비 렌즈 0.81/0.84, 조리개 0.90/0.87, 초점 모터 0.94/0.96, 신호 단자 0.94/0.91. 요청과 다른 점: 신호 단자 핀 6개가 아니라 4개, 장착 귀가 두 개, 조리개 기부가 호 모양이 아니라 물방울 모양(쓰는 데 지장 없음). 적용: `EYE_PARTS_SHEET`를 9P로 바꿔 `eye-part-*`를 새로 만듦(9N은 첫째 모델에서 뺌, 렌즈 기판을 어둡게 하던 처리도 뺌). 둘째 모델 크기는 같은 배율에 칸보다 10% 넘게 커지지 않게 제한. 이하는 요청 때의 확인 목록: ① 마젠타 깨끗함, 모듈 4개가 따로 떨어져 있음, 팔이 없음 ② 9O와 나란히 놓고 그림체가 같은지(윤곽선, 기판 색)와 모양이 확실히 다른지 ③ 크기가 9O와 ±15%. 맞으면 `build_repair_v3.py`의 `EYE_PARTS_SHEET`를 9P로 바꾸고 `eye-part-*`를 새 그림으로 만든다(9N은 첫째 모델에서 뺀다). 시작할 때 끼워져 있는 렌즈 부품도 같이 바뀐다.

### 8-29. 패킷 분석 화면의 장비 틀 (2026-11-23, 요청 전)

패킷 분석 화면(`prototype/packet-lab.html`)이 수리 화면과 이질적이라는 본인 지적("너가 만들지 말고 요청문을 줄래?")으로, 코드로 만든 둥근 패널 대신 **그림으로 된 분석기 본체 틀**을 받는다. 수리 화면의 측정기(9D)와 쟁반(9I)이 장비 그림 안에 정보를 넣는 방식과 같다.

**쓰는 법(코드):** 그림의 마젠타를 투명으로 바꾸고, 틀 **바깥** 마젠타와 화면 **구멍**(바깥과 이어지지 않은 마젠타 덩어리)을 따로 구분해 구멍 사각형을 잰다. 분석 화면 패널은 틀 밑에 깔고 구멍 크기에 맞춘다(틀이 패널 모서리를 덮는다). 구멍 크기가 요청과 조금 달라도 코드가 맞춘다.
**화면 줄 수 영향:** 구멍이 1296x787 안팎이면 패킷 목록이 9줄쯤 보인다. 구멍이 이보다 작으면 목록이 줄어서, 비율만 확인한다.

요청문(크롬 팔 대화가 아니라 새 대화 권장, 첨부 `generated/9D-meter-01.png`(그림체·재질 기준)와 `generated/9I-tray-tags-01.png`(그림체·재질 기준), 저장 `generated/9Q-analyzer-frame-01.png`):
```
Do not search the web; generate the image directly.
Attached: (1) a handheld measuring device and (2) a steel parts tray from the same game. Use them ONLY as the reference for ART STYLE, materials, colors and level of detail. Do not copy their shapes.

Draw ONE rugged equipment housing: the heavy front bezel of a wall-mounted line-analyzer monitor from a cyberpunk electronics repair shop. View it perfectly straight from the front (flat, no perspective, no tilt, no 3D angle).

Canvas 1672 x 941, perfectly flat solid magenta #FF00FF background. The housing is one rounded-rectangle block centered in the canvas, about 1392 px wide and 920 px tall, with at least 10 px of magenta all around it. Nothing else in the picture. No shadow cast on the background.

The housing has a large rectangular SCREEN OPENING, about 1296 x 787 px, with slightly rounded corners (radius about 14 px) and a crisp clean edge. The opening is filled with perfectly flat solid magenta #FF00FF (no glass, no reflection, no screen content, no gradient), so that it can be cut out later. The magenta of the opening must NOT touch the magenta outside the housing: the bezel is closed all the way around it.
Bezel widths: left and right about 48 px, top about 44 px, bottom about 110 px. Around the opening, a thin flat dark-navy inner lip, about 6 px.

Details on the bezel (all purely decorative):
- Bottom strip (110 px): three chunky rotary knobs with ribbed edges, a row of four small toggle switches, two round indicator lamps (one amber, one dim teal), a small rectangular vent grille, and at the right end a round socket with a rubber boot (no cable, no wire).
- Top bezel: a row of five tiny status lamps (flat colors: amber, teal, dim gray) and a small blank brass plate at the left (no text on it).
- Left and right bezel edges: a few vertical vent slits.
- Four chunky corner guards with cross-head (Phillips) screws, a few more rivets and panel seams along the edges.

Materials and style (same as the attached pictures):
- thick, dark navy outline (about 3 px, the same weight everywhere) on every shape;
- bluish gunmetal steel with beige-gray rubber parts and a little aged brass;
- FLAT color per surface with exactly ONE hard-edged shadow tone, light from the upper left;
- worn paint at the edges and a few small scratches;
- NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows.

No text, no letters, no numbers, no logos. No watermark, no sparkle mark.
```
확인할 것(받은 뒤): ① 바깥과 구멍이 모두 마젠타이고 서로 이어지지 않음(틀이 구멍을 완전히 둘러쌈) ② 구멍 크기 비율이 1.6~1.7 안팎, 폭 1200 이상 ③ 선 굵기와 색이 9D·9I와 같은 그림체 ④ 글자·로고 없음 ⑤ 하단 조작부가 구멍을 가리지 않음 ⑥ 구멍 모서리가 뭉개지지 않고 깨끗함. 맞으면 `art/tools`에 가공 스크립트(마젠타 투명, 구멍 사각형 측정)를 만들고 `packet-lab.html`에 얹는다.

### 8-30. 진단서 서식 (선택, 2026-11-23, 요청 전)

지금 진단서는 크림색 종이를 CSS로 흉내 낸 것이다. 수리 화면의 정비 지침서(9E)처럼 그림으로 받으면 더 어울린다. **8-29의 틀을 먼저 보고, 필요할 때만 요청한다.** 항목 위치는 받은 그림에서 재서 코드가 글자 칸을 맞춘다.

요청문(저장 `generated/9R-report-form-01.png`, 첨부 `generated/9E-manual-01.png`(그림체 기준만)):
```
Do not search the web; generate the image directly.
Attached: a service manual (binder with lined cream paper). Use it ONLY as the reference for ART STYLE, paper color and line weight. Do not draw a binder.

Draw ONE blank diagnostic report form on a worn steel clipboard, seen perfectly straight from the front (flat, portrait). Canvas 1672 x 941, perfectly flat solid magenta #FF00FF background. The clipboard is centered, about 560 px wide and 900 px tall, nothing else in the picture.

The form (cream paper, slightly curled lower corner) has, from top to bottom, with NO text anywhere:
- a header band with one thick rule and a small empty rectangular box at its right end (for a stamp);
- four fields, each made of a short empty label slot above and a long ruled writing line below; the second field has a small empty button-like box at its right end, the third field also;
- a wide empty rectangular box with rounded corners at the bottom for a signature stamp;
- a few faint horizontal guide lines on the paper.
The steel clip at the top is chunky, with two rivets. Faint coffee ring stain and slight wear on the paper.

Style: thick dark navy outline (about 3 px, same weight everywhere), flat color per surface with ONE hard-edged shadow tone, light from the upper left, no gradients, no glow, no airbrush, no soft shadows.
No text, no letters, no numbers, no logos. No watermark, no sparkle mark.
```
확인할 것: 마젠타 깨끗, 글자 없음, 칸이 비어 있음, 종이 색이 9E 지침서와 같은 크림.

**8-29 1차 결과(11-24, 본인이 붙여 준 이미지 1491x1055, 원본 파일은 아직 없음):** 그림체·구성은 합격(윤곽선, 건메탈, 황동 번호판, 손잡이·토글·램프·환기구·소켓, 마젠타 두 덩어리로 정확히 분리). 그러나 **테두리가 요청의 두 배**(좌우 110, 위 117, 아래 185, 요청 48/44/110)라 구멍이 **1172x601(비율 1.95)** 로 납작함(요청 1296x787). 그대로 쓰면 패킷 목록이 4줄뿐. 오른쪽 아래 소켓 레버가 코너 보호대와 겹침. → **치수를 못 박는 안내 그림**(`layouts/analyzer-frame-guide-01.png`: 빨간 선 = 틀 바깥 1392x900, 청록 선 = 구멍 1296x740, 좌우 48·위 44·아래 116)을 붙여 1차 결과를 그림체 기준으로 다시 요청한다(저장 `generated/9Q-analyzer-frame-02.png`). 지난번 덮개 재요청(8-23)에서 안내 선을 붙이니 맞았던 방식이다.

요청문(1차 결과를 뽑은 같은 대화에서 이어서, 첨부 (1) `9Q-analyzer-frame-01` 또는 붙여 준 1차 결과, (2) `layouts/analyzer-frame-guide-01.png`):
```
Do not search the web; generate the image directly.
Attached: (1) the equipment housing you just drew, and (2) a LAYOUT GUIDE with exact proportions. In the guide, the RED outline is the outer edge of the housing, the CYAN outline is the screen opening, the yellow outline marks the bottom control strip. The guide's gray fill and all guide lines are for measuring only.

Redraw picture (1) with EXACTLY the proportions of the guide (2), same canvas size 1672 x 941:
- the outer edge of the housing = the red outline (1392 x 900 px, rounded corners about 34 px);
- the screen opening = the cyan rectangle (1296 x 740 px, corner radius about 14 px), filled with perfectly flat solid magenta #FF00FF;
- the bezel is therefore THIN: left and right 48 px, top 44 px, bottom 116 px. It must NOT be thicker than the guide; the opening must be wide and tall as in the guide (width : height = 1.75 : 1).
Keep everything outside the housing perfectly flat solid magenta #FF00FF. The magenta of the opening must NOT touch the magenta outside: the bezel is closed all the way around it. Do NOT draw the guide lines, the gray fill or any text.

Keep the same art style and the same kinds of parts as in picture (1), scaled down to fit the thin bezel:
- bottom strip (116 px, the yellow outline): three smaller ribbed rotary knobs (about 70 px across), four small toggle switches, two round indicator lamps (amber and dim teal), a small vent grille, and at the right end a small round flat socket plate (no lever, no cable, nothing sticking out, it must stay inside the strip and must not overlap the corner guard);
- top bezel: five tiny status lamps in a row and a small blank brass plate at the left;
- left and right bezel: a short pair of vertical vent slits on each side;
- four SMALL corner guards (about 70 px) with one cross-head (Phillips) screw each, and a few rivets along the edges.
Same materials as in (1): bluish gunmetal steel with worn paint, aged brass, thick dark navy outline (about 3 px, same weight everywhere), flat color per surface with ONE hard-edged shadow tone, light from the upper left. NO gradients, NO glow, NO airbrush, NO soft shadows, NO blotchy camouflage pattern (keep the wear to a few edge scratches and chips).
No text, no letters, no numbers, no logos. No watermark, no sparkle mark.
```
확인할 것(받은 뒤): 구멍이 1296x740 안팎(비율 1.7~1.8), 테두리 두께가 안내와 비슷(좌우 ≤60, 위 ≤55, 아래 ≤130), 마젠타 두 덩어리가 이어지지 않음, 안내 선·회색 칠·글자가 그림에 남지 않음, 소켓이 코너와 겹치지 않음, 그림체가 1차 결과와 같음.

**8-29 2차 결과(11-24, 붙여 준 이미지 1602x981):** 1차보다 나아짐(좌우 테두리 110→73, 레버·겹침 없음, 얼룩 무늬 감소, 글자 없음, 마젠타 두 덩어리 정확히 분리). 그러나 **구멍 1294x632(비율 2.05)로 여전히 납작**(목표 1296x740, 1.75). 틀 바깥이 1441x839로 가로로 길게 나옴(안내 그림의 1392x900을 따르지 않음). 테두리 73/68/139(목표 48/44/116). **안내 그림의 청록 선이 구멍 가장자리 안쪽 테두리로 그려져 남음**(안내선 금지를 적었지만 그림에 들어옴). → 선 안내가 아니라 **칠한 설계 그림**(`layouts/analyzer-frame-guide-02.png`, 좌표 `layouts/analyzer-frame-guide-02.txt`)을 붙여 "이 그림의 모양 그대로 칠해 완성하라"고 요청한다(안내선 없이 도형 위치만, 청록·빨강 선 없음). 지난번 덮개처럼 외곽을 그대로 둔 채 안쪽만 그리는 방식이다.

3차 요청문(2차 결과를 뽑은 같은 대화에서 이어서, 첨부 (1) 2차 결과(그림체 기준), (2) `layouts/analyzer-frame-guide-02.png`(모양·위치 기준), 저장 `generated/9Q-analyzer-frame-03.png`):
```
Do not search the web; generate the image directly.
Attached: (1) the equipment housing you drew before (reference for ART STYLE and kinds of parts only), and (2) a BLOCK-OUT TEMPLATE: a flat picture of the exact shape and layout I want, in plain gray shapes on magenta.

TASK: finish the template (2) as final artwork. Keep the SILHOUETTE and the LAYOUT of (2) exactly:
- same canvas size, 1672 x 941 (same aspect ratio 16:9);
- the housing's outer outline = the outer edge of the big gray shape (it is 1392 x 900 px, centered, rounded corners about 34 px);
- the screen opening = the magenta rectangle inside the housing (1296 x 740 px, corner radius about 14 px). Keep it perfectly flat solid magenta #FF00FF and keep its position and size exactly; it must not shrink;
- everything outside the housing stays perfectly flat solid magenta #FF00FF;
- the bezel is THIN, exactly as in (2): 48 px at left and right, 44 px at top, 116 px at the bottom. Do NOT add thickness anywhere. The opening must stay wider than 1.7 times its height.

Turn each gray shape of the template into the real part at the SAME place and SAME size (all measurements in px on the 1672 x 941 canvas):
1. Four corner guards, 70 x 70 each, one at each corner of the housing: chunky bevelled steel plates, each with ONE cross-head (Phillips) screw.
2. Top strip (y 20 to 64): a blank brass plate at x 260 to 440 (no text on it) and five small round status lamps, 22 px across, centered at x = 700, 760, 820, 880, 940 (amber, teal, dim gray, amber, teal).
3. Bottom strip (y 804 to 920), left to right: three ribbed rotary knobs, 72 px across, centered at x = 300, 430, 560; four small toggle switches with brass nuts centered at x = 700, 760, 820, 880 (mounted on one small riveted plate); two round indicator lamps, 30 px across, at x = 960 (amber) and x = 1010 (dim teal); a small vent grille with four slits at x 1090 to 1250; a round flat socket plate with a brass ring, 70 px across, centered at x = 1400 (NOTHING sticks out of it: no lever, no cable, no wire).
4. Left and right bezel: two short vertical vent slits on each side, at x = 164 (left) and x = 1508 (right), at y 380 to 440 and y 460 to 520.
5. Between the parts: a few small rivets and panel seams only.

Style (same as picture (1)): bluish gunmetal steel with a little worn paint at the edges, aged brass; a thick dark navy outline (about 3 px, the same weight on every shape); flat color per surface with exactly ONE hard-edged shadow tone, light from the upper left. NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows, NO blotchy camouflage pattern (wear = a few edge chips and scratches only).

IMPORTANT, do not do these:
- Do NOT leave any flat gray template shape in the picture: every gray shape of (2) must become finished metal and parts.
- Do NOT draw any cyan, turquoise or red guide line anywhere, in particular NOT around the screen opening. The thin inner lip around the opening is DARK NAVY only (#1B2A41), about 6 px. The only turquoise allowed is on the two small teal lamps.
- The magenta of the opening must NOT touch the magenta outside: the bezel is closed all the way around.
- No text, no letters, no numbers, no logos. No watermark, no sparkle mark.
```
확인할 것(받은 뒤): ① 캔버스 1672x941(또는 같은 비율) ② 구멍 1296x740 안팎(가로세로 비율 1.7~1.8) ③ 테두리 두께 좌우 ≤60, 위 ≤55, 아래 ≤130 ④ 회색 안내 도형이 남지 않음 ⑤ 청록 테두리가 없음(구멍 가장자리가 짙은 남색) ⑥ 소켓에서 튀어나온 것 없음 ⑦ 바깥·구멍 마젠타가 이어지지 않음 ⑧ 그림체가 2차와 같고 얼룩 무늬가 없음.

**8-29 3차 결과(11-24, `generated/9Q-analyzer-frame-03.png`, 채팅 첨부본을 복사해 둠. 원본이면 덮어써도 됨): 채택(가공 보정).** 캔버스 1672x941로 요청대로, 청록 안내선 사라짐, 소켓 레버 없음, 코너와 겹침 없음, 얼룩 무늬 거의 없음, 마젠타 두 덩어리 분리, 글자 없음. 그러나 틀 바깥 1521x838(목표 1392x900), **구멍 1355x604(비율 2.24, 목표 1.75)**, 테두리 83/81/153(목표 48/44/116)로 ChatGPT가 틀 비율을 설계도대로 따르지 않았다(세 번 다 납작). 설계도를 칠한 그림으로 붙여도 마찬가지라 **더 요청하지 않고 가공으로 보정**했다: `art/tools/build_analyzer_frame.py`가 ① 좌우 테두리의 무늬 없는 철판 구간(리벳과 환기 판 사이, y 178~196·222~266·602~660)만 세로로 늘려 구멍을 604→704로 키움(새 그림이 아니라 같은 그림을 늘림, 눈으로 확인해 티가 안 남) ② 마젠타(바깥·구멍)를 투명으로(가장자리 2px는 마젠타 섞인 정도를 추정해 반투명, 마젠타 기운 제거) ③ 0.92배로 줄이고 구멍 사각형을 측정해 `prototype/v3/analyzer-frame.png`(1399x863)와 `analyzer-frame.js`(구멍 [76,75,1247,648])로 저장. `packet-lab.html`은 이 구멍 위치에 분석 패널을 깔고 틀을 그 위에 얹는다(패킷 목록이 7줄 보임).

**8-29 3차 이후 방침(11-24, 본인: "확실한 이미지로 시작하고 싶으니까 계속해서 요청문을 줘. 해결되면 넘어가는 걸로"):** 구멍이 세 번 다 납작했던 원인을 재 보니, 틀이 **16:9 캔버스 안에 여백을 두고** 그려져서 틀 자체가 가로로 길어지고(1521x838) ChatGPT가 만드는 테두리 두께(좌우 약 80, 위 약 80, 아래 약 150)가 그대로 나와 구멍이 납작해졌다. 안내 그림의 얇은 테두리(48/44/116)는 따르지 않았다. → **캔버스 비율을 틀 비율로 바꾸고(3:2, 1536x1024) 틀이 캔버스를 가득 채우게** 하며, ChatGPT가 원래 그리는 두께(80/72/140)에 맞춘 새 설계도(`layouts/analyzer-frame-guide-03.png`, 좌표 `.txt`)를 붙인다. 이 두께면 구멍은 1376x812(1.69)가 되어 목표 1.75에 가깝다. 그래도 안 되면 **조각 조립 방식**(모서리·위 띠·아래 띠·옆 띠를 따로 받아 코드로 원하는 크기로 조립)으로 바꾼다.

4차 요청문(3차를 뽑은 같은 대화에서 이어서, 첨부 (1) 3차 결과(그림체 기준), (2) `layouts/analyzer-frame-guide-03.png`, 저장 `generated/9Q-analyzer-frame-04.png`):
```
Do not search the web; generate the image directly.
Attached: (1) the equipment housing you drew before (reference for ART STYLE and kinds of parts only), and (2) a BLOCK-OUT TEMPLATE with the exact shape and layout I want, in plain gray shapes on magenta.

IMPORTANT FORMAT CHANGE: the canvas is now 3:2 landscape, exactly 1536 x 1024 px (NOT 16:9). The housing FILLS THE WHOLE CANVAS: its outer edges touch all four edges of the canvas. There is no margin around it. Only the four rounded corners (radius about 30 px) show a little magenta.

TASK: finish the template (2) as final artwork. Keep its SILHOUETTE and LAYOUT exactly:
- the screen opening is the magenta rectangle inside the housing: x 80 to 1456, y 72 to 884 (1376 x 812 px, corner radius about 16 px). Keep it perfectly flat solid magenta #FF00FF with exactly this position and size;
- the bezel widths are exactly: 80 px at left and right, 72 px at the top, 140 px at the bottom. Do not make the bezel any thicker or thinner;
- the housing is closed all the way around the opening: the magenta of the opening must NOT touch the magenta of the corners.

Turn each gray shape of the template into the real part at the SAME place and SAME size (px on the 1536 x 1024 canvas):
1. Four corner guards, 100 x 100 each, at the four corners: chunky bevelled steel plates, each with ONE cross-head (Phillips) screw.
2. Top strip (y 0 to 72): a blank brass plate at x 250 to 460, y 24 to 48 (no text) and five round status lamps, 26 px across, centered at x = 760, 830, 900, 970, 1040 and y = 36 (amber, teal, dim gray, amber, teal).
3. Bottom strip (y 884 to 1024, center line y = 954), left to right: three ribbed rotary knobs, 96 px across, centered at x = 230, 380, 530; one small riveted plate at x 640 to 960 carrying four toggle switches with brass nuts centered at x = 700, 770, 840, 910; two round indicator lamps, 34 px across, at x = 1010 (amber) and x = 1060 (dim teal); a vent grille with four slits at x 1110 to 1250; a round flat socket plate with a brass ring, 80 px across, centered at x = 1330 (NOTHING sticks out of it: no lever, no cable, no wire).
4. Left and right bezel: two short vertical vent slits on each side, centered at x = 40 (left) and x = 1496 (right), at y 330 to 410 and y 450 to 530.
5. Between the parts: only a few small rivets and panel seams.

Style (same as picture (1)): bluish gunmetal steel with a little worn paint at the edges, aged brass; a thick dark navy outline (about 3 px, the same weight on every shape); flat color per surface with exactly ONE hard-edged shadow tone, light from the upper left. NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows, NO blotchy camouflage (wear = a few edge chips and scratches only). The thin inner lip around the opening is DARK NAVY (#1B2A41), about 6 px; no cyan, turquoise or red guide lines anywhere (turquoise only on the two small teal lamps).

Do NOT leave any flat gray template shape in the picture. No text, no letters, no numbers, no logos. No watermark, no sparkle mark.
```
확인할 것(받은 뒤): ① 캔버스 1536x1024(3:2) ② 틀이 캔버스를 가득 채움(여백 없음) ③ 구멍 1376x812 안팎(비율 1.6~1.8) ④ 테두리 좌우 ≤95, 위 ≤90, 아래 ≤160 ⑤ 회색 도형·청록 선 없음 ⑥ 소켓에서 튀어나온 것 없음 ⑦ 구멍 마젠타가 바깥(모서리)과 이어지지 않음.

**8-29 4차 요청문, 새 세션용(11-24, 본인이 새 대화를 열어서 이전 그림을 "아까 그린"으로 부를 수 없다 → 첨부 둘의 역할을 처음부터 설명하는 독립 요청문):** 첨부 (1) `generated/9Q-analyzer-frame-03.png`(그림체 기준만, 비율은 틀림), (2) `layouts/analyzer-frame-guide-03.png`(모양·위치 기준). 저장 `generated/9Q-analyzer-frame-04.png`. 요청문은 아래 채팅 답변과 같다(위 4차 요청문에서 "아까 그린 틀"을 첨부 설명으로 바꾸고 색 견본과 그림 규칙을 덧붙임).

**8-29 4차 결과(11-24, `generated/9Q-analyzer-frame-04.png`, 새 대화에서 첨부 두 장을 먼저 올리고 요청문을 보내 받음): 채택, 확정.** 캔버스 1536x1024 정확히 일치, 틀이 캔버스를 가득 채움, 구멍 **1370x773(비율 1.77)** 으로 목표 1.75에 맞음(3차 2.24), 테두리 83/83/85/166(목표 80/80/72/140, 아래만 6px 초과), 청록선·회색 안내 도형·소켓 돌출물 없음, 구멍 마젠타는 바깥과 분리된 1덩어리. **원인과 해법:** 세 번의 납작함은 틀이 16:9 캔버스 안에 여백을 두고 그려져 틀이 가로로 길어졌기 때문이었다. **캔버스 비율을 틀 비율(3:2)로 바꾸고 틀이 캔버스를 가득 채우게 하며, ChatGPT가 원래 그리는 테두리 두께에 설계도를 맞추자** 한 번에 맞았다. 새 대화에서는 첨부가 요청문과 같이 가면 누락될 수 있어(ChatGPT가 "참조되지 않았다"고 답함) 첨부를 먼저 올리고 요청문을 따로 보내야 했다. 또 ChatGPT가 "픽셀아트 UI"라고 요약해 정정 문장을 덧붙였다. 가공은 늘림 없이 0.9배 축소만(`build_analyzer_frame.py`: `EXTRA=0`, `SCALE=0.9`) → `prototype/v3/analyzer-frame.png`(1382x922), 구멍 [75,76,1233,696]. 패킷 목록 8줄. (3차 그림 + 늘림 보정은 `EXTRA=100`, `SRC`를 -03으로 바꾸면 재현됨.)

### 8-31. 분석기 틀 재설계: 의수 그림체 그대로 (2026-11-24, 요청 전)

**본인 지적(11-24):** "철판 부분이 좀 이질적임, 너무 과함. 그리고 전체적인 디자인이 어떤 부분을 따온건지 모르겠어. 실제 기기를 본뜬걸까. 일단 전체적인 분위기가 의수(`9A-arm-open-01.png`) 이 느낌을 그대로 이어서 가고싶음."
**진단:** 8-29의 틀(4차까지 확정)은 실제 기기를 본뜬 것이 아니라 "튼튼한 산업 계기 패널"이라는 일반 설정을 내가 요청문에 쓴 것이다. 손잡이·토글·환기구·리벳 많은 코너 보호대·얼룩진 철판은 장식일 뿐 기능이 없고, 의수의 그림체(매끈하고 각진 크롬 장갑판, 가는 윤곽선, 황동 포인트 몇 개, 열린 해치 안의 거의 검은 기판)와 어긋난다. 그래서 새로 정한다.
**의수에서 가져올 것:** ① 큰 평면과 비스듬한 면으로 나뉜 은회색 크롬 장갑판(리벳 투성이가 아님) ② 가는 남색 윤곽선 하나 ③ 황동은 포인트로만 ④ 열린 해치: 거의 검은 안쪽 + 해치 모서리의 볼트 4개 ⑤ 둥근 포트 고리(팔 끝). **뺄 것:** 손잡이, 토글, 환기구, 코너 보호대, 얼룩 무늬, 잡다한 나사.
**구조:** 화면 구멍 = 의수의 열린 해치. 구멍 둘레에 어두운 안쪽 테, 네 모서리에 볼트. 설계도 `layouts/analyzer-frame-guide-04.png`(`.txt`), 캔버스 3:2 가득(8-29에서 맞았던 방식), 테두리 70/70/90 → 구멍 1396x864(1.62). 받으면 `art/tools/build_analyzer_frame.py`로 같은 방식으로 가공(늘림 없이 축소만).

요청문(**새 ChatGPT 대화, 첨부 두 장을 먼저 올리고 요청문은 따로 보낸다**; 첨부 (1) `generated/9A-arm-open-01.png`(그림체 기준), (2) `layouts/analyzer-frame-guide-04.png`(설계도), 저장 `generated/9S-analyzer-frame-01.png`):
```
Do not search the web; generate the image directly.

I am making a 2D video game set in a cyberpunk repair shop. I need ONE finished UI asset: a slim metal bezel that frames a monitor screen, drawn in EXACTLY the same art style as a cybernetic arm I attach. The game will place its screen content inside the opening of this picture, so the opening must be an exact flat magenta rectangle that I can cut out.

I attach two pictures:
(1) "STYLE BIBLE": a cybernetic forearm with an open hatch. Match its look exactly: smooth, faceted chrome armor plates made of large flat planes and clean bevelled facets in silver-lavender gray, a thin dark navy outline of one even weight, a few brass accents, a hatch whose inside is near-black with gold edging, and a few round bolts. Copy its materials, colors, outline weight and level of detail. Do NOT draw an arm.
(2) "TEMPLATE": a flat block-out of the exact shape and layout I want, in gray shapes on magenta. The gray is only for measuring. Follow its geometry exactly.

FORMAT (very important):
- The canvas is 3:2 landscape, exactly 1536 x 1024 px (NOT 16:9, NOT square).
- The bezel FILLS THE WHOLE CANVAS: its outer edges touch all four edges of the canvas. No margin. Only the four corners are cut off diagonally (about 56 px, as in the template) and show a little magenta.
- Perfectly flat front view: no perspective, no tilt, no cast shadow on the background.

GEOMETRY (follow the template exactly, px on the 1536 x 1024 canvas):
- The SCREEN OPENING is the magenta rectangle inside: x 70 to 1466, y 70 to 934 (1396 x 864 px), corner radius about 10 px. Perfectly flat solid magenta #FF00FF, exactly this position and size, no glass, no reflection, nothing inside.
- The bezel is exactly 70 px wide at left, right and top, and 90 px at the bottom. Do not make it thicker or thinner.
- Around the opening there is a dark recessed rim about 14 px wide (near-black, like the inside edge of the arm's open hatch). The bezel is closed all the way around: the magenta of the opening must NOT touch the magenta at the cut corners.

DESIGN (make it feel like part of the same cybernetic arm):
- The bezel is made of a few large smooth chrome armor plates joined by thin diagonal seams and bevelled facets, like the forearm shell. Keep the surfaces calm and mostly clean. Do NOT cover it with rivets, vents, knobs, switches or panels of gadgets.
- Four round bolts, 28 px across, one in each corner of the bezel, centered at (35, 35), (1501, 35), (35, 989), (1501, 989), exactly like the corner bolts around the arm's hatch.
- Bottom strip (y 934 to 1024) has only three things: a small blank brass plate at x 140 to 360, y 950 to 972 (no text on it); two small round status lamps, 22 px across, centered at x = 1330 (amber) and x = 1376 (teal), y = 962; and a round port with a brass ring, 60 px across, centered at x = 1440, y = 962, like the ring at the end of the arm (NOTHING sticks out of it, no cable, no lever).
- No other details except a few thin scratches and edge chips.

STYLE (same as the style bible): silver-lavender chrome (about #9AA1B5 light, #6E7690 mid, #3F465A shadow), brass about #C99A3E, near-black #0E1016 for the recessed rim, a thin dark navy outline about #1B2230 (about 3 px, the same weight on every shape), FLAT color per surface with exactly ONE hard-edged shadow tone, light from the upper left. NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows, NO camouflage-like blotches. This is NOT pixel art: it is a clean illustration with a thick-enough outline, like the attached arm.

DO NOT: leave any flat gray template shape in the picture (every gray shape must become finished metal or part); draw any cyan, turquoise or red guide lines (turquoise only on the one small teal lamp); draw any text, letters, numbers or logos; add a watermark or sparkle mark.
```
확인할 것(받은 뒤): ① 캔버스 1536x1024 ② 틀이 캔버스를 가득 채우고 모서리만 비스듬히 잘림 ③ 구멍 1396x864 안팎(비율 1.55~1.7) ④ 테두리 좌우·위 ≤85, 아래 ≤105 ⑤ 의수와 같은 매끈한 크롬 판·황동 포인트이고 손잡이·토글·환기구·얼룩이 없음 ⑥ 구멍 둘레 어두운 안쪽 테와 모서리 볼트 4개 ⑦ 구멍 마젠타가 바깥과 이어지지 않음 ⑧ 회색 도형 없음.

**8-31 1차 결과(11-24, `generated/9S-analyzer-frame-01.png`, 채팅 첨부본을 복사):** 의수 그림체에 가깝게 나옴(매끈하고 각진 크롬 판, 가는 남색 윤곽선, 황동 번호판·포트 고리, 모서리 볼트 4개, 손잡이·토글·환기구·얼룩 없음). 캔버스 1536x1024 일치, 틀이 캔버스를 가득 채움(모서리만 비스듬히 잘림), 구멍 **1380x810(비율 1.70)**, 테두리 좌 79·우 77·위 78·아래 136, 구멍 마젠타는 바깥과 분리, 청록은 작은 램프뿐. 설계도 04(테두리 70/70/90)보다 두껍게 나왔지만(그림이 원래 그리는 두께) 비율 목표(1.55~1.7)에는 맞음. **본인 제안(11-24): "일단 기본 틀 모양부터 정하고 가는게 맞지 않나요"** → 이 틀을 기본 모양 후보로 두고 `?frame=s1`로 미리 볼 수 있게 했다(`build_analyzer_frame.py 9S-analyzer-frame-01.png analyzer-frame-s1 s1`). 본인이 확정하면 기본 틀을 8-29(9Q-04)에서 이것으로 바꾼다. 8-29 틀은 지우지 않았다.

### 8-32. 분석 책상 기준 그림 (2026-11-24, 요청 전) — 기존 틀을 버리고 처음부터

**본인 결정(11-24):** "지금 틀 활용할 필요 없어. 작업 이제 시작한 거라 처음부터 다시 디자인해도 아무 문제 없는 조건으로 가봐." (비교용 시안 A 랙 클로즈업 / B 노트북 / C 휴대 분석기는 `art/layouts/analysis-options/`.)
**방향:** 틀 하나만 따로 받지 않고, **수리 화면과 같은 구조의 "분석 책상" 클로즈업 한 장**을 먼저 기준 그림으로 받는다(0F-04처럼 목표 그림이고 게임 재료가 아님). 수리 화면의 구성과 대응: 가운데 큰 물건(크롬 팔 ↔ **노트북**), 오른쪽 위 문서(정비 지침서 ↔ **진단서 클립보드**), 오른쪽 장비(측정기 ↔ **탭 상자: 잭 4개, 빨간 케이블이 손님 기기로 감**), 배경(작업판 9C ↔ 같은 작업판). 기준 그림이 확정되면 거기서 조각(노트북 화면 틀, 진단서 서식, 탭 상자, 메인 화면 카운터 노트북 소품)을 따로 요청한다. 기존 틀(9Q, 9S)과 가공 스크립트는 지우지 않는다.

요청문(**새 ChatGPT 대화, 첨부 세 장을 먼저 올리고 요청문은 따로 보낸다**; 첨부 (1) `generated/9A-arm-open-01.png`(그림체 기준), (2) `generated/9C-mat-close-01.png`(작업판 배경·시점 기준), (3) `generated/7A-shop-01.png`(가게 세계 분위기). 저장 `generated/9T-analysis-desk-01.png`):
```
Do not search the web; generate the image directly.

I am making a 2D video game set in a cyberpunk electronics-repair shop. I need ONE finished illustration: a close-up of the shop's "network analysis desk", seen as a game screen. It is a TARGET PICTURE that I will later cut into game parts, so keep each object clearly separate with some empty bench around it.

I attach three pictures:
(1) "STYLE BIBLE": a cybernetic forearm with an open hatch. Match its art style exactly: smooth faceted chrome armor plates in silver-lavender gray, a thin dark navy outline of one even weight (about 3 px), a few brass accents, near-black recesses, flat color with one hard-edged shadow tone, a few round bolts.
(2) "BENCH": the close-up of the repair bench from the same game. Use the same worn slate-gray bench surface, the same camera angle (a close-up from above, slightly tilted) and the same worn steel frame around the edges of the picture.
(3) "WORLD": the shop itself, only for the overall mood and colors (dark blue-gray, cyan neon, orange accents).

CANVAS: 16:9, exactly 1920 x 1080 px. Perfectly sharp illustration, NOT pixel art.

COMPOSITION (px on the 1920 x 1080 canvas; objects must stay inside these areas and not overlap each other):
1. LAPTOP (the main object), x 90 to 1390, y 70 to 1010: a rugged cyberpunk field laptop, open, seen from above and slightly tilted so that its screen faces the viewer as a large, almost rectangular panel. The lid frame is made of faceted chrome plates like the arm, about 60 px thick, with four bolts at the corners of the screen, one small blank brass plate and two tiny status lamps (amber and teal). The screen area (about 1200 x 700 px) is dark near-black with a faint flat teal glow and shows only abstract dim shapes: thin horizontal lines and a small silhouette of a bar chart. NO readable text, letters or numbers on the screen. The keyboard deck is visible along the bottom edge (y 860 to 1010) with dark flat keys, partly cut by the frame of the picture. On the right side of the laptop base there is a round brass-ringed port with a RED cable plugged in; the cable leaves to the right.
2. CLIPBOARD, x 1440 to 1870, y 60 to 600: a worn steel clipboard holding a blank cream paper report form: a header band, four empty fields with ruled writing lines, and an empty rectangular box at the bottom for a stamp. NO text anywhere on the paper.
3. TAP BOX, x 1470 to 1860, y 650 to 850: a small rugged rectangular device in the same chrome-and-brass style with four round jacks in a row, two tiny lamps (amber and teal), and a blank brass plate. The red cable from the laptop plugs into the first jack, and a second red cable leaves from the last jack toward the right edge of the picture (it goes to a customer's device that is not in this picture).
4. Nothing else on the bench except a few thin scratches and a faint coffee ring on the bench.

LIGHTING AND COLOR: light from the upper left, one hard-edged shadow tone, the teal glow of the screen is a FLAT teal shape (not a soft glow). Colors: silver-lavender chrome (#9AA1B5 light, #6E7690 mid, #3F465A shadow), brass #C99A3E, near-black #0E1016, bench slate as in picture (2), red cable #C23B3B.

DO NOT: use gradients, airbrush, glossy highlights, soft shadows or blurred glow; draw any text, letters, numbers or logos; draw people or hands; add a watermark or sparkle mark.
```
확인할 것(받은 뒤): ① 16:9 1920x1080 ② 노트북 화면이 크고 거의 직사각형이며 글자 없음 ③ 의수와 같은 그림체(매끈한 크롬 판, 가는 남색 윤곽선, 황동 포인트) ④ 작업판 배경과 틀이 9C와 같은 분위기 ⑤ 진단서 클립보드·탭 상자가 서로 떨어져 있고 글자 없음 ⑥ 빨간 케이블이 노트북 → 탭 상자 → 오른쪽 바깥으로 이어짐 ⑦ 화면 글로우가 부드러운 번짐이 아니라 평평한 색.

**8-32 1차 결과(11-24, `generated/9T-analysis-desk-01.png`, 채팅 첨부본 복사, 1672x941 16:9):** **분위기·그림체 합격.** 의수와 같은 매끈한 크롬 판, 가는 남색 윤곽선, 황동 포인트, 9C와 같은 닳은 작업판과 철 테두리. 노트북 화면은 글자 없이 추상 줄과 막대 그림만, 진단서 클립보드(글자 없음), 탭 상자(잭 4개, 램프 2개), 빨간 케이블이 노트북 포트 → 탭 상자 → 오른쪽 바깥으로 이어짐, 물건끼리 떨어져 있음, 화면 글로우는 평평한 청록. **문제:** 노트북이 요청보다 작다. 화면 약 802x464(1.73) → 1920 기준 **921x533**(요청 1200x700). 지금 UI(1233x696)를 넣으면 글자가 75% 크기로 줄어 빽빽하다(`layouts/analysis-options/desk-preview-1-asis.png`). 노트북을 1.35배로 키우면 화면 1242x718로 UI가 맞지만 클립보드·탭 상자가 잘려 나간다(`desk-preview-2-laptop-1.35x.png`). → 기준 그림의 **분위기는 확정**하고, 조각을 받을 때 **노트북을 크게(화면 1240x720 이상, 키보드는 아래쪽이 잘려도 됨)** 요청해 수리 화면처럼 "왼쪽 큰 물건 + 오른쪽 열(진단서, 탭 상자)" 구성으로 조립한다.

### 8-33. 노트북 단독 조각 (2026-11-24, 요청 전)

**본인 확정(11-24):** 8-32 기준 그림(`9T-analysis-desk-01`)의 분위기 확정, 구성은 수리 화면처럼 "왼쪽 큰 노트북 + 오른쪽 열(진단서, 탭 상자)". 노트북은 화면 구멍을 크게(1240x720 이상) 하고 키보드는 아래가 잘려도 된다.
**방식(8-29 4차에서 맞았던 것):** 캔버스 비율(3:2)로 물건이 캔버스를 가득 채우게 하고, 칠한 설계도(`layouts/laptop-guide-05.png`, 좌표 `.txt`)를 붙이며, 새 대화에서는 첨부를 먼저 올린다. 화면 구멍은 1396x810(1.72), 정면(원근 없음), 위 모서리만 비스듬히 잘림. 받으면 `art/tools/build_analyzer_frame.py`와 같은 방식(마젠타 투명, 구멍 측정)으로 가공해 `packet-lab.html`의 틀로 쓴다. 이후 진단서 클립보드, 탭 상자, 메인 화면 카운터 소품 순.

요청문(**새 ChatGPT 대화, 첨부 세 장을 먼저 올리고 요청문은 따로 보낸다**; 첨부 (1) `generated/9T-analysis-desk-01.png`(이 노트북의 모양·재질 기준), (2) `generated/9A-arm-open-01.png`(그림체 기준), (3) `layouts/laptop-guide-05.png`(설계도). 저장 `generated/9U-laptop-01.png`):
```
Do not search the web; generate the image directly.

I am making a 2D video game set in a cyberpunk repair shop. I need ONE finished game asset: the front of an open rugged laptop (the lid with the screen opening, the hinges, and the top part of the keyboard deck). The game will place its screen content inside the opening, so the opening must be an exact flat magenta rectangle that I can cut out.

I attach three pictures:
(1) "THIS LAPTOP": a close-up bench picture that contains the exact laptop I want: its faceted chrome plates, thick lid frame with corner bolts, brass plate, two status lamps, black hinges, dark keys and the brass-ringed port. Copy its look, materials and details. Do NOT copy the bench, the clipboard or the other objects.
(2) "STYLE BIBLE": a cybernetic forearm. Match its art style: smooth faceted chrome plates in silver-lavender gray, a thin dark navy outline of one even weight (about 3 px), a few brass accents, near-black recesses, flat color with one hard-edged shadow tone.
(3) "TEMPLATE": a flat block-out of the exact shape and layout I want, in gray shapes on magenta. The gray is only for measuring. Follow its geometry exactly.

FORMAT (very important):
- The canvas is 3:2 landscape, exactly 1536 x 1024 px (NOT 16:9).
- The laptop FILLS THE WHOLE CANVAS: its left, right and top edges touch the canvas edges, and the keyboard deck continues past the bottom edge of the canvas (it is cut off by the canvas, like a cropped photo). Only the two top corners are cut diagonally (about 56 px) and show a little magenta.
- Perfectly flat FRONT view like a technical elevation: no perspective, no tilt, no 3D angle, no cast shadow on the background.

GEOMETRY (follow the template exactly, px on the 1536 x 1024 canvas):
- The SCREEN OPENING is the magenta rectangle: x 70 to 1466, y 70 to 880 (1396 x 810 px), corner radius about 10 px, perfectly flat solid magenta #FF00FF, exactly this position and size. No glass, no reflection, nothing inside.
- The lid frame is exactly 70 px wide at left, right and top. Around the opening there is a dark recessed rim about 14 px wide (near-black). The frame is closed all the way around: the magenta of the opening must NOT touch the magenta at the cut corners.
- Below the lid (y 880 to 940) are two black hinge blocks, 170 px wide, at x 160 to 330 and x 1206 to 1376.
- The keyboard deck is a chrome plate across the full width from y 930 to the bottom edge, with the top row of 13 dark flat keys, each about 84 px wide, spaced 96 px apart starting at x = 70, partly cut by the bottom edge of the canvas.

PARTS (same place and size as the template):
1. Four round bolts, 28 px across, at the four corners of the lid frame, centered at (35, 35), (1501, 35), (35, 880), (1501, 880).
2. Top frame, centered: a small blank brass plate at x 640 to 900, y 24 to 48 (no text on it) and two small round status lamps, 22 px across, at x = 960 (amber) and x = 1004 (teal), y = 36.
3. A round port with a brass ring, 60 px across, centered at (1450, 985), on the keyboard deck. NOTHING sticks out of it: no cable, no plug, no wire.
4. A few thin diagonal seams and bevelled facets on the chrome plates, a few thin scratches and edge chips. No rivets, vents, knobs or switches.

STYLE: silver-lavender chrome (about #9AA1B5 light, #6E7690 mid, #3F465A shadow), brass about #C99A3E, near-black #0E1016, black hinges, dark keys, a thin dark navy outline about #1B2230 (about 3 px, the same weight on every shape), FLAT color per surface with exactly ONE hard-edged shadow tone, light from the upper left. NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows, NO camouflage-like blotches. Not pixel art: a clean illustration like the attached pictures.

DO NOT: leave any flat gray template shape in the picture (every gray shape must become finished metal or parts); draw any cyan, turquoise or red guide lines (turquoise only on the one small teal lamp); draw any text, letters, numbers or logos; add a watermark or sparkle mark.
```
확인할 것(받은 뒤): ① 캔버스 1536x1024 ② 뚜껑이 캔버스 위·좌·우에 닿고 키보드가 아래로 잘림 ③ 구멍 1396x810 안팎(비율 1.6~1.8) ④ 뚜껑 테두리 위·좌·우 ≤95 ⑤ 9T의 노트북과 같은 모양·재질 ⑥ 경첩 둘, 키 윗줄, 둥근 포트 ⑦ 회색 도형·청록 선·글자 없음 ⑧ 구멍 마젠타가 모서리 마젠타와 이어지지 않음.

**8-33 1차 결과(11-24, `generated/9U-laptop-01.png`, 채팅 첨부본 복사): 채택, 적용 완료.** 캔버스 1536x1024 정확히 일치, 뚜껑이 위·좌·우에 닿고 키보드가 아래로 잘림, 구멍 **1371x749(1.83)**(목표 1396x810 1.72보다 높이 8% 모자라지만 UI가 들어감), 뚜껑 테두리 좌 83·우 82·위 77, 9T의 노트북과 같은 모양(황동 번호판, 램프 둘, 경첩 둘, 키 윗줄, 황동 고리 포트, 코너 볼트 4개), 글자·청록선·회색 도형 없음, 구멍 마젠타는 고립된 1덩어리. 가공: `build_analyzer_frame.py 9U-laptop-01.png analyzer-frame "" bottom`(0.9배, 아래 끝에 붙임) → `prototype/v3/analyzer-frame.png`(1382x922), 구멍 [75,69,1234,674]. `packet-lab.html`의 기본 틀이 되었다(이전 틀은 `?frame=s1`로 남음). 이 설계도 방식(캔버스 비율 = 물건 비율, 가득 채움, 칠한 설계도, 새 대화에서 첨부 먼저)이 두 번 연속 한 번에 맞았다.

### 8-34. 분석 책상(밤) 완성 그림: 앉은 시점 노트북 (요청 전)

**배경:** 9U 노트북 조각을 화면에 얹었더니 본인: "딱 보자마자 노트북 같은 느낌이 들고 해야 할 것 같은데 지금은 뜬금없는 나사에 좀 이상한 느낌." 원인 분석과 결정(본인: "일단 정해둔 대로 가볼까요? 한번 겪어보고 별로인 부분을 얘기하겠습니다"):
1. **시점: 앉은 사람의 눈높이.** 뚜껑은 정면(화면은 직사각형), 그 앞에 키보드 판이 사다리꼴로 비스듬히(키 4줄 + 트랙패드 윗부분). 정면 평면도로 뚜껑만 받으면 모니터 테두리로 읽힌다.
2. **재질: 가게 장비 계열.** 몸체는 측정기(9D)처럼 회베이지 견고한 케이스, 키보드 판은 분석 랙처럼 남색. 크롬·황동은 손님 물건(의수)의 말이라 쓰지 않는다(황동은 케이블 포트 고리 하나만). 선과 채색은 같은 그림체.
3. **케이블: 노트북 → 분석 랙.** 사건 데이터가 "중계소에 남은 72시간 회선 기록"이라 기록이 있는 랙에 꽂는다. 왼쪽 옆 증설 잭 모듈에서 빨간 케이블이 왼쪽 밖으로.
4. **메인 화면: 밤에 작업판 위 노트북.** 밤 분석이라 손님이 없고 작업판이 빈다. 낮엔 의수·의안, 밤엔 노트북. 눌러서 수리와 같은 카메라 확대로 들어감(별도 소품 요청 예정).
5. **화면 안쪽:** 측정기 LCD·POS처럼 아주 짙은 청록 바탕, 글씨는 크림(코드로 처리).
6. **사이버펑크 정도:** 메인 화면이 정돈된 가게라서(본인 지적: "메인 페이지는 너무 깔끔한 가게 디자인 아니야?") "골목에서 개조한 노트북"이 아니라 **"손질 잘 된 현장 장비 + 단정한 증설 잭 모듈 하나"**. 테이프·스티커·섞인 키캡·장식 볼트 없음. 사이버펑크는 짧은 안테나, 상태 LED 줄, 한 가지 색 키 조명 정도. 메인 화면은 지금 손대지 않는다(정돈된 안 / 거친 바깥의 대비가 장점).
**한 장으로 받는 이유:** 분석 화면은 움직이는 물건이 없어서, 작업판 배경 + 노트북 + 클립보드를 한 장으로 받고 화면 구멍만 마젠타로 비워 코드가 UI를 넣는다(조각을 맞출 필요가 없다). 오른쪽 아래는 빈 작업판으로 두어 접수 메모 패널(코드)을 놓는다. 조립 스케치 `art/layouts/analysis-options/desk-v2-sketch.png`(배경과 UI는 실제, 노트북·클립보드는 도형). 설계도 `art/layouts/desk-guide-07.png`, 좌표 `.txt`.

요청문(**새 ChatGPT 대화, 첨부 네 장을 먼저 올리고 요청문은 따로**; 첨부 (1) `generated/9C-mat-close-01.png`(작업판·시점), (2) `generated/9D-meter-01.png`(가게 장비의 재질·그림체), (3) `generated/7A-shop-01.png`(가게 세계, 분석 랙의 남색), (4) `layouts/desk-guide-07.png`(설계도). 저장 `generated/9V-analysis-desk-02.png`):
```
Do not search the web; generate the image directly.

I am making a 2D video game set in a tidy cyberpunk electronics-repair shop. I need ONE finished illustration that will be used directly as a game screen: the shop owner's work bench at night with an open laptop on it. The laptop screen will show the game's interface, so the screen must be an exact flat magenta rectangle that I can cut out.

I attach four pictures:
(1) "BENCH": the close-up of the repair bench from the same game. Use exactly this worn slate-gray bench surface, this worn steel frame around the edges of the picture, this camera angle and this art style (thin dark navy outline of one even weight, flat colors with one hard-edged shadow tone).
(2) "OWNER'S TOOL": the shop owner's handheld meter. The laptop belongs to the same owner, so its body uses the SAME material: a rugged beige-gray plastic case with dark rubber parts, clean and well kept, with a little wear on the edges.
(3) "SHOP": the shop itself, for the world and colors. The laptop's keyboard deck uses the same dark navy as the analysis rack on the left of the shop.
(4) "TEMPLATE": a flat block-out of the exact layout, in plain gray shapes (the gray is only for measuring). Follow its geometry exactly.

CANVAS: 16:9, 1672 x 941 px. A clean, sharp illustration, NOT pixel art, NOT a photo.

THE LAPTOP (follow the template; px on the 1672 x 941 canvas):
- View: as if the owner is sitting in front of it. The LID stands upright and faces the viewer straight on, so the screen is a clean rectangle. The KEYBOARD DECK lies flat on the bench in front of it and is seen at an angle: it is a trapezoid that gets wider toward the bottom of the picture, and it continues past the bottom edge (cut off).
- Lid: x 52 to 1202, y 30 to 691, rugged beige-gray case with a slim frame, four dark rubber corner bumpers (about 35 px), a small webcam dot at the top center (627, 42), and a short stubby antenna on the top-right corner of the lid.
- SCREEN: the magenta rectangle at x 78 to 1176, y 56 to 665 (1098 x 609 px), corner radius about 8 px. Perfectly flat solid magenta #FF00FF, exactly this position and size. No glass, no reflection, nothing drawn inside.
- Two dark hinges at x 174 to 244 and x 993 to 1062, around y 690 to 712.
- Keyboard deck (dark navy): from y 709 (x 52 to 1202) down to the bottom edge (x 0 to 1254). Four rows of dark keys in perspective, with a thin flat cyan light showing between the keys (keyboard backlight, flat color, no glow). The top of a trackpad at x 488 to 766, y 897 to the bottom edge.
- A thin row of five tiny status lamps on the deck at the top right (x 1080 to 1184, y 714 to 723): amber, teal, gray, teal, gray.
- On the LEFT side of the deck, a neat add-on jack module (x 0 to 57, y 766 to 827) in the same beige-gray plastic, screwed on cleanly, with one round port with a brass ring at (28, 796). A RED cable is plugged into it and leaves the picture at the left edge.

THE CLIPBOARD (x 1271 to 1646, y 35 to 557): a plain worn steel clipboard holding a blank cream paper form: four empty ruled lines (at about y 174, 244, 313, 383) and an empty rectangular box at the bottom (y 453 to 522). NO text anywhere on the paper.

THE REST: the area x 1271 to 1646, y 583 to 915 is empty bench (keep it plain, nothing there). No other objects. A few thin scratches on the bench only.

MOOD: tidy and professional, not messy. The cyberpunk feeling comes only from the cyan key light, the status lamps, the stubby antenna and the red cable. NO tape, NO stickers, NO mismatched keycaps, NO decorative bolts or rivets on the lid, NO chrome armor plates.

STYLE: thin dark navy outline (about 3 px, the same weight everywhere), FLAT color per surface with exactly ONE hard-edged shadow tone, light from the upper left, same colors as picture (1) for the bench. NO gradients, NO glow, NO airbrush, NO glossy highlights, NO soft shadows.

DO NOT: draw any text, letters, numbers or logos (not on the screen, the keys, the paper or the case); leave any flat gray template shape; draw people or hands; add a watermark or sparkle mark.
```
확인할 것(받은 뒤): **① 한눈에 노트북으로 읽히는가(먼저)** ② 1672x941 ③ 화면 구멍 1098x609 안팎(비율 1.7~1.9), 마젠타 깨끗 ④ 몸체가 측정기 같은 회베이지, 키보드 판이 남색, 크롬·볼트 없음 ⑤ 키보드가 비스듬한 사다리꼴로 아래가 잘림 ⑥ 빨간 케이블이 왼쪽 잭 모듈에서 왼쪽 밖으로 ⑦ 클립보드 종이에 글자 없음 ⑧ 오른쪽 아래가 빈 작업판 ⑨ 9C 작업판과 같은 배경·테두리.

**8-34 1차 결과(`generated/9V-analysis-desk-02.png`): 불합격.** 본인: "너무 이상함. 일단 입체감 안 느껴지고 디자인이 의수에 비해선 너무 별로임. 그리고 키보드 파트도 노트북이라 보기엔 볼륨감도 없고 단순히 네모칸 복붙한 느낌이야. 전체적인 느낌을 의수 만들 때 기준으로 하는 게 맞지 않을까?"
**원인(내 요청문 탓):** ① 회색 설계도를 "정확히 따르라"고 해서 그림이 설계도를 색칠했다(키 = 네모 복사, 몸체 = 평면 사각형). ② "평평한 색 + 그림자 한 단계만"을 강하게 적었는데, 실제 의수 그림은 밝은 면·중간·어두운 면·딱 끊긴 하이라이트·두께 면·베벨이 있는 **여러 단계의 입체**다. art-spec의 규칙을 문자 그대로 적용해 입체를 빼 버렸다. ③ 재질을 회베이지 플라스틱으로 바꾸면서 의수의 핵심(층진 판, 두께, 이음새, 정밀한 기계 디테일)까지 같이 뺐다. ④ 치수에 집착했다. 수리 화면은 원래 **그림을 먼저 받고 코드가 그림에 맞췄다**(칸 위치를 그림에서 잼).
**방향(다음 요청 8-35):** 그림 우선, 치수는 코드가 맞춘다. 본인이 분위기 합격을 준 9T(의수 그림체의 크롬 노트북)를 바탕으로, 설계도 없이 "같은 그림, 카메라를 더 가까이(노트북을 크게)"로 다시 받는다. 화면만 마젠타로 비우고, 화면이 약간 사다리꼴이어도 코드가 원근 변환(matrix3d)으로 UI를 맞춘다.

### 8-35. 분석 책상: 9T를 바탕으로 노트북을 크게 (요청문은 채팅 답변과 같음, 첨부 9T + 9A, 설계도 없음)
**1차 결과(`generated/9W-analysis-desk-03.png`, 채팅 첨부본 복사, 1672x941):** 의수 그림체의 입체(판 두께, 베벨 하이라이트, 2~3단 채색), 굵은 원통 경첩, 움푹한 키보드 판의 입체 키캡과 청록 키 조명, 트랙패드, 왼쪽 증설 잭 모듈에서 빨간 케이블이 왼쪽 밖으로, 오른쪽 위 빈 진단서 클립보드, 오른쪽 아래 빈 작업판. 화면 구멍은 **직사각형 950x502(1.89)**, 마젠타는 한 덩어리뿐. 1920 무대로 키우면 화면 1091x577 at (181,109) — 지금 UI(1234x674)의 약 88%. 뚜껑 모서리에는 큰 볼트 대신 작은 나사가 박힌 모서리 판이 남음. 합성 미리보기 `art/layouts/analysis-options/desk-v3-preview.png`(UI를 0.88배로 넣음). 진단서 종이의 가로줄 y(1672 기준) 220, 285, 349, 411, 칸 481~549. 판정은 본인 첫인상 대기.

**배분 결정(본인: "B로 가자"):** 받은 그림(9W) 그대로는 화면 1091x577로 계획(약 1260x700)보다 작고 키보드·테두리에 자리를 더 썼다(본인: "이대로 가는거야? 화면 분배 이렇게 할거였어?"). 시안 `art/layouts/analysis-options/desk-v3-planned-layout.png`의 **B(화면 약 1260x670, 뚜껑 위가 살짝 잘림, 키보드 아래 약 25%, 오른쪽 열 410: 진단서 + 접수 메모)** 로 간다. 잘라 붙이면 이음매가 생기므로 **같은 ChatGPT 대화(9W를 뽑은 대화)에서 노트북과 클립보드를 각각 마젠타 바탕으로 따로** 받고, 바닥은 수리 화면과 같은 작업판(9C/mat.jpg), 배치는 코드가 숫자로 정한다(나중에 조정 가능).

### 8-36. 노트북 단독(9W 그림체 그대로, 마젠타 바탕) — 요청문은 채팅 답변과 같음, 저장 `generated/9X-laptop-02.png`
### 8-37. 클립보드 단독(9W 그림체 그대로, 마젠타 바탕) — 요청문은 채팅 답변과 같음, 저장 `generated/9Y-clipboard-01.png`

**8-36 결과(`generated/9X-laptop-02.png`, 채팅 첨부본 복사, 1536x1024): 채택.** 9W와 같은 노트북, 화면 마젠타가 바깥과 분리(구멍 1103x596, 1.85), 키보드 아래 잘림, 빨간 케이블이 왼쪽 끝까지. 가공 `art/tools/build_desk_parts.py`(배분 B: 화면 왼쪽 위 (70,56), 폭 1240 → 배율 1.124, 노트북 1727x1151을 (-174,-76)에 둠, 화면 1240x670) → `prototype/v3/analyzer-frame.png·.js`. `packet-lab.html`에 적용: 바닥 작업판(mat.jpg), 오른쪽 열 410(진단서 CSS 종이는 클립보드 그림이 오면 교체, 아래 접수 메모에 손님 진술·질문·마크), 손님 진술 줄과 왼쪽 위 상태는 숨김, 개발용 버튼은 왼쪽 아래.

**8-37 결과(`generated/9Y-clipboard-01.png`, 채팅 첨부본 복사, 1024x1536): 채택·적용.** 정면, 글자 없음, 줄 4개와 아래 칸. 가공 `build_desk_parts.py clip`(폭 410, 오른쪽 열 위 (1492,22)) → `prototype/v3/clipboard.png·.js`(종이 줄 y 162/231/300/367, 칸 y 454~543, 클립보드 기준). `packet-lab.html`: 진단서 입력칸(판정, 공격자 IP, 첫 증거 시각, 조치)을 종이 줄 위에, 제출은 아래 칸에 빨간 도장 모양으로. 접수 메모는 클립보드 아래(y 646~1042).

**배치 수정(본인: "화면 상단에 딱 떨어져서 노트북 느낌이 바로 안 듦"):** 배분 B에서 뚜껑 위가 무대 위로 잘렸던 것을, 뚜껑 윗변이 무대 위에서 22px 떨어지게 노트북을 내렸다(`build_desk_parts.py`의 `LID_GAP = 22`, 화면 크기 1240x670은 그대로, 화면 위 y 56 → 98). 대신 키보드는 아래에서 더 잘려 약 3줄이 보인다.
**왼쪽도 수정(본인: "왼쪽도 좀 마찬가지 아닌가"):** 뚜껑 왼쪽 변도 무대 왼쪽에서 22px 띄움(`LID_GAP = 22`, 위는 `LID_GAP_TOP = 22`). 오른쪽 열과 겹치지 않게 화면 폭을 1240 → 1200으로(화면 1200x648, 뚜껑 22~1437, 클립보드와 간격 55). 키보드 판 오른쪽 아래 끝은 접수 메모 패널 밑으로 조금 들어감.
**키보드 줄임(본인: "키보드 부분 좀 더 없애도 되는 거 아니야? 순수 이미지만인데 공간을 너무 잡아먹는 것 같음. 어차피 노트북 클릭해서 진입할 텐데"):** 화면 폭 1200 → **1300(화면 1300x702)**, 뚜껑 위·왼쪽 22px 여백은 유지, 키보드는 아래 약 2줄만 보임. 오른쪽 열을 410 → **327**로 좁힘(클립보드 (1575,22) 폭 327, 접수 메모 y 524~1042). 진단서 글자·칸 크기도 줄임.

### 8-38. 커스터마이징 부착물 · 긴 것 5개 (2026-11-27, 요청 전)

**배경(11-27, 본인 "기본값대로 진행"):** 커스터마이징 = 덮개를 닫은 채 팔 바깥에 부착물을 단다. 규칙·조작은 임시 도형으로 먼저 만들었고(`prototype/v3/attach.js`, `repair-v3.html?mode=custom`), 그림을 받으면 `art/tools/build_attach.py`가 잘라 `prototype/v3/attach/`에 넣고 게임이 임시 도형 대신 그림을 쓴다.
**방식(8-29·8-33에서 맞은 것):** 캔버스 3:2(1536x1024), 칠한 설계도(`layouts/attach-guide-01.png`, 좌표 `.txt`)의 회색 칸 하나 = 부착물 하나, 칸을 가득 채움. 새 대화에서 첨부를 먼저 올리고 요청문은 따로 보낸다.

요청문(**새 ChatGPT 대화, 첨부 세 장 먼저**: (1) `generated/9A-arm-open-01.png`(그림체 기준) (2) `layouts/attach-placement-01.png`(팔 위 어디에 붙는지, 색 테두리는 표시일 뿐) (3) `layouts/attach-guide-01.png`(설계도). 저장 `generated/9Z-attach-long-01.png`):
```
Do not search the web; generate the image directly.

I am making a 2D game set in a cyberpunk repair shop. I need ONE sprite sheet of FIVE separate add-on parts that bolt onto the OUTSIDE of a cybernetic forearm. The game cuts each part out by color, so the background must be flat magenta.

I attach three pictures:
(1) "STYLE BIBLE": a cybernetic forearm. Match its art style exactly: smooth faceted chrome plates in silver-lavender gray, a thin dark navy outline of one even weight (about 3 px), a few brass accents, near-black recesses, flat color with ONE hard-edged shadow tone, light from the upper left.
(2) "PLACEMENT": the same forearm seen from above with colored frames showing where parts will sit. Yellow = side rail along the lower edge of the forearm (parts 1 to 3). Green = top edge of the forearm (parts 4 and 5). The frames are only markers: do NOT draw the arm and do NOT draw these colored frames.
(3) "TEMPLATE": the sheet layout. Five gray rounded blocks on magenta. Each gray block = ONE part. Each part must fill its block (touch or nearly touch all four sides) and stay inside it.

FORMAT: canvas exactly 1536 x 1024 px (3:2), flat solid magenta #FF00FF background everywhere outside the parts. Same top-down view as the forearm (seen from above, no perspective tilt). No cast shadow on the background. Parts must not touch each other.

THE FIVE PARTS (top to bottom, one per gray block):
1. (block x 318-1218, y 28-216) RAIL FLOODLIGHT, back-alley make: a long light bar that clamps onto a rail; a row of 4 flat pale-yellow lenses, mismatched scavenged plates, a strip of worn tape, one small stubby antenna (it is remote-controlled over the network).
2. (block x 318-1218, y 244-432) RAIL HYDRAULIC ASSIST, corporate make: a long clean hydraulic strut with a chrome piston, brass fittings at both ends, one black hose loop, tidy and precise.
3. (block x 318-1218, y 460-648) PLAIN RAIL MOUNT, corporate make: a simple slotted mounting rail with evenly spaced bolts and nothing on it.
4. (block x 318-1218, y 676-821) ARMOR PLATE, corporate make: a thick bevelled protective plate segment, long and slightly curved like it follows the top of a forearm, two bolts at each end.
5. (block x 318-1218, y 849-994) NEON TRIM, back-alley make: a thin metal strip holding two flat neon tubes (one hot pink, one cyan), with crude wire clips.

COLOR NOTES: corporate parts = clean chrome with small teal accents (#3FA7B5). Back-alley parts = mismatched gray and dull red-brown plates, tape, rougher edges. Lenses and neon are FLAT bright color with NO glow, NO halo, NO bloom.

DO NOT: draw the forearm or a hand; leave any flat gray template block in the picture; draw text, letters, numbers or logos; add a watermark; use gradients, glow, airbrush or soft shadows. Not pixel art: a clean illustration like the style bible.
```
확인할 것(받은 뒤): ① 1536x1024 ② 다섯 개가 각자 칸을 채우고 서로 안 닿음 ③ 팔·색 테두리·회색 칸·글자 없음 ④ 9A와 같은 그림체(외곽선 굵기, 그림자 한 단계) ⑤ 기업/골목 구분이 보임 ⑥ 빛 번짐 없음. 받으면 `python art/tools/build_attach.py` → 게임에서 확인.

### 8-39. 커스터마이징 부착물 · 작은 것 6개 (2026-11-27, 요청 전)

8-38과 같은 대화에서 이어 보내도 된다(그림체가 맞게 나왔다면). 새 대화면 8-38과 같은 첨부 (1)(2) + (3) `layouts/attach-guide-02.png`. 저장 `generated/9Z-attach-small-01.png`.
```
Same style and rules as before, new sheet. Canvas exactly 1536 x 1024 px, flat magenta #FF00FF background. Use the new TEMPLATE: six gray rounded blocks, each block = ONE part that fills its block. Top-down view, no perspective, no cast shadow on the background, parts do not touch each other.

PLACEMENT: blue frame = back of the hand (parts 1 and 2). White circles = the five fingertips (part 3 is ONE small cap; the game puts a copy on each fingertip). Orange frame = the front end of the side rail near the wrist (parts 4 to 6). Do NOT draw the arm, the hand or the frames.

THE SIX PARTS:
1. (block x 40-480, y 40-413) BACK-OF-HAND WORK LAMP, corporate: a compact square lamp housing on a small mounting plate, one flat pale-yellow lens, clean chrome, small teal accent.
2. (block x 540-980, y 40-413) BACK-OF-HAND BRACE, corporate: a reinforcing brace plate with two short struts, bolted, sturdy, clean chrome and brass bolts.
3. (block x 1120-1360, y 120-360) FINGERTIP LIGHT CAP, back-alley: a small round cap that slips over a robot fingertip, with a flat amber light band around it, a bit crude.
4. (block x 40-440, y 520-818) SIGNAL RECEIVER, back-alley: a small boxy receiver with a stubby antenna and a short loose wire, mismatched scavenged panels, worn tape.
5. (block x 568-968, y 520-818) CERTIFIED LINK CONNECTOR, corporate: a sleek rounded connector module with a brass-ringed port and a small teal status lamp, very tidy.
6. (block x 1096-1496, y 520-818) HEAT SINK FINS, corporate: a block of parallel cooling fins on a base plate, clean chrome.

Corporate = clean chrome with small teal accents (#3FA7B5). Back-alley = mismatched gray and dull red-brown plates, tape, rough edges. Lights are FLAT color, NO glow.
DO NOT: draw the arm or hand; leave gray template blocks; draw text, numbers or logos; watermark; gradients, glow, airbrush or soft shadows.
```
확인할 것: 8-38과 같음 + 손끝 캡이 작고 둥근지(다섯 손가락 끝에 복사해 얹는다).

**8-38·8-39 1차 결과(11-27, `generated/9Z-attach-long-01.png`, `9Z-attach-small-01.png`, 채팅 첨부본 복사): 적용(본인 판정 전).** 둘 다 1536x1024, 11개 모두 따로 떨어져 있고 글자·팔·색 테두리·회색 칸 없음, 9A와 같은 외곽선·크롬·그림자 한 단계, 기업(청록 줄)·골목(적갈색 판, 테이프, 안테나) 구분이 보임. 칸보다 크게 그린 것이 많아(긴 것은 폭 1,050~1,100) **`build_attach.py`를 "덩어리마다 가장 가까운 칸에 배정"으로 바꿈.** 분홍 네온관 색(249,41,195)이 원래 마젠타 판정(G<100)에 걸려 지워질 뻔해서 바탕 판정을 G<24로 좁힘(실제 바탕 G는 99%가 6 이하). 팔 위에서 레일 부착물이 작아 보여 레일 자리를 명판 아래로 길게(x 860~1420, y 636~704), 레일 끝 자리를 키움(690~860). 결과: `prototype/v3/attach/*.png` + `meta.js`.

### 8-40. 패치 방식 시험: 손끝 캡을 손 위에 직접 그려 받기 (2026-11-27, 채택)

**왜:** 본인 "지금 커스터마이징 넣으면 너무 이질적으로 따로 논다". 따로 그린 부착물을 축소해 얹으니 붙은 흔적이 없고, 각도가 다르고(손끝 캡이 옆에서 본 원통), 외곽선이 1px 남짓으로 얇아지고(축소 탓, 다른 LLM이 짚음), 색이 어둡고 푸르렀다. 다른 LLM 상담(본인이 받아 옴) 결과와 합쳐 "패치 방식"(팔 위에 그려 받고 바뀐 곳만 뽑기)을 시험했다.
**요청:** 첨부 `layouts/patch-hand-01.png`(닫힌 팔을 마젠타 바탕에 합성한 `layouts/arm-closed-magenta.png`에서 손 768x768을 1:1로 자름) + `generated/9A-arm-open-01.png`. 요청문은 채팅 답변과 같음(다섯 손끝에 캡, 위에서 본 시점, 손 크기·위치 그대로).
**결과(`generated/9Z-patch-cap-01.png`):** 1254x1254로 옴(요청 768). 손 전체를 다시 그렸지만 정렬하니 원본과 97.3% 겹침(배율 0.615, 이동 1~2px). 캡이 손가락마다 각도·굵기에 맞게 마디를 감싸고 나사·그림자·외곽선 굵기가 손과 같음. `art/tools/build_patch.py`(정렬 → 차이 마스크 ∩ 손끝 원 → 경계 부드럽게 → 바탕 가장자리 마젠타 걷기 → 밝기 보정)로 `prototype/v3/attach/cap.png`(팔 좌표 [16,300,353,461]) → 게임이 팔 좌표 그대로 얹음. **이 방식으로 나머지 부착물도 받는다.**

### 8-41~8-43. 부착물 패치 3장 — 보류(11-27)

본인 "커스터마이징에 확장성을 좀 늘릴 방법 없을까, 할 때마다 그림 뽑아야 하잖아" → 패치 방식은 그림이 부착물 수 × 팔 종류 수만큼 든다. 본인 "그 순서대로 진행해줘"로 **규격 장착부 방식**으로 바꾸고 이 세 장은 보류(장착부 방식이 그래도 따로 놀면 다시 쓴다). 요청문은 채팅 답변에 있다.

### 8-44. 규격 장착부 패치 (2026-11-27, 채택)

첨부 `layouts/arm-closed-magenta.png` + `generated/9Z-patch-cap-01.png`, 요청문은 채팅 답변과 같음(손등 소켓 판, 팔뚝 아래 홈 레일, 레일 끝 소켓 받침, 팔뚝 윗면 띠. 아무것도 달지 않은 빈 장착부). **결과 `generated/9Z-patch-mounts-01.png`: 1672x941 그대로, 정렬 겹침 98.9%(배율 1, 이동 0).** 네 곳 모두 공장에서 붙은 것처럼 나옴. `build_patch.py mounts ... "r:..."`(사각형 영역)로 `prototype/v3/attach/mounts.png`(팔 좌표 [446,295,944,394]). 부착 자리를 장착부 실측에 맞추고 레일은 8.5° 기울기를 따름. 기존 부착물 11개는 `build_attach.py`가 게임에서 보이는 크기로 미리 줄이고(외곽선이 축소로 얇아지던 문제), 외곽선 2px을 의수 남색으로 다시 그리고, 금속 색을 의수 크롬 기준색(140,142,155)에 맞추고, 렌즈·네온 채도를 25% 낮춘다. 확인은 `python art/tools/attach_preview.py` → `layouts/attach-preview.png`.

### 8-45. 하위 자리 부착물 3개 (2026-11-27 요청, 11-28 적용)

**배경(11-27, 본인 "그 순서대로 진행"):** 부착물 위에 다는 부착물(자리 안의 자리)을 넣었다. 유압 보조대 끝 소켓에 하중 센서, 방호판 위에 경광등 또는 돌기. 지금은 임시 도형으로 보인다. 받으면 `python art/tools/build_attach.py`가 `generated/9Z-attach-sub-01.png`를 설계도 `layouts/attach-guide-03.png`(칸 3개) 순서대로 잘라 크기·외곽선·색을 맞춘다. 확인은 `python art/tools/attach_preview.py`(조합 4).

요청문(**8-38·8-39를 받은 대화에서 이어 보내도 된다.** 새 대화면 첨부 먼저: (1) `generated/9A-arm-open-01.png`(그림체) (2) `generated/9Z-attach-long-01.png`(이 부품들이 올라갈 부착물: 2번 유압 보조대, 4번 방호판) (3) `layouts/attach-guide-03.png`(설계도). 저장 `generated/9Z-attach-sub-01.png`):
```
Do not search the web; generate the image directly.

Same style and rules as the previous add-on sheets, new sheet with THREE small parts. These parts mount ON TOP OF other add-ons, not on the arm itself.

I attach three pictures:
(1) "STYLE BIBLE": the cybernetic forearm. Match its style exactly: smooth faceted chrome in silver-lavender gray, one even thin dark navy outline (about 3 px), a few brass accents, near-black recesses, flat color with ONE hard-edged shadow tone, light from the upper left.
(2) "HOST PARTS": the earlier add-on sheet. Part 2 there is the hydraulic strut, part 4 is the armor plate. The new parts attach to those two. Do NOT redraw the strut or the plate.
(3) "TEMPLATE": three gray rounded blocks on magenta. Each gray block = ONE part. Each part fills its block (touches or nearly touches all four sides) and stays inside it.

FORMAT: canvas exactly 1536 x 1024 px (3:2), flat solid magenta #FF00FF background everywhere outside the parts. Top-down view, no perspective tilt. No cast shadow on the background. Parts must not touch each other.

THE THREE PARTS (left to right, one per gray block):
1. (block x 60-480, y 326-699) LOAD SENSOR, corporate make: a small compact sensor puck that screws onto the end socket of the hydraulic strut; a short threaded collar at its base, a brass ring, one tiny teal status lamp, very tidy.
2. (block x 560-980, y 366-658) WARNING BEACON, back-alley make: a squat rotating-beacon style lamp on a small clamp that grips the top edge of the armor plate; one flat amber dome, a strip of worn tape, a mismatched dull red-brown base plate.
3. (block x 1060-1480, y 366-658) INTIMIDATION SPIKES, back-alley make: a short bolted bar with three blunt conical studs in a row, scavenged gray metal, rough welds, one dull red-brown patch.

COLOR NOTES: corporate = clean chrome with small teal accents (#3FA7B5). Back-alley = mismatched gray and dull red-brown plates, tape, rough edges. Lamps are FLAT color with NO glow, NO halo, NO bloom.

DO NOT: draw the forearm, a hand, the strut or the plate; leave any flat gray template block; draw text, letters, numbers or logos; add a watermark; use gradients, glow, airbrush or soft shadows. Not pixel art: a clean illustration like the style bible.
```
확인할 것: ① 1536x1024 ② 세 개가 각자 칸을 채우고 서로 안 닿음 ③ 팔·보조대·방호판·회색 칸·글자 없음 ④ 9A와 같은 그림체 ⑤ 기업/골목 구분 ⑥ 빛 번짐 없음. 받으면 `build_attach.py` → `attach_preview.py`로 첫인상.

**결과(11-28, `generated/9Z-attach-sub-01.png`): 적용(본인 판정 전).** 1536x1024, 세 개 따로, 글자·회색 칸 없음, 9A와 같은 외곽선. 칸보다 작게 그렸지만 덩어리 배정이라 문제없음. 하중 센서는 보조대 끝 소켓에 맞게 들어감. 경광등·돌기가 방호판 위에 떠 보여 자리를 낮추고 그림 바닥을 방호판 윗면에 붙이게 함(`attach.js` 자리의 `anchor: 'bottom'`).

### 8-46. 시작 화면 셔터와 간판 (2026-11-29 요청, GPT)

**배경(11-29, 본인 "셔터가 올라가는 디자인은 좋은데 그림이 클로드가 만든건지 좀 애매함 / 그림 요청문을 줘서 새로 따오는게 좋아보임"):** 지금 시작 화면의 셔터와 간판은 CSS로 그린 임시 도형이다. 두 장을 따로 받는다. 셔터는 화면 전체를 덮었다가 반쯤, 다시 다 올라가고, 간판은 셔터에 붙어 같이 움직인다. 간판 글자("Repair Shop", "뒷골목 의체 수리점")는 그림에 넣지 않고 코드가 쓴다(생성 그림의 글자는 깨지기 쉽다).

**넣는 곳:** 셔터는 `prototype/v3/title-shutter.png`(가로 1920으로 늘리고 아래 1000px만 쓴다), 간판은 마젠타를 빼서 `prototype/v3/title-sign.png`. 코드는 `v3/title.css`의 `#title .sh`, `#title .sign`.

**(a) 셔터** — 새 대화. 첨부: `prototype/v3/shop.png`(그림체 기준, 가게 안 장면). 저장 `generated/10A-title-shutter-01.png`.
```
Do not search the web; generate the image directly.

I attach one picture: "STYLE BIBLE", the inside of a small cyberpunk repair shop at night from our game. Match its style exactly: clean illustration (not pixel art, not photo), one even dark navy outline, flat colors with one hard-edged shadow tone, dark navy and teal base with a few saturated neon accents.

Draw a CLOSED ROLLING METAL SHUTTER of the same shop, seen straight from the front, filling the WHOLE canvas edge to edge (no wall, no frame, no street visible).

FORMAT: exactly 1536 x 1024 px. Pure front view, no perspective, no tilt.

THE SHUTTER:
- Horizontal corrugated steel slats from top to bottom, all the same height (about 36 px each), dark blue-gray steel.
- At the very bottom (lowest 70 px): a heavier bottom bar with a worn rubber edge, a small pull handle in the exact center, and a padlock hasp a little to the right of the handle.
- Wear that tells a story: dents, a few rust streaks running down from the slat seams, scuffs near the bottom from people leaning on it, a strip of old gray tape, two or three faded spray-paint shapes (abstract blobs and arrows only).
- Two or three torn, BLANK paper flyers taped or stuck on the slats near the left and right edges (no writing on them).
- Keep the upper-middle area (x 380 to 1156, y 100 to 440) fairly clean and even, because a sign will be mounted there later.
- Night lighting: dim cool light from above, a faint cyan neon spill on the left edge and a faint magenta spill on the right edge. Flat color bands, no glow halos.

DO NOT: draw any text, letters, numbers, logos, symbols that look like writing, or a signboard; draw people, the street, the door frame or the building; use gradients, airbrush, blur, bloom, or photo texture; add a watermark.
```
확인할 것: ① 1536x1024 ② 가장자리까지 셔터만 ③ 맨 아래 손잡이 막대 ④ 가운데 위가 깨끗함 ⑤ 글자 없음(쪽지는 빈 종이) ⑥ shop.png와 같은 그림체.

**결과(11-29, `generated/10A-title-shutter-01.png`): 적용.** 1536x1024, 가장자리까지 셔터, 아래 가운데 손잡이와 오른쪽 자물쇠, 빈 전단 셋, 글자 없음. 양 끝 네온 빛이 요청보다 진하다(그대로 씀). 가로 1920으로 늘려 아래 1000px를 `prototype/v3/title-shutter.jpg`(품질 90)로. 메뉴 화면에서 셔터를 500px 올리면 손잡이·자물쇠가 보이므로 간판을 그 위로 올렸다(`#title.open .sign`).

**(b) 간판** — (a)와 같은 대화에서 이어 보내면 그림체가 맞는다. 저장 `generated/10A-title-sign-01.png`.
```
Do not search the web; generate the image directly.

Same style as the shutter you just drew. New picture: the shop's SIGNBOARD, alone, to be mounted on that shutter.

FORMAT: exactly 1536 x 1024 px, one perfectly flat solid magenta #FF00FF background everywhere outside the sign (no shadow on the background, no gradient, no checkerboard).

THE SIGN:
- A wide, slim, rectangular light-box sign, about 1300 px wide and 330 px tall, centered.
- An old, cheap metal box with rounded corners, bolted brackets at the top two corners, one cable running up out of the top edge to the top of the canvas.
- The FACE is EMPTY: a flat dark navy panel with nothing on it (our game writes the shop name there).
- A thin cyan neon tube runs around the inside edge of the face like a frame; one short section of the tube near the bottom right is dark (broken).
- A little rust at the bottom edge, a small sticker-shaped blank patch on the frame.
- Front view, no perspective.

DO NOT: draw any text, letters, numbers, logos or symbols on the sign or anywhere; draw the shutter or a wall behind it; add glow halos, bloom, blur or gradients (flat color only); add a watermark.
```
확인할 것: ① 1536x1024, 바깥이 순수 마젠타 ② 간판 면이 비어 있음 ③ 네온 틀 ④ 셔터와 같은 그림체 ⑤ 글자 없음.

**결과(11-29, `generated/10A-title-sign-01.png`): 적용.** 1536x1024 마젠타 바탕, 빈 앞면, 시안 네온 틀(오른쪽 아래 한 토막 꺼짐), 위 두 모서리 고정쇠, 왼쪽 위로 올라가는 케이블, 아래 테이프 조각. 글자 없음. `build_v3.py`의 `unmagenta`로 마젠타를 빼고 잘라 `prototype/v3/title-sign.png`(1432x710, 화면에는 1000x496). 앞면(네온 틀 안)은 화면 기준 x 40~961, y 271~444이고 그 안에 코드가 "Repair Shop"을 쓴다.

### 8-47. 손등 작업등 다시 (2026-12-02, 요청 전)

**왜:** 12-02 Claude 시험에서 손등 작업등(8-39의 1번)이 팔 위에서 노란 네모로만 보였다. 본인 "작업등 그림 다시 받게 요청문 줘". 원인: 판 전체를 평평한 노란 렌즈 하나가 차지해 등이라는 단서(반사판, 등 머리, 받침)가 없고, 게임 크기(약 109x98)로 줄이면 노란 사각형만 남는다.
**첨부:** (1) `generated/9A-arm-open-01.png`(그림체) (2) `generated/9Z-attach-small-01.png`(지금 시트, 1번이 바꿀 작업등). **저장:** `generated/9Z-attach-lamp-02.png`. 받으면 Claude가 `build_attach.py` 방식(마젠타 빼기 → 게임 크기로 줄이기 → 외곽선 2px 의수 남색 → 금속색 맞춤)으로 `prototype/v3/attach/lamp.png`를 바꾸고 `attach_preview.py`로 팔 위 첫인상을 확인한다.
```
Do not search the web; generate the image directly.

Redraw ONE add-on part for a cybernetic forearm. I attach two pictures:
(1) "STYLE BIBLE": the cybernetic forearm. Match its style exactly: smooth faceted chrome in silver-lavender gray, one even thin dark navy outline (about 3 px), a few brass accents, near-black recesses, flat color with ONE hard-edged shadow tone, light from the upper left.
(2) "OLD SHEET": part 1 there (top left, the square box with a flat yellow face) is the BACK-OF-HAND WORK LAMP I am replacing. It reads as a plain yellow square, not as a lamp. Do NOT copy it.

THE PART: BACK-OF-HAND WORK LAMP, corporate make. It mounts on a small square socket plate on the back of a robot hand, seen from directly above.
- A compact lamp HEAD on a short hinged bracket: the head is a rounded rectangle housing, slightly wider than tall, with a thick chrome bezel.
- Inside the bezel: a recessed faceted silver REFLECTOR with a row of three small round pale-yellow LED lenses in it (not one big yellow face). The yellow covers at most one quarter of the part.
- Behind the head: a few short cooling fins and the hinge knuckle with one brass pivot bolt.
- A small square mounting foot with four tiny bolts under the hinge, one thin teal accent stripe (#3FA7B5) on the housing, and a short cable that runs from the head into the foot.
- It must still read clearly as "a lamp" when shrunk to about 110 x 100 px: strong silhouette, big simple shapes, no fine clutter.

FORMAT: canvas exactly 1024 x 1024 px, flat solid magenta #FF00FF background everywhere outside the part. The part is centered and about 640 px wide, footprint roughly 1.1 : 1 (wide : tall). Top-down view, no perspective tilt. No cast shadow on the background.

Lamps are FLAT color with NO glow, NO halo, NO light beam, NO bloom.
DO NOT: draw the forearm or a hand; draw text, letters, numbers or logos; add a watermark; use gradients, glow, airbrush or soft shadows. Not pixel art: a clean illustration like the style bible.
```
확인할 것: ① 1024x1024, 바탕 전부 마젠타 ② 노란 부분이 4분의 1 이하, 반사판·LED 세 개·등 머리·받침이 보임 ③ 9A와 같은 외곽선·크롬·그림자 한 단계 ④ 빛 번짐·글자·손 없음 ⑤ 110x100으로 줄여도 등으로 읽힘(받으면 Claude가 줄여서 확인).


**8-47 결과(12-02, `generated/9Z-attach-lamp-02.png`): 불합격(비율).** 1254x1254, 바탕 순수 마젠타(G ≤ 13), 노랑 1.9%, LED 세 개·반사판·냉각핀·황동 볼트·청록 줄 있음, 빛 번짐 없음. 그러나 등 머리 → 핀 → 경첩 → 받침이 옆으로 늘어서 **2.34:1**(요청 1.1:1). 손등 자리(124x110)에 넣으면 110x50 띠가 된다. Claude가 등 머리만 잘라 쓰는 안을 냈으나 본인 "임의로 자르지말고 해당부분 요청문을 다시 줘" → 8-48. 디자인(LED 세 개, 반사판, 테두리)은 살린다.

### 8-48. 손등 작업등 다시 2: 칸 안에 (2026-12-02, 요청 전)

**바꾼 점:** 크기를 글로만 말해 비율이 틀어졌으므로 8-39처럼 회색 칸 설계도 `layouts/lamp-guide-01.png`(1024x1024, 칸 680x616 = 손등 자리 비율 1.1)를 붙인다. 위에서 보면 받침·경첩은 등 머리 **밑에 숨는다**고 못박고, 옆으로 늘어놓지 말라고 한다. 8-47 그림을 "디자인은 이대로"로 붙인다. 외곽선 색을 의수 남색으로 지정.
**첨부:** (1) `generated/9A-arm-open-01.png` (2) `generated/9Z-attach-lamp-02.png`(디자인 참고) (3) `layouts/lamp-guide-01.png`(칸). **저장:** `generated/9Z-attach-lamp-03.png`.
```
Do not search the web; generate the image directly.

Redraw ONE add-on part. I attach three pictures:
(1) "STYLE BIBLE": the cybernetic forearm. Match its style exactly: smooth faceted chrome in silver-lavender gray, one even thin dark NAVY outline (about 3 px, color close to #1B2230, not black), a few brass accents, near-black recesses, flat color with ONE hard-edged shadow tone, light from the upper left.
(2) "DESIGN": the work lamp you drew last time. Keep this design: the thick chrome bezel, the recessed faceted silver reflector, the row of three small round pale-yellow LED lenses, the thin teal stripe (#3FA7B5) on the top edge, the cooling fins, the brass pivot bolt. The only problem was the LAYOUT: lamp head, fins, hinge and mounting plate were laid out side by side, so the part became a long strip (about 2.3 : 1). That does not fit.
(3) "TEMPLATE": one gray rounded block on magenta. The whole part must fill this block (touch or nearly touch all four sides) and stay inside it. The block is 680 x 616 px, about 1.1 : 1.

THE PART: BACK-OF-HAND WORK LAMP, seen from DIRECTLY ABOVE, as it sits on the back of a robot hand.
- Seen from above, the mounting plate and the hinge are UNDERNEATH the lamp head and hidden by it. Do NOT draw them beside the head.
- The lamp head (bezel + reflector + three LEDs) fills most of the block, about 80 % of its width.
- The cooling fins show only as a short row of fins along ONE side edge of the head (the right side), inside the block.
- Only small hints of what is underneath may peek out: two corners of the mounting plate with one tiny bolt each, and the brass pivot bolt at one side. A short cable may curl out by at most 40 px, still inside the block.
- It must read as "a lamp" when shrunk to about 110 x 100 px: big simple shapes.

FORMAT: canvas exactly 1024 x 1024 px, flat solid magenta #FF00FF everywhere outside the part. Top-down view, no perspective tilt. No cast shadow on the background. Do not leave any of the gray template visible.

Lamps are FLAT color with NO glow, NO halo, NO light beam, NO bloom.
DO NOT: draw the forearm or a hand; lay the parts out side by side; draw text, letters, numbers or logos; add a watermark; use gradients, glow, airbrush or soft shadows. Not pixel art: a clean illustration like the style bible.
```
확인할 것: ① 1024x1024, 바탕 마젠타, 회색 칸 안 남음 ② **비율 1.0~1.25**, 칸을 채움 ③ 등 머리가 폭의 약 80%, 받침·경첩은 머리 밑(옆으로 안 늘어섬) ④ 8-47의 디자인(LED 셋, 반사판, 청록 줄) 유지 ⑤ 외곽선이 남색 쪽, 빛 번짐·글자·손 없음. 받으면 Claude가 숫자로 재고 팔 위에 달아 지금 것과 비교.

**8-48 결과(12-02, `generated/9Z-attach-lamp-03.png`): 채택(본인 "이대로 넣고").** 1254x1254 마젠타 바탕, 회색 칸 안 남음, 등 머리가 폭의 92%·받침은 네 귀퉁이 볼트만, LED 셋·반사판·청록 줄 유지, 노랑 3%. 비율은 1.49로 기준(1.0~1.25)을 넘음(오른쪽 핀·황동 볼트가 튀어나옴), 외곽선은 거의 검정(16,14,21). 자르지 않고 통째로 `build_attach.py`의 `finish`(손등 자리 크기로 줄이기, 바깥 외곽선 2px 의수 남색, 금속색 맞춤) → `prototype/v3/attach/lamp.png` 110x76. 팔 위에서 LED 세 개짜리 작업등으로 읽힘.

### 8-49. 유리 진열장 안을 부착물로 (2026-12-02, 취소: 본인 "그냥 진열장 그대로 두자")

**왜:** 12-02 Claude 시험에서 아래 유리 진열장 그림(쟁반 여섯: 의안 눈알, 손가락 둘, 귀, 칩 둘)이 게임과 따로 놀았다. 게임에 손가락·귀 부품은 없고, 진열장을 누르면 커스터마이징(부착물)이 열리는데 부착물은 그림에 없다. 본인 결정 "부착물 진열": **진열장 = 손님에게 파는 부착물, 서랍 = 안 보이는 부품 창고(장부).** 기능은 그대로 두고 그림만 바꾼다.
**방식:** 8-40 손끝 캡처럼 바탕 장면을 통째로 붙이고 진열장 쟁반 안만 바꿔 받는다. 받으면 Claude가 `build_patch.py` 방식(정렬 → 진열장 칸 안의 차이만 → 경계 부드럽게)으로 지금 `shop.png`에 쟁반 안만 옮긴다. 쟁반 배치: 왼쪽 넷 = 기업 규격품, 오른쪽 둘 = 뒷골목 물건(골목 부착물은 15일부터 들어오므로, 나중에 그 전에는 오른쪽 두 칸을 코드로 어떻게 보일지 정한다).
**첨부(새 ChatGPT 대화, 첨부 먼저):** (1) `generated/7A-shop-01.png`(바탕, 그대로 둘 장면) (2) `generated/9Z-attach-long-01.png` (3) `generated/9Z-attach-small-01.png` (4) `generated/9Z-attach-sub-01.png` (5) `generated/9Z-attach-lamp-03.png`(2~5는 부착물 디자인). **저장:** `generated/7A-shop-case-01.png`.
```
Do not search the web; generate the image directly.

I attach five pictures.
(1) "SHOP": a game background. Keep EVERYTHING in it exactly as it is (same size, camera, layout, colors, line style, flat magenta opening), EXCEPT the contents of the six trays inside the glass display case at the bottom.
(2)-(5) "ADD-ONS": add-on parts for cybernetic arms, drawn as separate pieces. These are the goods this shop sells. Copy their designs.

CHANGE ONLY THIS: empty the six trays (remove all the eyeballs, fingers, ears and chips) and lay these add-ons on them instead, small, lying flat, seen from the same angle as the trays, each one fully inside its tray:
- Tray 1 (far left): the back-of-hand WORK LAMP with three small LEDs (picture 5) and the back-of-hand BRACE plate.
- Tray 2: the long HYDRAULIC ASSIST strut and the plain slotted RAIL MOUNT, side by side.
- Tray 3: the curved ARMOR PLATE segment.
- Tray 4: the CERTIFIED LINK CONNECTOR, the block of HEAT SINK FINS and the small LOAD SENSOR.
- Tray 5: the scavenged RAIL FLOODLIGHT bar and three FINGERTIP LIGHT CAPS.
- Tray 6 (far right): the NEON TRIM strip (pink and cyan tubes), the WARNING BEACON, the boxy SIGNAL RECEIVER with its stubby antenna, and the SPIKES.
Trays 1-4 look tidy (clean chrome, teal accents). Trays 5-6 look rougher (rust-red plates, tape) but still neatly placed.
Keep the small blank price card on each tray, blank. Keep the glass, the shelves and the case frame unchanged.

Style: exactly the style of picture (1): one thin consistent line, flat colors, one hard shadow tone. Parts are small but readable by their shape. The neon tubes and lamps are flat colors: NO glow, NO light, NO reflections on the glass.
DO NOT: change or move anything outside the six trays; draw hands or a customer; draw text, letters, numbers or logos; add a watermark.
```
확인할 것: ① 크기·구도가 7A와 같음(진열장 밖은 겹쳐 보면 0~2px 차이) ② 쟁반 여섯에 눈알·손가락·귀·칩이 하나도 없음 ③ 부착물이 첨부 디자인으로 알아볼 만함(작업등 LED 셋, 유압 보조대 피스톤, 방호판 곡면, 네온 분홍·청록) ④ 왼쪽 넷 깔끔/오른쪽 둘 거침 ⑤ 빛 번짐·글자 없음, 가격표 빈 채로. 진열장 밖이 많이 바뀌어도 쟁반 안만 옮겨 쓰므로 괜찮지만, 쟁반 자리·원근이 바뀌면 다시 요청.
