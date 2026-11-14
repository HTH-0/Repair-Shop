# 그림 생성 요청서 v3 (사이버펑크, 다른 LLM과 동료에게 넘기는 용)

패킷 의뢰 게임(사이버펑크, 이동 회선 가게)의 픽셀 아트를 다른 LLM으로 만들기 위한 요청서다. **시안 `../prototype/window-v2.html`의 화면을 그대로 만들 수 있도록 부품별로 나눴다.** 1절의 공통 지시문을 모든 요청 맨 앞에 붙이고, 3절 표의 항목을 하나씩 보낸다.

- 기준 문서: `../packet-game.md` (세계관은 2026-11-14에 사이버펑크로 확정, 중세 v2는 폐기)
- 상태: 2026-11-14 v3 초안. 해상도(2절)는 **제안값(미확정)**이다.
- v2(중세)에서 이어받은 것: 부품 단위 요청, 손님은 상반신 정면 한 장씩, "크게 받고 후처리로 줄임", 글자와 표는 그림에 넣지 않음.
- 바뀐 것: 세계관, 지시문, 소품과 UI의 재질(양피지와 목재 → 금속 패널과 네온), 도장 삭제, 보관함 4칸, 장비 슬롯 3칸, 서류 더미.
- **스타일 기준(본인 취향):** 픽셀 아트이고 "너무 실사이거나 서구 만화풍인 것"은 피한다. 아기자기까지는 필수 아님.

---

## 1. 공통 지시문 (모든 요청 맨 앞에 붙인다)

영어가 더 안정적으로 동작하는 도구가 많아 영어로 둔다.

```
You are making pixel art assets for a small indie game.

SETTING
A rainy neon cyberpunk megacity. The player is a retired hacker who runs a small mobile network-line shop out of a battered truck,
serving customers through a service window and checking suspicious network records (packets).

MOOD
Moody but friendly neon night. Dark steel blue and purple base, with warm amber lamp light and a few neon accents (pink, cyan).
Readable and clean, not gritty. No gore, no horror.
Stylized, simplified shapes, like a small indie pixel game. NOT realistic, NOT semi-realistic, NOT western comic or graphic-novel style.
Slightly rounded, simple character proportions.

PIXEL ART RULES
- Chunky, hand-made looking pixel art. Every art pixel is a clean solid square block of one flat color.
- No anti-aliasing, no blur, no gradients, no soft brushes, no noise, no photographic texture.
- Limited palette, about 24-32 colors in total, shared by all assets.
- 1-pixel dark outline (dark navy, not pure black) on characters and props.
- Light comes from the upper left, with neon glow drawn as flat blocks (no soft blur).
- No text, letters, numbers, logos, signatures or watermarks inside the image.
- Do not imitate any existing game, studio, artist or copyrighted character.

OUTPUT
- Design the art as if for the "design canvas" size given in each request (a small pixel grid).
  Render it at 4x: one art pixel = a 4x4 block of image pixels. Do not smooth the blocks.
  If you cannot output that size, use the closest size with the same aspect ratio.
- Sprites and props: transparent background. If transparency is not possible, use one flat solid magenta (#FF00FF) background with no shadows on it.
- Keep the same style, palette, pixel block size and light direction as the reference image if one is attached.
```

**한국어 요약:** 비 오는 네온 사이버펑크 도시. 은퇴한 해커가 낡은 트럭으로 이동 회선 가게를 하며 창구로 손님을 받고 의심스러운 네트워크 기록(패킷)을 살핀다. 어두운 남색과 보라 바탕에 따뜻한 호박색 조명과 분홍·청록 네온. 읽기 쉽고 깔끔하게. **실사, 반실사, 서구 만화풍 금지**, 단순하고 약간 둥근 비율. 각 점은 단색 블록, 흐림·그라데이션 없음, 24~32색 공통 팔레트, 진한 남색 1픽셀 외곽선, 왼쪽 위 빛, 그림 안에 글자 없음. 디자인 캔버스 크기로 설계하고 4배로 출력. 부품은 투명 배경(안 되면 단색 마젠타).

### 참고 그림을 붙일 때 (라이선스 주의)

| 붙여도 됨 | 붙이면 안 됨 |
|---|---|
| 이 요청서로 만든 우리 그림(특히 기준 장면) | `../reference/`의 다른 게임 스크린샷 |
| `examples/chosen-faces-sheet.png` (손님 외형 예시, Loregret CC0 원본을 키운 것) | Craftpix 에셋(`raw/scrolling-city/`, `raw/townspeople/`): **AI 학습·입력 사용 금지** |
| 시안 화면 캡처(`../prototype/window-v2.html`을 연 모습): 위치와 비율 설명용 | 라이선스를 모르는 그림 |

---

## 2. 화면 구성과 크기 (시안 v2 기준)

시안은 화면을 **16:9 비율의 백분율**로 배치했다. 아래 픽셀 값은 **디자인 캔버스 480 x 270**을 가정한 환산이다(제안값, 미확정). 해상도를 바꾸면 비율 그대로 곱해서 다시 쓴다. 대안은 320 x 180(2/3를 곱함).

| 부품 | 위치 (x, y) | 크기 (가로 x 세로) | 비고 |
|---|---|---|---|
| 방 배경 전체 | 0, 0 | 480 x 270 | 트럭 안 벽, 천장 배관과 조명 띠. 소품은 비워 둠 |
| 천장 띠 | 0, 0 | 480 x 26 | 형광 조명 튜브 3개 (x 48 / 235 / 422) |
| 전광판(날짜, 할부금) | 12, 31 | 96 x 38 | 글자는 코드가 씀 |
| 소지금 표시 | 12, 74 | 58 x 26 | 붉은 LED. 글자는 코드가 씀 |
| 벽 장식(네온 지도 포스터) | 12, 103 | 96 x 60 | 장식 |
| **창 프레임** | 132, 31 | 216 x 137 | 안쪽 풍경은 별도 그림 (약 204 x 125) |
| **손님 상반신** | 창 안쪽 가운데, 아래 맞춤 | **96 x 96** | 정면, 아래가 카운터에 가려짐 |
| 진열장(판매 회선, 자격패) | 372, 31 | 96 x 106 | 판매하는 회선 3종과 자격패가 놓임 |
| 카운터 | 0, 173 | 480 x 34 | 윗면은 밝게, 앞 모서리는 어둡게 |
| 카운터 위 패킷 카드 | 216, 177 | 26 x 17 | 손님이 내민 데이터 칩 |
| 서류 더미(분석 수첩) | 336, 171 | 48 x 27 | 클립보드와 종이 |
| 소형 램프(장식) | 144, 168 | 7 x 15 | 조명은 코드로 깜빡임 |
| 보수 동전 | 278, 182 | 24 x 14 | 의뢰를 마치면 놓임 |
| **내 쪽(마차 안) 판** | 0, 206 | 480 x 64 | 카운터 아래 어두운 금속판 |
| 의뢰 보관함(칸 4개) | 29, 221 | 202 x 38 | 분홍/적색 테두리, 한 칸 약 47 x 31 |
| 장비 슬롯(3개) | 259, 221 | 192 x 38 | 청록 테두리, 첫 칸에 분석 단말 |
| 분석 창 | 중앙 | 약 355 x 240 | 제목 줄 + 패널 본문. 9-slice로 늘림 |
| 말풍선 | 창 오른쪽 | 가변 | 9-slice, 꼬리 포함 |

시안의 손님은 창 높이의 약 62%이고 머리는 몸 위쪽에 작게 있다(본인이 이 크기와 얼굴 비율이 괜찮다고 함).

---

## 3. 요청 목록 (순서대로)

각 요청은 이 형식이다.

```
[공통 지시문]
Design canvas: WxH. Render at 4x (blocks of 4x4 pixels).
[항목 설명]
[기준 장면 이미지를 첨부할 수 있으면 첨부]
```

### 1단계: 기준 장면 (먼저 이 세 가지를 만들어 겹쳐 본다)

**1-A. 방 배경** (480x270, 투명 필요 없음)

```
Design canvas: 480x270. Render at 4x.
The inside of a small battered truck turned into a network-line shop, seen from the front, like a shop counter view.
- Top: a dark ceiling with exposed pipes and three horizontal fluorescent tube lights (warm white).
- Walls: dark steel-blue riveted metal wall panels with a few cables, simple, low detail, so props can be placed on top later.
- A large empty rectangular window opening in the upper center (216x137 design pixels, at x 132, y 31), showing flat magenta #FF00FF inside the opening, with a thick metal frame.
- A service counter across the full width starting at y 173, 34 design pixels tall: a lighter top surface and a darker front edge.
- Below the counter: a darker metal lower area (the owner's side of the truck), low detail.
No props, no characters, no text.
```

**1-B. 손님 상반신 1명** (96x96, 투명) — 외형은 4절의 1번(옥수수 노점 아저씨)으로 시작

```
Design canvas: 96x96. Render at 4x. Transparent background.
Front view bust (head and shoulders), facing the viewer, centered. The bottom edge is cut flat (the counter hides it).
Small head: the head is about one quarter of the total height, shoulders wide.
Customer: [4절에서 고른 한 줄 설명]
Friendly neutral expression. Same palette as the reference.
```

**1-C. 창밖 풍경 1곳** (204x125)

```
Design canvas: 204x125. Render at 4x.
A view seen through a truck window: a neon night market street. Food stalls with glowing signs (no readable text), hanging cables, rain streaks as flat dashes, tall dark buildings with lit windows far behind, purple-blue night sky.
Keep the middle-lower area calm and low in detail so that a character in front stands out.
```

**확인:** 1-A에 1-C와 1-B를 겹쳐 시안(`window-v2.html`)처럼 놓아 본 뒤 6절 기준으로 판단한다. 한 세트로 보이면 이 그림을 기준 장면으로 삼고, 이후 모든 요청에 같이 붙인다.

### 2단계: 장소와 손님

| 그림 | 크기 | 설명 |
|---|---|---|
| 창밖: 공사장 | 204x125 | construction site at night, cranes, scaffolding, floodlights, dust |
| 창밖: 대학가 | 204x125 | campus street, students (tiny silhouettes), cafes with neon, bike racks |
| 창밖: 기업 빌딩 앞 | 204x125 | glass corporate tower entrance, security cameras (simple shapes), cold white-blue light |
| 손님 상반신 14명 | 각 96x96 | 4절 표의 외형 설명. 한 명씩 요청 |
| (선택) 표정 | 각 96x96 | 손님별 worried / angry 변형. 처음에는 평소 표정만 |

### 3단계: 소품 (모두 투명)

| 그림 | 크기 | 설명 |
|---|---|---|
| 전광판 | 96x38 | dark wall-mounted display board with a thin neon rim, empty screen (text is drawn by code) |
| 소지금 표시 | 58x26 | small dark panel with a red LED style empty window |
| 벽 장식: 네온 지도 포스터 | 96x60 | pinned city map poster with a few neon route lines, no text |
| 진열장 | 96x106 | wall display cabinet with a dark metal frame and glass front, empty shelves, a small rack at the top for badges |
| 판매 회선 3종 (진열장 안) | 각 약 16x11 | small network line modules: basic (gray), fast (cyan glow), anonymous (pink glow) |
| 자격패 | 각 약 14x10 | small badge plaques with a star or gear symbol, no text |
| 패킷 카드 | 26x17 | small data chip card with gold contact pins, glowing edge |
| 서류 더미 | 48x27 | clipboard on top of stacked papers, one red tab, no readable text |
| 소형 램프 | 7x15 | small desk lamp with an amber glow (flicker drawn by code) |
| 동전 더미 | 24x14 | few round coins stacked, golden |
| 내 쪽 판 | 480x64 | dark metal panel with rivets, low detail (a surface for slots) |
| 보관함 한 칸 | 47x31 | dark metal slot with a pink-red rim, plus a variant with a data chip inside |
| 보관함 테두리 | 202x38 | pink-red metal frame around four slots, inside empty |
| 장비 슬롯 한 칸 | 63x31 | dark slot with a cyan rim, plus a locked variant with a small padlock |
| 분석 단말 | 28x28 | small handheld terminal with a cyan screen, for the first equipment slot |
| 조명 튜브 | 48x5 | fluorescent tube light with a glow |

### 4단계: UI 부품 (모두 투명, 9-slice로 늘려 쓸 수 있게 모서리와 변을 분리)

| 그림 | 크기 | 설명 |
|---|---|---|
| 패널 | 48x48 | pale gray-beige panel with dark navy rim and slightly rounded corners, stretchable edges |
| 창 제목 줄 | 48x14 | dark metal title bar with a small close button area, a thin neon line |
| 버튼 | 각 32x12 | normal / pressed / disabled, pink or amber neon rim |
| 말풍선 | 48x32 | cream speech bubble with a dark outline and a small tail on the left |
| 체크 표시 | 12x12 | checked / unchecked box, simple |

### 5단계: 기타

| 그림 | 크기 | 설명 |
|---|---|---|
| 도시 지도(장소 고르기) | 480x270 | top-down neon city map: night market, construction site, campus, corporate district, a few EMPTY regions for future places. No text |
| 아이콘 | 각 16x16 | packet normal / suspicious (odd glow) / sealed / damaged |
| 보스 손님 | 96x96 | 4절 14번 참고 |

### AI로 만들지 않는 것

| 항목 | 방법 |
|---|---|
| 한글 글자와 표 | 공개 한글 픽셀 폰트(예: Galmuri, 둥근모꼴), 코드로 표시. 사용 조건 직접 확인 |
| 패킷 표(No., Time, Source …) | 코드로 그림. 실제 패킷 형식 그대로 |
| 네온 깜빡임, 램프 흔들림, 비, LED 점멸 | 코드로 처리 |
| 걷기 동작 | 쓰지 않음(상반신 정면으로 서 있음) |

---

## 4. 손님 외형 (세계관 v1 기준, 2026-11-14 개정)

얼굴과 머리는 본인이 이전에 고른 15명을 그대로 쓴다. 이미지: `examples/chosen-faces-sheet.png`(원본 14x14, 10배 확대, Loregret CC0), 카드 보기: `../prototype/chosen-faces.html`. 여기에 세계관(packet-game.md 2-21)에 맞춰 **어느 회선을 쓰는 사람인지**와 **파츠**를 더했다. 역할 배정과 영어 설명은 Claude가 쓴 초안이라 본인이 고친다.

### 계층별 겉모습 규칙 (손님 요청마다 해당 줄을 같이 붙인다)

사이버펑크 2077의 "계층마다 겉모습 양식이 다르다"는 방법만 참고했다. 이름과 그림은 가져오지 않는다.

| 계층 | 한국어 | 붙일 문장 |
|---|---|---|
| 뒷골목 (실용) | 낡고 덧댄 파츠, 맞지 않는 부품, 테이프와 전선 | Back-alley network user: worn, patched cybernetic parts, mismatched pieces, exposed wires and tape, scratched paint, practical clothes. |
| 뒷골목 (화려) | 싸지만 튀게 꾸민 파츠, 싸구려 네온 | Back-alley network user who shows off: cheap but flashy implants with bright pink or green neon glow, loud colors. |
| 기업망 (일반) | 매끈한 규격품, 차가운 흰색과 회색, 얇은 시안 빛 | Corporate network user: sleek standard-issue implants, clean white-gray casing, thin cyan light line, neat clothes. |
| 부유층 | 파츠를 숨기거나 고급 소재로 감춤, 금색 포인트 | Wealthy corporate user: implants hidden under skin-tone covers or luxury materials, small gold accents, expensive clothes. |

### 손님 표

| # | 손님 (가칭) | 얼굴 (이전 이름) | 회선 / 계층 | 파츠 | 외형 한 줄 (요청에 붙임) |
|---|---|---|---|---|---|
| 1 | 노점 상인 | 옥수수 노점 아저씨 | 뒷골목 (실용) | 결제 스캐너가 달린 싸구려 의안 | middle-aged street vendor, short brown hair, thick brown beard, green scarf, dark red-brown jacket, friendly; one cheap patched cybernetic eye with a small scanner lens |
| 2 | 배달 라이더 | 배달 라이더 | 기업망 (일반) | 길 안내 의안 | young courier, olive-gray hooded jacket with magenta lining, delivery bag strap; one sleek white cybernetic eye with a thin cyan line |
| 3 | 클럽 댄서 | 호객꾼 | 뒷골목 (화려) | 피부 아래 조명 임플란트 | lavender-pink spiky hair with small studs, sleeveless blue-gray vest, lively; glowing pink light implants on the cheekbones and collarbone |
| 4 | 대학생 | 동네 학생 | 뒷골목 (실용) | 직접 단 청각 임플란트 | long olive-brown hair, lavender-purple hoodie, youthful; a small DIY ear implant with a taped wire |
| 5 | 부두 노동자 | 취객 | 뒷골목 (실용) | 산업용 의수 (어깨까지 보임) | long messy dark-brown hair and beard, rough brown clothes, tired; heavy industrial cybernetic shoulder and arm with scratched yellow paint |
| 6 | 은퇴 용병 | 옛 동료 | 뒷골목 (실용) | 구형 군용 의수 | gray-brown full beard, hooded dark-gray coat with pale blue edge, wistful; an old olive-drab military cybernetic arm, worn and dented |
| 7 | 기업 말단 직원 | 우산 쓴 회사원 | 기업망 (일반), 뒷골목에 몰래 옴 | 업무용 의안 | gray hair, neat gray jacket with white shirt, serious, tidy, slightly nervous; sleek white-gray eye implant |
| 8 | 무면허 정비사 | 수리공 | 뒷골목 (실용) | 직접 개조한 손과 턱 파츠 | orange-brown hair and beard, brown work jacket, goggles on forehead; mismatched custom cybernetic jaw plate |
| 9 | 잠복 수사관 | 떡꼬치 노점 사장 | 기업망 (일반), 평범하게 위장 | 평범한 의안 | auburn hair, dark coat, light blue shirt collar, small yellow hair clip, ordinary and polite; one plain standard cybernetic eye |
| 10 | 도망친 연구원 | 피난민 가족 | 직접 연결 | 머리띠로 가린 관자놀이 접속 단자 | brown hair with a purple headband, light mint shawl, tired but kind; a small neural port at the temple partly hidden by the headband |
| 11 | 노인 | 구호소 관리인 | 기업망 (일반) | 의안과 보청기 | bald older man with ruddy red complexion, pale teal collar, calm; a white hearing implant behind the ear |
| 12 | **부품 상인** (2일마다 옴) | 브로커 | 뒷골목, 기업 물건도 몰래 다룸 | 금도금 손가락 파츠 | red-bearded man in a wide-brim dark hat, white shirt with a red tie, smug merchant smile; gold-plated cybernetic fingers; a small case of parts on his shoulder strap |
| 13 | 부유층 손님 | 클럽 매니저 | 부유층 | 피부색 덮개로 숨긴 파츠 | blond hair, dark navy expensive clothing, confident, impatient; implants hidden under skin-tone covers with a thin gold seam |
| 14 | 마스크 쓴 손님 | 두건 쓴 해커 | 뒷골목 (화려) | LED 마스크 | dark hood with blue-gray highlights, lower face covered by a cheap mask with small green LEDs, sly |
| 15 | 후드 쓴 손님 | 모자 깊이 쓴 사내 | 뒷골목 (실용) | 낡은 목 접속 단자 | yellow-tipped deep hood, dark coat, gray scarf, orange stubble, suspicious but not scary; an old worn port on the neck |
| (16) | 배달 로봇 | 새로 필요 | 기업망 | 로봇 | 1차에서는 빼는 것을 권함 |

- "보스 후보", "옛 동료"는 적 세력을 미리 만들지 않기로 해서(packet-game-core.md 1-3) 역할을 바꿨다.
- 진상은 따로 정한 인물이 아니라 일반 손님에게 붙는 성격이라서(core 1-2-5) 진상 전용 얼굴을 두지 않는다. 진상일 때는 표정 변형(angry)만 쓴다.
- 부품 그림(의안 2종, 의수 4종, 각 2등급, core 1-2-2)은 아직 요청 목록에 없다. 기준 장면이 확정된 뒤 3단계 소품에 추가한다.
- 처음 만들 때는 **1번(노점 상인) 하나**로 기준 장면을 확인하고, 나머지는 기준이 확정된 뒤 만든다.

---

## 5. 후처리 (받은 그림을 게임에 쓸 수 있게 만드는 순서)

AI가 만든 픽셀 아트는 보통 진짜 픽셀 격자가 아니다(점 크기가 들쭉날쭉하고 경계가 흐리다). 그래서 아래를 거친다. **본인이 손으로 하지 않고, 받은 PNG를 폴더에 넣으면 제가 스크립트로 처리한다(첫 그림으로 시험한 뒤 확정).**

1. 배경 제거(마젠타 → 투명)를 **원본 크기에서 먼저** 한다.
2. 격자 정리: 점 크기를 감지해 진짜 격자에 맞춘다(Proper Pixel Art, Pixel Snapper 등).
3. 디자인 캔버스 크기(예: 96x96)로 줄인다.
4. **공통 팔레트 하나로 색을 맞춘다**(24~32색). 줄인 뒤에 다시 맞추지 않으면 새 색이 생긴다.
5. 투명 PNG로 저장. 파일 이름은 `부품-이름-번호.png`.
6. 어색한 곳이 남으면 그때만 Aseprite로 손질.

공통 팔레트는 첫 기준 장면에서 쓰인 색을 뽑아 정하거나, 공개 팔레트(Lospec)에서 하나 골라 고정한다. 팔레트 사용 조건은 확인한다.

---

## 6. 확인 기준 (그림을 받을 때마다)

1. 점이 격자에 맞는가 (흐린 점, 반쪽 점이 없는가)
2. 점 크기가 다른 그림과 같은가
3. 색이 팔레트 안에 있는가 (갑자기 새 색이 늘지 않았는가)
4. 손님이 배경에 묻히지 않는가 (어두운 배경에서 특히)
5. 분석 창과 표의 글자를 방해하지 않을 만큼 단순한가 (UI, 소품)
6. **실사나 서구 만화풍처럼 보이지 않는가** (단순한 픽셀 스타일인가)
7. 그림 안에 글자나 로고가 없는가
8. 시안에 놓았을 때 크기와 위치가 맞는가

---

## 7. 생성 기록 (공개할 때 AI 사용을 밝히는 근거)

| 날짜 | 도구(모델 이름) | 요청 단계 | 프롬프트 요지 / 바꾼 점 | 결과 파일 | 채택 | 메모 |
|---|---|---|---|---|---|---|
| | | | | | | |

결과 파일은 `generated/`에 `단계-이름-번호.png`로 저장한다(예: `1A-room-03.png`). 후처리를 거친 최종본은 `final/`에 둔다. 채택한 것만 다음 단계 참고로 쓴다.
