# ESTJ vs ISFP 나라 대결편 — 日本語版 (woong_if #17) 「もしESTJの国とISFPの国が戦争したら？」

영어판 `../en-war-estj-isfp`(= 한국판 `../war-estj-isfp` v3 종이접기 교체본) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(114.3초, 장면 6개). 대본·역번역·현지화 메모: `script_ja.md`(claude.ai 프로젝트 `대본/[일본 계정 #17] …` 에도 있음).

- BGM 없음(효과음만 build_audio.py 합성)
- 현지화: 「既読スルーです」 / LINE 풍 채팅(「また今度」) / 「整理整頓しました」 / 「花見」 / 「ラジオ体操」 / 14:30 24시간 표기
- 일본어 검수(별도 에이전트, 녹음 전) 반영: こんまり→整理整頓, 行かないと→たぶん行かないですけど, 国防部→国防省, ToDo 追記：ISFP, 予測不能, ISFPの国では 등
- 목소리(eleven_v4, 역할별 1테이크, flow n6D0wwkDTI7ZSqZ1Xrn4, 735크레딧): 내레이터 Sun-taro · ESTJ 장군 Akio shima · ESTJ 병사 Sato · ISFP 장군 ryo kazuma · ISFP 병사 Takeru
- 순서: `python3 seg.py nar eg ig es is` → `python3 split.py` → `python3 ja.py`(적용됨) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py ...` → `WK=0 python3 render.py 5,3,1` & `WK=1 python3 render.py 2,0,4` → `python3 mix.py` → `python3 check_audio.py <mp4>` → `python3 thumb.py`
- 소리 검사: 대사 창 -14~-26dB, 최대 -0.9dB, FAIL 0
- 커버: thumb_ESTJ_ISFP_war_JP.jpg (타이틀을 위로 모아 장군 얼굴 안 가림)
