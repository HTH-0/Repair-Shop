# 에셋 출처와 라이선스 (패킷 의뢰 게임 시안용)

> 2026-11-13부터 그림은 다른 LLM으로 생성한다. 요청서와 생성 기록은 [llm-request.md](llm-request.md)에 있다. 아래 에셋은 참고와 시안용이다.

시안(`../prototype/`)에서 쓰거나 후보로 받은 그림의 출처 기록이다. **게임을 공개하기 전에 이 표를 다시 확인하고 `../reference/`(다른 게임 스크린샷)를 지운다.**

## 저장소에 있는 것

| 폴더 | 출처 | 라이선스 | 상태 |
|---|---|---|---|
| `raw/loregret-portraits/` | itch.io, Loregret, Pixel-Art Portrait Pack (14x14, 100장) | CC0 (페이지 표기) | A안 시안에서 사용 중. 점이 커서 교체 예정 |
| `raw/cobralad-portraits/` | OpenGameArt, CobraLad, 32x32 Fantasy portrait set (14장) | **CC BY 3.0 (출처 표기 필요)** | 중세 후보 (말풍선 옆 초상화) |
| `raw/arcanum/` | OpenGameArt, Idylwild, Arcanum (32x32 소품 50개, 손으로 찍음) | CC0 | 중세 후보 (전서, 수정구, 룬석) |
| `raw/parchment-gui/` | OpenGameArt, zwonky, Parchment GUI (16x16) | CC0 | 중세 후보 (양피지 틀, 버튼) |

## 저장소에 올리지 않는 것 (.gitignore)

Craftpix 무료 라이선스: 상업 이용 가능, 수정 가능, 출처 표기 불필요. **원본 파일 배포 금지, AI 학습에 사용 금지.** 다른 컴퓨터에서는 아래 주소에서 다시 받는다(가격 자유 창에서 "No thanks, just take me to the downloads").

| 로컬 폴더 | 받는 곳 |
|---|---|
| `raw/scrolling-city/` | https://free-game-assets.itch.io/free-scrolling-city-backgrounds-pixel-art (A안 시안의 배경 `prototype/assets/bg1,bg3,bg5.png`는 이 팩의 `1 Backgrounds/1·3·5/Night` 5겹을 합친 것) |
| `raw/townspeople/` | https://free-game-assets.itch.io/free-townspeople-cyberpunk-pixel-art (걷는 구도 참고용) |

배경 3장이 없으면 시안은 코드로 그린 배경으로 대신 표시한다.

## 쓰지 않기로 하고 지운 것 (11-11)

| 이름 | 이유 |
|---|---|
| Cyberpunk Portraits (Hyptosis, CC0) | 비스듬한 시점, 얼굴이 큼 |
| Warped City (ansimuz, CC0) | 세부가 많아 인물이 묻힘 |
| Fantasy NPC Portraits (GameSpriteHub) | AI 생성으로 보임, 페이지와 동봉 README의 라이선스 설명이 다름, 3장뿐 |

## 아직 확인하지 않은 후보 (검색 결과만)

걷는 중세 손님: Lexlom 32 character pack(itch.io, 공공 도메인 표기), Medieval Citizens(OpenGameArt, CC0, 샘플은 아래 방향만). 배경: GothicVania Town(OpenGameArt, ansimuz, CC0). UI: Medieval Game Button Pack(OpenGameArt, pzUH, CC0). 소품: Medieval Market(Sloppy Joe Studios, CC0, 최소 $1). 자세한 내용은 `../packet-game.md` 2-19.
