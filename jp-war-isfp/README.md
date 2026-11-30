# ISFP 전쟁편 — 日本語版 (woong_if #6) 「もし世界中がISFPで、戦争が起きたら？」

영어판 `../en-war-isfp` 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판. 대본·역번역·현지화 메모는 `script_ja.md`.

- `ja.py` — 영어판 글씨를 일본어로 바꾼 1회용 스크립트(이미 적용됨). 글꼴 Noto Sans CJK JP, 자막 `white-space:pre-line` + `\n` 직접 줄바꿈. 단톡 → LINE풍(초록 말풍선·전송 버튼, 「既読」), 연기 도장 「延期」, 포탄 이름 もちまる/ココア, 연기 사유에 「風呂キャンセル界隈」
- ja.py 뒤 장면 점검에서 추가로 고친 것: 1장면 생각 말풍선 영어(「…今日やるの？」), 5장면 사진 카운터 영어(「砲撃：0発・撮影：N」), LINE 말풍선 줄바꿈(<br>), 「もちまるは無理…」 말풍선 화면 밖 잘림(크기 축소), 사진 장면 말풍선 키움, 통계 박스 「死傷者」 세로로 깨짐(nowrap), 타이틀 3줄째 간격
- top.js 자막 버그 수정(jp-war-istp와 같음): 0.6초 미만 쉼만 이전 자막 유지
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow KvLFr4fgS4TofV6MYiMU): 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd) · 우리 장군 Akio shima(BSPow8LcoXJ0UVg1ws3x) · 적장 ryo kazuma(jyogAI7BN5DyoykAgSk6) · 우리 병사 Sato(kzpmPsjen3reh7rf4N6r, 속마음 [whispering]) · 적 병사 Takeru(mWOVfPBSOPWsUxKpIoEg)
- `seg.py` 무음 구간 + Scribe 문장 타임스탬프 → `split.py` 대사별 자르기(`-ss`/`-t`를 `-i` 앞에, 대사 평균 -20dB·속삭임 -23dB, 길이·음량 검사, 함성·동시 대사 합성) → `build_audio.py`(내레이션 1.1·대사 1.05배, 장면별 v*.wav·효과음 x*.wav·audio/timing.json)
- `bash build.sh` → index.html, `python3 shot.py 0:3.0,...` 장면 확인
- 렌더: `python3 render.py 4,0,7` / `python3 render.py 5,2,1,3` (2워커, 7번째 장면=index 6은 영어판처럼 뺌) → `python3 mix.py`(패드 BGM RMS -35dB + 효과음 + 대사, loudnorm -14) → `woongif_JP_006_ISFP_war.mp4`
- 검사: `python3 check_audio.py woongif_JP_006_ISFP_war.mp4`
- 커버: `python3 thumb.py` → `thumb_ISFP_war_JP.jpg`
