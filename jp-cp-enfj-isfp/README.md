# [JP] ENFJ彼氏×ISFP彼女 カップルなら？ (woong_if #38)
한국판 `cp-enfj-isfp`(한국 조회수 33위 87,376) → 영어판 `en-cp-enfj-isfp` 코드를 복사해 일본어로. 대본은 일본어로 새로 씀 → `script_ja.md`(역번역 포함). 약 81.2초, 장면 6개, BGM 없음(효과음만).
- 화면 글씨: `ja.py`(한 번만 실행, 적용됨)가 영어 문자열을 일본어로 치환. 글꼴 Noto Sans CJK JP, 자막 `\n` 직접 줄바꿈. 고친 점: 타이틀 위치 조정, 생일 배너 글자 → ♥ ♥ ♥(긴 글자가 잘림), 말풍선 「…次は二人きりで」(길면 잘림), 생각 구름에 글자 뒷판 추가(글자가 구름 틈에서 안 읽힘), 라벨 「たい焼き」(문에 가려짐).
- 음성: ElevenLabs eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 1테이크(generations_count 1, flow ZQoEIziFLquPq54Yta23, 317크레딧). 낭독용 표기: 百日目→ひゃくにちめ, 三年→さんねん, 十二分→じゅうにふん, 유형명→イーエヌエフジェー/アイエスエフピー. `build_voice_ja.py`가 무음 구간(고정 시각 목록의 가장 가까운 무음)에서 문장 자르기, ×1.1 atempo, -20dB 정규화 → audio/v1~v6.mp3.
- 순서: `python3 build_voice_ja.py` → `sh build.sh` → `python3 shot.py ...` → `PORT=8170 python3 render.py 0,2,4` & `PORT=8171 python3 render.py 1,3,5` → `python3 sfx.py`(ev.json 지우고) → `python3 mix.py` → `python3 check_audio.py <mp4>` → `python3 thumb.py`. `npm i` 필요(three).
- 최종 영상 `woongif_JP_039_ENFJxISFP.mp4`, 커버 `thumb_ENFJ_ISFP_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
