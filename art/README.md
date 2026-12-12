# 그림

그림은 본인이 GPT(웹)로 뽑고, Claude는 요청문을 쓰고 받은 그림을 처리해 게임에 넣는다. 그림이 이상하면 코드로 덮지 말고 다시 뽑는다. 지난 요청문과 그림 기록은 [../archive/art/](../archive/art/)에 있다.

## 폴더

| 폴더 | 내용 |
|---|---|
| `generated/` | 게임에 쓰는 그림의 원본(받은 그대로) |
| `processed/` | 원본을 자르고 합친 중간 결과(도구가 다시 씀) |
| `layouts/` | 도구가 읽거나 만드는 그림(장착부 바탕, 패치 바탕, 부착물 미리보기) |
| `tools/` | 원본 → `prototype/v3/`로 만드는 도구 |

## 그림체

- **기준 그림(style bible): `generated/9A-arm-open-01.png`(열린 의수).** 새 요청에는 이 그림을 붙인다.
- 같은 굵기의 가는 남색 외곽선 하나(순검정 아님), 평평한 색 + 딱 끊기는 그림자 한 단계, 빛은 왼쪽 위에서. 그러데이션·광택·번지는 빛·에어브러시 금지.
- 글자·숫자·로고는 그림에 넣지 않는다. 간판, 가격표, 화면 속 글자는 코드로 얹는다.
- 화면은 1920x1080 기준이고 4겹이다: 통로(`7B`) → 손님(`8D`, 통 인물) → 가게(`7A`, 열린 앞면은 비움) → 작업판 위 물건과 코드로 그리는 빛·글자.

## 요청문 쓰는 법

- 영어로 쓰고, 맨 앞에 `Do not search the web; generate the image directly.`
- 첨부를 먼저 설명한다(기준 그림, 디자인 참고, 칸 설계도). 따로 쓸 물건은 **마젠타 #FF00FF 바탕**, 크기와 비율은 글보다 회색 칸 설계도로 준다(`tools/make_attach_guide.py`).
- 끝에 DO NOT 줄: 글자, 로고, 워터마크, 그러데이션, 빛 번짐, 픽셀 아트.
- 요청마다 저장 이름(`generated/번호-이름-번호.png`)과 받았을 때 확인할 것을 함께 적는다. 받으면 Claude가 숫자로 재고(`tools/measure.py`) 게임 화면에 얹어 비교한다.

## 처리

| 도구 | 하는 일 |
|---|---|
| `build_v3.py` | 가게·통로·작업판 물건(`7A`~`7C`) → 메인 화면 재료 |
| `build_repair_v3.py`, `build_eye_cover.py`, `build_eye_open.py` | 의수·의안(`9A`~`9P`) → 수리 화면 재료 |
| `build_attach.py`, `build_patch.py`, `attach_preview.py` | 부착물(`9Z`) → 커스터마이징 재료, 미리보기 |
| `build_desk_parts.py`, `build_analyzer_frame.py` | 노트북·클립보드(`9X`, `9Y`) → 분석 화면 |
| `make_job_eye.py`, `cutout_ui.py` | 작업판 의안, 마젠타 시트 자르기 |
| `measure.py` | 그림 판정용 측정 |

필요한 Python 패키지: `pillow numpy opencv-python-headless scipy`.

## 출처와 공개

- 게임 그림은 모두 GPT·Gemini로 생성한 뒤 골라 처리한 것이다. 공개할 때 이것을 밝힌다.
- 다른 게임 스크린샷, 출처를 모르는 그림, AI 학습 금지 조건이 있는 에셋은 저장소에 두지 않고 요청에도 붙이지 않는다(`_private/`에만).
