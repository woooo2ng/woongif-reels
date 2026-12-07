# [EN] What if an ENTP boyfriend & INFP girlfriend were a couple? (woong.if.en #22)

일본판 `jp-ep10-entp-infp`(한국판 `ep10-entp-infp` 궁합편 #010 기반, 웅이프 궁합편 표준 캐릭터·장소 소품 `deco.js`)의 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 100초, 장면 8개, BGM 없음.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow mUgwij03hZnCdRdBWRXK, 1,459크레딧). Scribe 전사 = 대본 일치(0크레딧). `build_voice.py`가 Scribe 단어 시각으로 문장 경계 → 실제 소리 구간으로 자름(`-ss`/`-t`는 `-i` 앞, 클립 -20dB 정규화, 자막 단위 사이 쉼 0.2초, 1.15배속) → `audio/v*.mp3`, `voice.json`, `capt.json`.
- 글씨 교체: `en.py`(일본어판 → 영어, 한 번 실행·적용됨). 글꼴 Inter.
- 현지화: 바퀴벌레/虫 → "What if I turned into a bug?" → "…I'd keep you.", 카톡/LINE 프사 → 프로필 사진(Profile pic ideas 0→47), '삐졌지?' → "You pouting?" / "I'm not!", 마침표 "알겠어." → "Okay."(문자 끝 마침표 = 차갑다는 영어권 밈), 서운함 노트 → Hurt Notebook, 술자리·풋살 → Happy Hour·Soccer·Study Group·Club Night·Birthday(술집 초롱 PUB·BEER), 나라 깃발 → "US", 한정판 운동화 선물 그대로.
- 순서: `python3 build_voice.py` → `sh build.sh` → `python3 shot.py 0:2.0,...` → `PORT=8124 python3 render.py 0,2,4,6` & `PORT=8125 python3 render.py 1,3,5,7` → `python3 mix.py` → `python3 check_audio.py woongif_EN_ENTPxINFP_v1.mp4` → 커버 `python3 thumb.py` → `cover_ENTPxINFP_EN.jpg`. (`npm i` 필요: three)
