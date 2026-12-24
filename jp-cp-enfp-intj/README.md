# [JP] ENFP彼氏×INTJ彼女 カップルなら？ (woong_if #43)
한국판 `cp-enfp-intj`(한국 조회수 약 78k, 순위 38위 상당) → 영어판 `en-cp-enfp-intj` 코드를 복사해 일본어로. 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 포함). 73.8초, 장면 7개, BGM 없음(효과음만). 템포 LEAD 0.1/TAIL 0.15.
- 화면 글씨: `ja.py`(한 번만 실행)가 영어→일본어 치환, 자막은 `caps_ja.py`가 top.js CAPS(\n 직접 줄바꿈, 57px, pre-line)를 씀. 글꼴 Noto Sans CJK JP. 별도 검토 에이전트 지적 반영.
- 음성: eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 1테이크(generations_count 1, flow Av0b7n0uYifXzUzCLVrM, 362크레딧). `voice_script.txt`가 낭독용 대본, Scribe 전사(`words.json`)로 문단 경계 확인 후 `build_voice.py`가 silencedetect 무음(TARGETS)에서 자르고 ×1.2. 원본 `raw/nar.mp3`.
- 순서: `python3 build_voice.py` → `python3 caps_ja.py`/CAPT 갱신 → `sh build.sh` → `python3 shot.py ...` → `PORT=8170 python3 render.py 0,2,4,6` & `PORT=8171 python3 render.py 1,3,5` → `python3 sfx.py`(ev.json 지우고) → `python3 mix.py` → `python3 check_audio.py <mp4>` → `python3 thumb.py`. `npm i` 필요(three).
- 최종 영상 `woongif_JP_043_ENFPxINTJ.mp4`, 커버 `thumb_ENFP_INTJ_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
