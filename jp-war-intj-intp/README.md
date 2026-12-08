# INTJ vs INTP 나라 대결 전쟁편 — 日本語版 (woong_if #22) 「もしINTJの国とINTPの国が戦争したら？」

영어판 `../en-war-intj-intp`(영어 오리지널 #15) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(111.4초, 장면 5개). 대본·역번역·현지화 메모·캡션: `script_ja.md`.

- BGM 없음(효과음만 build_audio.py 합성)
- 일본어 검토(별도 에이전트, 녹음 전) 반영: 口調 통일, 「あらためて」, 「議論：7時間経過」, 「先に折れるのはどっち？」, 가나 표기 보강 등
- 목소리(eleven_v4, 역할별 1테이크, flow PpEc5S0KOtcnFIZUjEGx, 약 684크레딧): 내레이터 Sun-taro · INTJ 장군 Akio shima(메가폰) · INTP 장군 ryo kazuma · INTJ 병사 Sato(무전) · INTP 병사 Takeru
- 순서: `python3 seg.py nar gen foeg sol foe` → `python3 split.py`(s3 속삭임 +10dB) → `python3 ja.py`(적용됨) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py …` → `WK=0 python3 render.py 2,0` & `WK=1 python3 render.py 1,3,4` → `python3 mix.py` → `python3 check_audio.py <mp4>` → `python3 thumb.py 1.2`
- 소리 검사: 대사 창 -13~-26dB, 최대 -0.8dB, FAIL 0
- 커버: thumb_INTJ_INTP_war_JP.jpg (전용 첫 장면 부감 + 타이틀 크게)
