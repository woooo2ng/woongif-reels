# [EN] What if an ISFP and an ISFP were a couple? (woong.if.en #34)

한국판 궁합편 ISFP♂×ISFP♀(한국 조회수 21위, 약 19.2만) — 한국판 코드는 저장소에 없고 일본판 `../jp-cp-isfp-isfp`(한국 대본 v2.4 기반)의 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어판. 약 67.7초, 장면 7개, BGM 없음.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow Tc38bnjDNbW5vP5BFNpz, 499크레딧, generations_count 1). Scribe 전사(0크레딧) = 대본과 일치. 단어 시각으로 장면별로 자름(`build_voice.py`, `-ss`/`-t`는 `-i` 앞, 클립 -20dB 정규화, 배속 없음) → `audio/v1~v7.mp3`, `voice.json`, `capt.json`. 원본 `raw/nar.mp3`.
- 글씨 교체: `en.py`(일본판 → 영어, 한 번 실행·적용됨). 글꼴 Inter. 현지화: 喫茶 → SUNNY CAFE, LINE → 문자, 노래방 TV 곡명 → 미국 노래방 인기곡 제목, 숙소 목록 → Maui·Vermont·Napa…, ¥ → $, 便箋 → pages. 노년 장면은 일본판의 다다미방 고타쓰를 그대로 둠.
- 순서: `python3 build_voice.py` → (top.js CAPT 갱신) → `sh build.sh` → `python3 shot.py ...` → `PORT=8124 python3 render.py 0,3,5,6` & `PORT=8125 python3 render.py 1,2,4` → `python3 mix.py` → `python3 check_audio.py woongif_EN_ISFPxISFP_v1.mp4` → 커버 `python3 thumb.py` → `cover_ISFPxISFP_EN.jpg`. (`npm i` 필요: three)
