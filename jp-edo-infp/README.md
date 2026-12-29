# [JP #48] もし世界中がINFPで、朝鮮王朝だったら？ (woong_if)
원작: 한국 조선시대 INFP편(곤장편, 한국 조회수 773,213, 12-24 게시) `jo-infp` 브랜치 코드. 화면 글씨·자막·음성만 일본어(새 연출 없음), 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 포함). 63.4초, 장면 5개, BGM 없음(효과음만). 지웅 지시(12-29): 조선시대편을 일본판으로 차례대로(한국 조회수 순: INFP → ENFP 자객 → ENTJ 유배 → INTP 심문).
- 화면 글씨: head.html 글꼴 Noto Sans CJK JP, helpers.js(타이틀·간판 signTex 글자 크기 자동), scenes.js(칩·라벨·엔딩), top.js TXT(자막, 줄바꿈 직접). 타이틀 3행 100px.
- 음성: `split_ja.py`가 역할별 1테이크(raw_ja/*.mp3)를 무음 중앙에서 자르고 `build_audio.py`(LOUD 1.0, INNER 1.25 게인)가 합성 → `mix.py`(loudnorm -13).
- 순서: `python3 split_ja.py` → `python3 build_audio.py` → `bash build.sh` → `bash go.sh "장면:초,..."` → `PORT=8170 python3 render.py 0,2,4` & `PORT=8171 python3 render.py 1,3` → `python3 mix.py`. `npm i` 필요(three). 최종 mp4는 crf25 재인코딩.
- 최종 영상 `woongif_JP_048_INFP_joseon.mp4`, 커버 `thumb_INFP_joseon_JP.jpg`(scene 5 렌더), 미리보기 `contact_sheet.jpg`(2초 간격).
