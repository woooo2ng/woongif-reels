# [JP #42] もし世界中がISFPで、朝鮮王朝だったら？ (woong_if)
원작: 한국 조선시대편 `jo-isfp`(한국 조회수 304,033, 12-23 게시). 한국어 코드를 복사해 화면 글씨·자막·음성만 일본어로. 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 포함). 84.8초, 장면 6개, BGM 없음(효과음만).
- 화면 글씨: `ja.py`(1회 실행, 적용됨)가 칩·타이틀·팻말·엔딩·요리 이름표를 일본어로 치환, 자막은 `top.js`의 TXT(줄바꿈 직접), 글꼴 Noto Sans CJK JP. 타이틀 3행·커버는 글자 크기 조정(100px/104px).
- 음성: eleven_v4 역할별 1테이크(generations_count 1, flow vZ6JfhuGFDlriwS9zac1, 약 263크레딧): 내레이터 Sun-taro · 왕 Akio shima · 반란군 대장 ryo kazuma · 신하 Sato. 낭독 표기는 ひらがな(ちょうぎ·あさごじ 등), 유형명 アイエスエフピー. `split.py`가 무음 중앙에서 자르고(-ss/-t는 -i 앞) `build_audio.py`가 합성(합창은 세 목소리 피치 겹침).
- 순서: `python3 split.py` → `python3 build_audio.py` → `sh build.sh` → `bash go.sh "장면:초,..."`(미리보기) → `PORT=8170 python3 render.py 0,2,4` & `PORT=8171 python3 render.py 1,3,5` → `python3 mix.py`. `npm i` 필요(three).
- 최종 영상 `woongif_JP_042_ISFP_joseon.mp4`(crf25 재인코딩 17MB), 커버 `thumb_ISFP_joseon_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
