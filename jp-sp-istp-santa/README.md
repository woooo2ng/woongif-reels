# [JP] もし世界中がISTPで、サンタが来たら？ (woong_if #32)

영어판 en-sp-istp-santa(한국 ISTP 산타편, 한국 조회수 17위 251,332) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`. 102.9초, 장면 7개, 징글벨·고요한 밤 종소리 BGM 유지(크리스마스 특별편 예외).

- 화면 글씨: head.html 글꼴 Noto Sans CJK JP, top.js 타이틀, scenes.js·xmas.js 칩·말풍선·카드·간판·소품(GIFT CARD→ギフトカード, STAGE 7→ステージ7, ELF HQ→エルフ本部)을 일본어로 교체. 자막은 build_audio.py TXT에서 \n으로 직접 줄바꿈.
- 일본어 검토(별도 에이전트, 녹음 전): じゃあ→「ギフトカードなら、なんでそりなんですか」, 現物配送→「箱でのお届け」, サンタの満足度→「サンタへの満足度」, 会話4言→「4セリフ」, 置く→手放す, ギフト券→ギフトカード 용어 통일, 시제 통일(話しかけてこなかった), 자막 줄바꿈.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(generations_count 1, flow POKSxmVI8288ASVLoOt2, 약 270크레딧, 재생성 없음). 내레이터 Sun-taro(1.2배속) / 산타 Akio shima / 요정 Sato / 아이 Takeru / 엄마 Emiko(rsZCadinsYbG8kk3giyJ). `raw/*.mp3` 원본 포함.
- 자르기: build_audio.py ITEMS = Scribe 단어 시각 + silencedetect, 말 끝~다음 말 시작 사이 가장 조용한 지점에서 컷.
- 빌드: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 4,0,3` & `PORT=8142 python3 render.py 2,1,5,6` → `bash mux.sh` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 소리 검사: 대사 창 -15~-30dB, -27dB 이하 2연속 없음, 최대 -3.7dB (PASS).
- 최종 영상 `woongif_JP_032_ISTP_santa.mp4`, 커버 `thumb_ISTP_santa_JP.jpg`.
