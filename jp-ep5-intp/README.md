# #005 INTP 본편 — 日本語版 (woong_if #30)

한국판 `ep5-intp` index.html(ko_index.html)에서 `ja.py`가 화면 글씨·자막을 일본어로 바꿔 `index.html`을 만든다(영어판 en-ep5-intp 방식). 약 59.5초, 장면 10개, BGM 없음.
- 대본: 번역 없이 일본어로 새로 씀(`script_voice.txt` = 음성용 표기). 현지화: 카톡 → LINE(既読スルー↔即レス), 이상형 월드컵 → 理想のタイプ決定戦, 포장마차 → 屋台, 심심풀이 단어 → きのこvsたけのこ, 마트 → スーパー. 검토 에이전트(녹음 전) 지적 반영.
- 음성: ElevenLabs eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 1테이크(flow J4ytaH58zU6Mt5PBOUCb, 213크레딧, generations_count 1). Scribe 전사 = 음성용 대본 일치. `build_voice.py`: silencedetect 무음 중간점으로 19문장 컷(`-ss/-t`는 `-i` 앞) → 클립 -20dB 정규화, 장면 내 문장 사이 쉼 0.2초, 1.12배속 → audio/v*.mp3, voice.json, capt.json, capw.json
- 순서: `python3 build_voice.py` → `python3 ja.py` → `python3 -m http.server 8124`(+8125) → `python3 shot.py 0:1,...` → `PORT=8124 python3 render.py 0,2,4,6,8` & `PORT=8125 python3 render.py 1,3,5,7,9` → `python3 mix.py` → `python3 check_audio.py woongif_JP_030_INTP.mp4` → `python3 thumb.py`(index_thumb.html) → thumb_INTP_JP.jpg (`npm i` 필요: three)
- 소리 검사: 대사 창 -23~-14dB, 최대 -1.2dB, FAIL 0
