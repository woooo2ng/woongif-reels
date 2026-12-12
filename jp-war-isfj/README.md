# [JP] もし世界中がISFJで、戦争が起きたら？ (woong_if #31)

영어판 en-war-isfj(한국 ISFJ 전쟁편 대본 기반, 한국 조회수 8위 418,567) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`. 122.3초, 장면 7개, BGM 없음(효과음만).

- 화면 글씨: head.html 글꼴 Noto Sans CJK JP, top.js 자막 TXT(문장별 오프셋), scenes_main.js 칩·말풍선·소품·타이틀·엔딩을 일본어로 교체.
- 일본어 검토(별도 에이전트) 반영: 田中軍曹→田中さん, 「お母さん？」→「実家の味がする。」, 砲弾 0発 칩 시점, 手当て完了まで3秒, 「空のままお返しするのも何なので」, 空のタッパー 문구 통일, 자막 줄바꿈, TTS 표기(からっぽ·ー).
- 음성: ElevenLabs eleven_v4 역할별 1테이크(flow ihVdLRdqBXnRllFu6icA, 약 465크레딧, 재생성 없음). 내레이터 Sun-taro / 장군 Akio shima / 적장 ryo kazuma / 병사 Sato / 적 병사 Takeru. `raw/*.mp3` → `split.py`(silencedetect 무음 구간의 가장 조용한 지점, -ss/-t는 -i 앞) → `build_audio.py`(내레이션 1.12배, 대사 1.1배, s2·s3·s6 작은 목소리 게인, s1 후반 +12dB).
- 빌드: `npm i` → `split.py` → `build_audio.py` → `bash build.sh` → `render.py`(WK=0/1 두 워커) → `mix.py` → `soundcheck.py` → `thumb.py`.
- 소리 검사: 대사 창 -13~-25dB(s1 보정 후 -14~-24), -27dB 이하 2연속 없음, 최대 -1.3dB.
- 최종 영상 `woongif_JP_031_ISFJ_war.mp4`, 커버 `thumb_ISFJ_war_JP.jpg`.
