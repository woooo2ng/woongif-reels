# ESTJ 전쟁편 — 日本語版 (woong_if #12) 「もし世界中がESTJで、戦争が起きたら？」

영어판 `../en-war-estj`(한국판 `../war-estj` v4 = 고깃집 장면 뺀 최신본, 별도 브랜치 없음) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(약 109초, 장면 7개). 대본·역번역·현지화 메모: `script_ja.md` (claude.ai 프로젝트 `대본/[일본 계정 #12] もし世界中がESTJで、戦争が起きたら？ (日本語).md`와 같음).

- **BGM 없음**: 4·7장면 나팔(fanfare) 호출 제거. 효과음(바람·포성·발소리·급정거·총성·카ーン·박수·북·확성기)만 build_audio.py에서 합성
- 현지화: 합리적이네요 → 「…それはそう。」 / 세 줄로 → 「三行で」 / 라떼는 → 「俺の若い頃は」 배틀 + 「武勇伝」 / 잔소리 → 「ダメ出し」(「5分前行動！」「前にも言ったよね？」) / 칩 「演説 30秒経過 · 本題まだ」 / 카드 시각 05:00
- 일본어 정밀 검토(별도 에이전트) 반영: この国では→この世界では, 貸してください→ちょっといいですか, 三年もたせた→三年持たせた, 말풍선 そっちこそ認識票！·解散！, 통계 「ダメ出し 2,676回」, 칩 「戦争 N年目」. 녹음 전에 반영해서 재녹음 없음
- 장면 점검에서 고친 것: 타이틀이 사라지기 전에 장군 첫 말풍선이 겹침(타이틀 페이드를 g1-0.15로) / 확성기를 손에 든 콘 → `mouthMega()`(jp-war-entp-v2)로 입에 대고 앞을 향하게, 얼굴이 가리지 않게 옆으로 비스듬히(4장면 장군·적장, 6·7장면 병사 전원) / 「宣戦布告」 현수막을 적장 이름표가 가림 → 이름표 숨김 / 「最初からそう言え」 말풍선이 세 줄 카드 뒤에 가려짐 → 카드는 g3에서 사라지게 / 연설 말풍선이 칩과 붙음 → 아래로 / 일본어 대사 길이에 맞춰 장군 명령 말풍선 시점(BT)·사격 교육 말풍선 시점 조정
- 자막 버그 수정(jp-war-istp·jp-war-entj와 같음): `nx[0]-L[idx][0]<0.6` + 겹치는 대사 깜빡임 방지 필터
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow orpQQoGpBNjWFFaf7UmW, 890크레딧): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 병사 Sato · 적 병사·포로 Takeru. 군중 「突撃ーっ！！」은 Sato·Takeru × 6피치(build_audio.py)
- 순서: `python3 seg.py nar gen ej sol foe` → `python3 split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB) → `python3 ja.py`(한 번, 적용됨) → `python3 build_audio.py`(1.1배속) → `bash build.sh` → `python3 shot.py 0:1,...` + `python3 tile.py out.jpg shots/*.png` → `python3 render.py 4,1,6` & `PORT=8148 python3 render.py 0,3,2,5` → `python3 mix.py` → `woongif_JP_012_ESTJ_war.mp4`
- 검사: `python3 check_audio.py woongif_JP_012_ESTJ_war.mp4`(대사 창 -12~-28dB, FAIL 0, max -1.2dB) · 커버: `python3 thumb.py` → `thumb_ESTJ_war_JP.jpg`(작전 지도 앞 장군 정면 + 타이틀 아래쪽 크게)
