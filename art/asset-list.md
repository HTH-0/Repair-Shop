# 필요한 그림 목록 v3 (2026-11-18 밤)

규격과 방식은 [art-spec.md](art-spec.md)(구조 A 사이버 전파사, 스타일 ② 리뉴 클레르, 4겹, 카메라 확대 전환). 요청문과 판정 기록은 [llm-request.md](llm-request.md) 8-19 이후. 그림은 본인이 ChatGPT로 뽑고, 받으면 `tools/measure.py`와 art-spec 7절 기준으로 판정한다. 원본(webp)은 본인 보관, 저장소에는 같은 그림을 PNG로 둔다.

## 순서와 상태

| 순서 | 그림 | 겹 | 상태 |
|---|---|---|---|
| 0 | 기준 화면 0F-03·04 | — | **끝(11-19).** 기준은 `0F-styleframe-04`(스타일·색·물건 자리). 케이블·얼굴·손은 각 겹에서(8-21) |
| 1 | 가게 겹: 손님·통로·일감·손·케이블을 뺀 통 이미지, 열린 앞면은 마젠타 | 3 | **합격(11-19)** `7A-shop-01`(8-21) |
| 2 | 가게 겹 상태: 링 조명 꺼짐 판 | 3 | 그림 대신 코드(빛을 굽지 않아서). 안쪽 분홍 네온도 코드 |
| 3 | 통로 겹: 사람 없는 맞은편 통로(넓게) + 지나가는 사람 몇 명 | 1 | **통로 합격(11-19)** `7B-aisle-01`(8-21). 지나가는 사람은 나중 |
| 4 | 일감 시험: 작업판 위 의수 하나 | 4 | **합격(11-19)** `7C-job-arm-02`(위에서 본 팔, 코드로 줄이고 세로 0.92배, 8-21) |
| 5 | 주인의 손(두 손, 테두리에 잘림) | 4 | 0F-03을 보고 쓸지 정함 |
| 6 | 작업 화면 가까운 그림: 분석기 화면, 진열장 칸, 작업판(수리 미니게임과 연결) | — | 카메라 전환 설계 뒤 |
| 7 | 손님: 통 인물 4명씩 한 줄 시트(조합식 접음, art-spec 5절) | 2 | **14명(11-19)** `8D-customers-01~03` + `04`에서 2명. `05`(01을 대신할 할머니·의사 등)는 받아 두었고 **판정 전** |
| 8 | 수리 v3 그림(부품 수치 체계, core 1-2-3a) | — | **크롬 팔 한 건 거의 끝(11-19)**: 일감 시트 `7D-jobs-01`, 열린 팔 `9A-arm-open-01`(확정), 빈 칸 `9A-arm-empty-01`, 부품·고장 `9B`, 작업판 `9C`, 측정기 `9D`·`9K`(선 없는 본체+탐침), 지침서 `9E`, 명판·포트 `9F`, 공구 `9G`, 두 번째 모델 `9H`, 쟁반·가격표 `9I`. **남은 것: 닫힌 팔 `9A-arm-closed-04`**(안내 그림 `layouts/cover-guide-01`로 요청, llm-request 8-23 끝). 그다음 나머지 일감 5개의 열린·닫힌·빈 칸 세 장씩 |

글자(간판, 가격표, POS, 번호판, 분석기, 판독등)는 그림에 넣지 않고 코드로.

## 남아 있는 그림

- `generated/0E-style-ligne.png`: 스타일 ② 기준
- `generated/0F-styleframe-02~04.png`: 구조·물건 기준. 지금 기준은 04
- `generated/7A-shop-01.png`: 가게 겹(3겹)
- `generated/7B-aisle-01.png`: 통로 겹(1겹)
- `generated/7C-job-arm-02.png`: 일감 시험(4겹)
- `layouts/structure-options.png`: 방 구조 후보 A~D 비교(기록)
- `generated/7D-jobs-01.png`: 일감 6개(위에서 본 크롬 팔·산업용 팔·손·접시 의안·카메라 의안·접속판)
- `generated/8D-customers-01~05.png`: 손님 시트
- `generated/9A~9K`: 수리 v3 재료(위 8번). `9A-arm-closed-01~03`은 덮개가 맞지 않아 기록으로만 둠
- `layouts/cover-guide-01.png`, `.txt`: 덮개 자리 안내 그림과 꼭짓점 좌표
- `processed/2A~3A`: 옛 수리 미니게임 그림(`prototype/repair-bench.html`, 수리 v3로 대체되어 기록)
- `game/img/`: 지금 게임이 쓰는 v2 픽셀 그림. v3 가게 겹이 들어가면 바꾼다.

## 폐기 기록 (2026-11-18, 본인: "이미지는 새로 다 뽑으면 된다")

톤앤매너 v2(art-spec 0절)로 바꾸면서 이미 안 쓰기로 정한 것을 지웠다. **커밋돼 있던 것은 정리 직전 커밋 `7dc9e87`에서 꺼낼 수 있다**(`git show 7dc9e87:<경로> > 파일`). 커밋 안 된 것은 `_private/art-archive/`로 옮겼다(이 컴퓨터에만 있음).

| 묶음 | 지운 것 | 이유 |
|---|---|---|
| v1 네온 UI | generated 1E-01·02, 1F, 1G, 1H, 1I, 1J, 1K, 2D와 processed의 조각 전부, `prototype/ui-assembly.html`, `prototype/ui-mockups.html` | 11-17 "테두리가 짜친다" → 시안 C(코드 UI). C는 본게임에 들어감 |
| 조합식 손님 | generated 4A, 4B-01~04, 4C, 4D, 4E, 1B 손님 2장, `art/final/`, 도구 `anchors.js` `anchors_parts.js` `build_final.js` `slice_sheets.js` `make_scene.js` `WindowTools.cs`, `prototype/customer-compose.html` `customer-data.js` `customer-lib.js` `scene-test.html` | 11-17 조합식 접음. 손님은 v2로 새로 뽑음 |
| 탈락한 1차 물건 | generated 1L-terminal-01, 4F-crt-01, 1M-slip-01, processed 1L-terminal, 4F-crt | 다시 뽑은 그림으로 교체 |
| 실패한 시험 | `palette-world-v1.png`, `tools/make_palette.py` (→ `_private/art-archive/`) | 전후 비교로 적용 안 함. 측정 기능은 `tools/measure.py`로 남김 |
| 옛 시연 | `prototype/window-v2.html`, `repair-demo.html`, `repair-demo-art.html` | 이후 판(`repair-demo-art2.html`, `repair-bench.html`)으로 대체 |
| ChatGPT 원본 webp | CRT 3차, 벨·녹음기 원본 (→ `_private/art-archive/`) | v2에서 다시 뽑음 |

**v2 그림을 넣은 뒤 지울 것(지금 게임이 씀):** 1A-shop-05, 1C-view-04, 1D-ledge-01, 1L-terminal-03, 1M-slip-02, 4F-crt-03, 4G-bell-recorder-01(processed 조각 포함), 0A-styleframe-03, `palette-neon-v1.png`, `palette-room-v1.png`, `layouts/shop-layout-A/B/C`, `game/img/`의 지금 그림.
**수리 장면을 v2로 다시 만들 때 정리:** processed 2A, 2B, 2C, 3A와 `prototype/ui/`, `repair-bench.html`, `repair-demo-art2.html`(손동작 규칙 원본).

## 폐기 기록 2 (2026-11-18 밤, 본인: 스타일 ②·구조 A로 바꾸며 "예전에 한 필요없는 것 정리")

정리 직전 커밋 `0150839`에서 꺼낼 수 있다(`git show 0150839:<경로> > 파일`). 커밋 안 된 원본 webp 15개는 `_private/art-archive/v2-originals/`로 옮겼다.
- v1 그림: generated 0A, 1A, 1C, 1D, 1L-03, 1M-02, 4F-03, 4G-bell-recorder와 processed 조각, `palette-neon-v1`, `palette-room-v1`, 배치 A·B·C(png·html)
- v2 그림: 0B-01·02a·02b, 5A-shell-01·02, 5B-* 13장, `layouts/shop-layout-v2.png`
- 구조·스타일 시안 중 고르지 않은 것: 0D-concept-A·A-02, 0E-style-flat·cel, 0F-styleframe-01, 복도 부스 구도 스케치(`layouts/shop-composition-v3*.png`)
- 도구: `build_world.py`(픽셀 월드 격자, v3용으로 새로 쓴다), `make_layout_v2.py`, `make_composition_v3.py`, `cutout.py`(Gemini 별 지우기)
