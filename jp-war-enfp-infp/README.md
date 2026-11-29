# ENFP 나라 vs INFP 나라 전쟁편 — 日本語版 (woong_if #4) 「もしENFPの国とINFPの国が戦争したら？」

영어판 `../en-war-enfp-infp` 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판. 대본·역번역은 `script_ja.md`.

- `ja.py` — 영어판 코드의 글씨를 일본어로 바꾼 1회용 스크립트(이미 적용됨). 글꼴 Noto Sans CJK JP, 자막 `white-space:pre-line` + `\n` 직접 줄바꿈
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow rLMXvt0TdACEgtI0BsLi): 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd) · ENFP 장군 Akio shima(BSPow8LcoXJ0UVg1ws3x) · INFP 장군 ryo kazuma(jyogAI7BN5DyoykAgSk6) · ENFP 병사 Sato(kzpmPsjen3reh7rf4N6r) · INFP 병사 Takeru(mWOVfPBSOPWsUxKpIoEg)
- `seg.py` 무음 구간 → `split.py` 대사별 자르기(`-ss`/`-t`를 `-i` 앞에, 대사 평균 -20dB·속삭임 -23dB, 길이·음량 검사) → `build_audio.py`(영어판 그대로: 장면별 v*.wav·효과음 x*.wav·audio/timing.json, 대사 1.1배속)
- `bash build.sh` → index.html, `python3 shot.py 0:3.0,...` 장면 확인
- 렌더: `python3 render.py 0,2,4` / `python3 render.py 1,3,5` (2워커) → `python3 mix.py`(패드 BGM RMS -35dB + 효과음 + 대사, loudnorm -14) → `woongif_JP_004_ENFP_INFP_war.mp4`
- 커버: `python3 thumb.py` → `thumb_ENFP_INFP_war_JP.jpg` (전용 타이틀 장면 S[6])
