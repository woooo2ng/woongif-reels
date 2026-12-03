# ISTP vs ENFJ 나라 대결편 — 日本語版 (woong_if #13) 「もしISTPの国とENFJの国が戦争したら？」

영어판 `../en-war-istp-enfj`(한국판 `../war-istp-enfj` 최종본 = 롤링페이퍼 장면 뺀 판, 별도 브랜치 없음) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(약 113초, 장면 5개 — 4번 롤링페이퍼는 렌더하지 않음). 대본·역번역·현지화 메모: claude.ai 프로젝트 `대본/[일본 계정 #13] もしISTPの国とENFJの国が戦争したら？ (日本語).md`.

- **BGM 없음**: 0장면 팡파르, 0·4·5장면 패드(pad) 호출 제거. 효과음(바람·북·발소리·박수·번개·캔 따는 소리·귀뚜라미 등)만 build_audio.py에서 합성
- 현지화: 「…Is he still going?」→「…まだやってんの？」 / 「This is just my face.」→「元からこういう顔っす。」 / 「You're SUCH a special person」→ 推し活 말투 「存在してくれてありがとう！！」 / 「4:00 AM · Overthinking」→「4:00 · ひとり反省会」 / 「Whoa…!!」→「…その発想は、なかった…！！」 / 「Warm canned coffee」→ 자판기 표기 「あったか〜い缶コーヒー」(캔 라벨 コーヒー) / 「Had an extra.」→ 츤데레 「…余ってただけだ。」 / 「chilling」→「ゴロゴロしている」
- 일본어 정밀 검토(별도 에이전트, 녹음 전) 반영: 大丈夫→「無理しないで」(원래 얼굴이라는 말에 대한 반응), 0個→「ゼロ」, 말풍선 褒め足りない→「褒め足りなかった…？」(시제), 회상 라벨 「2時間40分前」→「昨日の演説中」(다음 날 아침이라 논리 어긋남), 「6:00 · 翌朝」→「翌朝 6:00」, 말풍선과 대사 문구 통일
- 장면 점검에서 고친 것: 타이틀 내레이션 자막이 화면 타이틀과 겹쳐 중복 → n1 자막 없음 / 「日記 3ページ目」 라벨이 왼쪽 가장자리에서 잘림 → 위치·크기 조정 / 「再生していません」 휴대폰이 말하는 ENFJ 장군 얼굴을 다 가림 → 카메라를 당겨 얼굴은 위, 휴대폰은 0.62배로 아래(top 800) / 「2時間40分、全部聞いてた」 칩과 「…長かったけどな」 말풍선이 붙음 → 카메라 시선 올림 / 「…余ってただけだ」 말풍선 너무 작음 → 키움
- 자막 버그 수정(jp-war-istp·jp-war-estj와 같음): `nx[0]-L[idx][0]<0.6` + 겹치는 대사 깜빡임 방지 필터. 문장 사이 자막 시점은 `offs.py`(처리된 대사의 소리 덩어리 시작)로 잼
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow FGd4rDqUmmkEObDFMYjb, 867크레딧) — 나라 대결편 배치: 내레이터 Sun-taro · ENFJ 장군 Akio shima · ENFJ 병사 Sato(속마음 [whispering]은 맨 끝) · ENFJ 병사2 Nao · ISTP 장군 ryo kazuma · ISTP 병사 Takeru
- 순서: `python3 seg.py nar eg ig es es2 is` → `python3 split.py`(-ss/-t를 -i 앞에, 대사 -20dB·속삭임 -23dB, g2·n6은 무음 더미) → `python3 ja.py`(한 번, 적용됨) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py 0:1,...` + `python3 tile.py out.jpg shots/*.png` → `WK=0 python3 render.py 5,1` & `WK=1 python3 render.py 0,2,3` → `python3 mix.py` → `woongif_JP_013_ISTP_ENFJ_war.mp4`
- 검사: `python3 check_audio.py woongif_JP_013_ISTP_ENFJ_war.mp4` · 커버: `python3 thumb.py` → `thumb_ISTP_ENFJ_war_JP.jpg`(첫 장면 좌우 분할 + 타이틀을 위로 모아 얼굴 안 가리게)
