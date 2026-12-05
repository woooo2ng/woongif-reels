# [JP] もし世界中がINTPで、戦争が起きたら？ (woong_if #18)

영어판 en-war-intp(한국판 초안 '새 버전·마감편' v2 기반) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(역번역·현지화 메모·검토 반영 포함). 132.4초, 장면 7개, BGM 없음(효과음만).

- `ja.py`: 화면 글씨(top.js 자막 TXT, scenes_main.js 칩·UI·타이틀·파일명 소품)·글꼴(Noto Sans CJK JP) 교체. 이후 손으로 고친 부분: 칩/시계/메일창 위치, 통계카드 nowrap, 커버 글씨 폭.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow xIR2KWoagPxaH8jQNxtK, 약 790크레딧, 재생성 없음). 내레이터 Sun-taro / 장군 Akio shima / 적장 ryo kazuma / 병사 Sato / 적 병사 Takeru. `raw/*.mp3` 원본 → `split.py`(무음 중간점, -ss/-t는 -i 앞)로 lines/*.wav.
- `build_audio.py`: 대사 1.1~1.12배속, 활성 RMS -20dB, 효과음. s5 단어 시점 WORDS(視界·速度·そして·人間), n8(ゼロ·平和条約). `voice.json`·`audio/timing.json`.
- 렌더 `render.py`(WK=0/1 2워커) → `mix.py`. 커버 `thumb.py` → `thumb_INTP_war_JP.jpg`. `soundcheck.py`: 대사 창 -13~-28dB, 2연속 -27dB 이하 없음, 최대 -1.4dB.
- 일본 문화: 파일명 「最終_修正2」「最終_本当に最終 (7)」 밈, 「期限の延長を……お願いしたく。」 비즈니스 메일체, 24시간 표기.
- 최종 영상: `woongif_JP_018_INTP_war.mp4`
