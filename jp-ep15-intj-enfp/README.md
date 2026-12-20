# [JP] INTJ彼氏×ENFP彼女 カップルなら？ (woong_if #39)
한국판 `ep15-intj-enfp`(한국 조회수 34위 80,087) 코드 → 일본어판. 영어판 `en-ep15-intj-enfp`와 같은 8장면, 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 포함). 97.1초, BGM·효과음 없음. 타이밍은 새 기준(앞 0.1·뒤 0.15초).
- 화면 글씨: `ja.py`(한국판 원본 → 일본어 치환, 한 번 실행·적용됨) + `caps_ja.json`(자막). 글꼴 Noto Sans CJK JP, 자막 `\n` 직접 줄바꿈. 장면 점검에서 고친 것: 타이틀 폰트 축소(106/68px), 말풍선 길이(「共感してほしいの!!」, ENFP 말풍선 size 0.0024, INTJ 「そっか、つらいね。」 size 0.0025, 「いたた…おなか痛い、先帰る〜」), 친구 말풍선 위치 재배치.
- 음성: eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 1테이크(generations_count 1, flow 27U1NEgdkDJumFa7hRaU, 415크레딧, 재생성 없음) → `raw/nar.mp3`. `build_voice_ja.py`: silencedetect 틈 30개(Scribe로 문장 확인)에서 가장 조용한 지점으로 자름, ×1.2배속, -20dB 정규화 → `audio/v1~v8.mp3`, `voice.json`, `capt.json`. 낭독 표기: アイエヌティージェー / イーエヌエフピー, さんかげつ / よじかん / みっつ / いちじかん / じゅうびょう / よんじゅうななけん / じゅうねんぶん.
- 검증: 최종 컷 클립 v1~v8을 이어 붙여(`clips_all.mp3`) Scribe 전사 → 31문장 전부 대본과 일치, INTJ/ENFP 19개 순서 일치.
- 순서: `python3 build_voice_ja.py` → `python3 ja.py` → `sh build.sh` → `python3 shot.py ...` → `PORT=8124 python3 render.py 0,2,4,6` & `PORT=8125 python3 render.py 1,3,5,7` → `python3 mix.py` → `python3 check_audio.py woongif_JP_039_INTJxENFP.mp4` → 커버 `python3 thumb.py`(index_thumb.html = index.html + thumb_ja.js). `npm i` 필요(three).
- 결과: `woongif_JP_039_INTJxENFP.mp4`, 커버 `thumb_INTJ_ENFP_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
