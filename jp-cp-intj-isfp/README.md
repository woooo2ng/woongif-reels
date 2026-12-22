# [JP] INTJ彼氏×ISFP彼女 カップルなら？ (woong_if #41)
한국판 `cp-intj-isfp`(한국 조회수 36위, 77,134) → 영어판 `en-cp-intj-isfp` 코드를 복사해 일본어로. 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 포함). 61.1초, 장면 6개(한국 최종 구성 0,1,2,3,5,6), BGM 없음(효과음만). 템포는 LEAD 0.1/TAIL 0.15.
- 화면 글씨: `ja.py`(한 번만 실행, 적용됨)가 영어 문자열을 일본어로 치환, 자막은 top.js의 CAPS(\n 직접 줄바꿈, 57px, pre-line). 글꼴 Noto Sans CJK JP. 별도 검토 에이전트가 「頭が切れてる」→「見切れてる」 등을 잡아 반영.
- 음성: eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 1테이크(generations_count 1, flow e1T5MDKLnHTRS3RizVX2, 256크레딧). 유형명 アイエヌティージェー/アイエスエフピー, 五年後→ごねんご 등 히라가나. `build_voice.py`가 문단 사이 무음 14곳(TARGETS)에서 자르고 ×1.2.
- 순서: `python3 build_voice.py` → `sh build.sh` → `python3 shot.py ...` → `PORT=8170 python3 render.py 0,2,5` & `PORT=8171 python3 render.py 1,3,6` → `python3 sfx.py`(ev.json 지우고) → `python3 mix.py` → `python3 check_audio.py <mp4>` → `python3 thumb.py`. `npm i` 필요(three).
- 최종 영상 `woongif_JP_041_INTJxISFP.mp4`, 커버 `thumb_INTJ_ISFP_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
