# 相性編 ISFP♂×ISFP♀ — 日本語版 (woong_if #10) 「ISFP彼氏×ISFP彼女のカップルなら？」

한국판 대본 v2.4(프로젝트 `대본/[초안] ISFP×ISFP 궁합편.md`) 기반. 한국판 코드가 저장소에 없어 #9(`../jp-ep10-entp-infp`) 틀·deco.js로 새로 만든 판(62.2초, 장면 7개, BGM 없음). 대본·역번역·현지화 메모·일본어 검토·캡션은 `script_ja.md`.

- 캐릭터: 궁합편 표준(bigEyes, 여자 몸 0.8배·머리 1.4배). 여자 = 검정 턱선 단발 + 민트/흰 핀, 민트 가디건 + 연청 치마 / 남자 = 갈색 곱슬, 민트 후드 + 목 헤드폰. 노년 = 흰머리(할머니 쪽머리 + 민트 비녀), 둥근 안경, 바랜 민트 가디건
- 일본 문화 반영: 노래방 프런트 인터폰 「延長されますか？」, 편의점·전봇대·자판기, 「冒険家」(ISFP 일본 별명), 집 안은 양말, 노년 장면은 다다미방 こたつ + みかん
- 순서: `python3 build_voice.py`(raw/nar.mp3 → audio/v*.mp3·voice.json·capt.json, capt를 top.js CAPT에 넣음) → `bash build.sh` → `python3 shot.py 0:1.5,...` → `python3 render.py 0,3,5` & `PORT=8149 python3 render.py 2,1,4,6` → `python3 mix.py` → `woongif_JP_010_ISFPxISFP.mp4` · 검사 `python3 check_audio.py woongif_JP_010_ISFPxISFP.mp4`, `python3 wrapcheck.py`(자막 줄 넘침) · 커버 `python3 thumb.py` → `thumb_ISFPxISFP_JP.jpg`
