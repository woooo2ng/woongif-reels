# [JP] もし世界中がENFJで、戦争が起きたら？ (woong_if #47)

영어판 en-war-enfj(한국 ENFJ 전쟁편 v5 이별 버전, 한국 조회수 49,571) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`. 87.6초, 장면 8개, BGM 없음(효과음만).

- 현지화: 카톡 → LINE풍 채팅, 「응 잘 지내.」의 마침표 개그 → 「マルハラ」(「うん、元気。」→ 「……マルが、ついている。」), 인스타 아이디 → 「インスタのアカウント」, DEFCON 2 → 「デフコン2」, 7번 → 「7番」, 将軍 → 司令官(병사 호칭, 江戸の将軍 연상 회피).
- 화면 글씨: `ja.py`가 영어판 코드(head.html, top.js, helpers_main.js, scenes_main.js, scenes_base.js)의 영어 문자열을 일본어로 교체(원본 복사본에서 한 번에 적용). 글꼴 Noto Sans CJK JP. 자막은 \n 직접 줄바꿈.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow Pqa2hbgTOqcJzz4J8eC0, generations_count 1, 재생성 없음). 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 병사 Sato · 7번 Takeru · 전 여친 Nachu. `raw/*.mp3` → `split.py`(silencedetect 무음 중간점 + TTS 단어 시각으로 고른 명시적 컷, -ss/-t는 -i 앞) → `build_audio.py`(내레이션·대사 배속, 효과음, timing.json). 합창 비명(gA·sA·eA·fA)은 한국판 클립 재사용(언어 무관).
- 빌드: `npm i` → `python3 split.py` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py ...` → `WK=0 python3 render.py 0,3,5,6` & `WK=1 python3 render.py 1,2,4,7` → `python3 mix.py` → `python3 check_audio.py woongif_JP_047_ENFJ_war.mp4` → `python3 thumb.py 1.2`.
- 검사: 소리 대사 창 -13~-27dB(2연속 -27 이하 없음), max -1.2dB, 클립 전부 -35dB 초과, 완성 음성 독립 Scribe 전사 = 대본 일치.
- 최종 영상 `woongif_JP_047_ENFJ_war.mp4`, 커버 `thumb_ENFJ_war_JP.jpg`.
