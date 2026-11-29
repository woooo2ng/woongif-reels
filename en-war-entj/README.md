# [EN] If everyone was ENTJ… and a war broke out? (woong.if.en #7)

한국판 `war-entj` 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편.

- 음성(eleven_v4, ElevenLabs flow V3EijBzqRBPoPoswh24A, 역할별 1테이크): 내레이터 Liam(TX3LPaxmHKxFdv7VOQHJ) · 장군 Jerry B.(TxWZERZ5Hc6h9dGxVmXa) · 적장 Adam(IRHApOXLvnW57QJPQH2P) · 적 병사 Nelson(EaX6rnyDKjJx35tchi80, 군중만) · 아군 병사 Lip(DGqQmo441r9TwJq0migX)
- `split.py`(Scribe 단어 타임스탬프 + silencedetect 무음 중간점, `-ss`/`-t`는 `-i` 앞, 클립마다 mean_volume·길이 검사, raw/·lines/는 커밋 안 함) → `make_mix_lines.py`(군중 "I'll take command" 4목소리×5피치, "…Revote" 장군+적장 동시) → `build_audio.py`(대사 1.1배, 대사별 RMS -20dBFS로 음량 맞춤) → `build.sh` → `render.py` 2워커 → `mix.py`
- 자막: 긴 문장은 `\n`으로 직접 줄 나눔(.cap에 white-space:pre-line), 한 단어만 떨어지지 않게.
- 화면 글씨 현지화: 계급장·화이트보드(WAR ROOM)·PPT 슬라이드(War Efficiency Plan / Why I Should Lead …)·ALLY/ENEMY 이름표·ENEMY CAMP·편성표(ALLIED ROSTER)·투표(ELECT A LEADER, BALLOT, 이름 Smith/Jones…)·NATION OF ME·엔딩 Follow for more! / Which type goes to war next?
- 영어가 길어 잘리는 말풍선은 짧게(예: 'Page 17?', 'Appendix.', '…Even worse.', '9 AM. Slides.')
- 커버: `thumb.py` → `thumb_ENTJ_war_EN.jpg` (한국판 커버처럼 별 네 개 장군들 정면 컷 + 타이틀 크게, 자막 없이)
- 글꼴 Inter.
