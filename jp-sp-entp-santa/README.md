# [JP] もし世界中がENTPで、サンタが来たら？ (woong_if #40)

영어판 en-sp-entp-santa(한국 ENTP 산타편 sp-entp-santa 브랜치, 한국 조회수 35위 약 77,640) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`. 79.3초, 장면 6개, 징글벨 BGM 유지(크리스마스 특별편 예외).

- 화면 글씨: head.html 글꼴 Noto Sans CJK JP, top.js 타이틀, scenes.js·xmas.js·common.js 칩·화이트보드·간판·달력(1月~12月)·게이지·엔딩 카드를 일본어로 교체. 자막은 build_audio.py TXT에서 \n으로 직접 줄바꿈(white-space:pre-line). 작전 계획판은 화면 밖으로 잘려 x를 2.6→2.0으로 옮김.
- 일본어 검토(별도 에이전트, 녹음 전): n4 「かわりに」→「そして」, n5 「次のクリスマス…箱に入ったプレゼントではなかった」, s3 「本物だと証明する方法は」, n2 「プレゼントではなかった」, n3 「自分のために仕掛けられた罠」, 札 「避けてみな」(k5와 동사 통일), 칩 표기·간격 통일(設置済み/約0.00001秒/時差：計算不能/総重量/小麦粉トラップ/経過1時間), k4 「にせものなんだね」, s2 「ふん……」.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(generations_count 1, flow naD2dtOwPn53gyOd78fD, 약 235크레딧, 재생성 없음). 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd, 1.2배속) / 산타 Akio shima(BSPow8LcoXJ0UVg1ws3x) / 아이 Takeru(mWOVfPBSOPWsUxKpIoEg). `raw/*.mp3` 원본 포함. 낭독 표기: ENTP→イーエヌティーピー, 八十億軒→はちじゅうおくけん.
- 자르기: build_audio.py `split()` — silencedetect로 찾은 문장 사이 무음에서 컷(내레이터는 Scribe 전사 `raw/nar_words.json`로 확인).
- 빌드: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 5,2,1` & `PORT=8142 python3 render.py 0,3,4` → `bash mux.sh` → `python3 soundcheck.py woongif_JP_040_ENTP_santa.mp4` → `python3 thumb.py`.
- 소리 검사: 대사 창 -27~-15dB(-27 하나뿐, 2연속 없음), 최대 -3.9dB (PASS).
- 최종 영상 `woongif_JP_040_ENTP_santa.mp4`, 커버 `thumb_ENTP_santa_JP.jpg`.
