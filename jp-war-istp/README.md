# ISTP 전쟁편 — 日本語版 (woong_if #5) 「もし世界中がISTPで、戦争が起きたら？」

영어판 `../en-war-istp` 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판. 대본·역번역·현지화 메모는 `script_ja.md`.

- `ja.py` — 영어판 글씨를 일본어로 바꾼 1회용 스크립트(이미 적용됨). 글꼴 Noto Sans CJK JP, 자막 `white-space:pre-line` + `\n` 직접 줄바꿈. 카톡풍 단톡방 → LINE풍(초록 말풍선, 「既読」 수)
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow rMHEzJJKIrSy9yrNU5du): 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd) · 적장 ryo kazuma(jyogAI7BN5DyoykAgSk6) · 우리 장군 Akio shima(BSPow8LcoXJ0UVg1ws3x) · 우리 병사 Sato(kzpmPsjen3reh7rf4N6r) · 적 병사 Takeru(mWOVfPBSOPWsUxKpIoEg)
- `seg.py` 무음 구간 + Scribe 문장 타임스탬프 → `split.py` 대사별 자르기(`-ss`/`-t`를 `-i` 앞에, 대사 평균 -20dB, 길이·음량 검사) → `build_audio.py`(영어판 그대로: 장면별 v*.wav·효과음 x*.wav·audio/timing.json)
- `bash build.sh` → index.html, `python3 shot.py 0:3.0,...` 장면 확인
- 렌더: `python3 render.py 0,2,4,6` / `python3 render.py 7,1,3,5` (2워커) → `python3 mix.py`(패드 BGM RMS -35dB + 효과음 + 대사, loudnorm -14) → `woongif_JP_005_ISTP_war.mp4` (97.7초)
- 검사: `python3 check_audio.py woongif_JP_005_ISTP_war.mp4`
- 커버: `python3 thumb.py` → `thumb_ISTP_war_JP.jpg`
- top.js 자막 로직 수정: 대사 사이 0.6초 미만 쉼만 이전 자막을 이어 보여 줌(영어판은 다음 대사 0.6초 전에 이전 자막이 다시 떠서 '아무도 안 읽었다' 자막이 '既読3000' 위에 다시 나왔음)
