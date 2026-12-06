# [JP] もし世界中がINFJで、戦争が起きたら？ (woong_if #19)

영어판 en-war-infj(한국판 war-infj 가면 버전) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(역번역·현지화 메모·검토 반영·캡션). 117.7초, 장면 6개, BGM 없음(효과음만).

- `ja.py`: 화면 글씨(top.js 자막 TXT, scenes.js 칩·말풍선·라벨·타이틀·엔딩)·글꼴(Noto Sans CJK JP) 교체. 이후 손으로 고친 것: n1 자막 비움(화면 타이틀과 중복), 선전포고 도장 위치, 절 인사 말풍선 크기·높이, 敵と初めて心が通った瞬間 칩 위치, 엔딩 2줄.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(flow CU9BFWtRh3oonAECOqwE, 약 765크레딧, 재생성 없음). 내레이터 Sun-taro / 장군 Akio shima / 적장 ryo kazuma / 병사·부관 Sato / 적 병사 Takeru. `raw/*.mp3` 원본 → `split.py`(silencedetect 무음 구간 중간점, -ss/-t는 -i 앞)로 lines/*.wav.
- `build_audio.py`(내레이션 1.12배, 대사 1.1배, 속마음 로우패스, 효과음) → `env.py`(입모양) → `render.py`(PORT 환경변수로 2워커) → `mix.py`. 커버 `thumb.py` → `thumb_INFJ_war_JP.jpg`. `soundcheck.py`: 대사 창 -14~-25dB, -27dB 이하 2연속 없음, 최대 -1.3dB.
- 빌드: `bash build.sh`(index.html 생성) 후 `python3 env.py`.
- 최종 영상: `woongif_JP_019_INFJ_war.mp4`
