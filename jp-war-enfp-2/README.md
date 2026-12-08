# ENFP 전쟁편 2탄 — 日本語版 (woong_if #23) 「もし世界中がENFPで、また戦争が起きたら？」

한국판 `../war-enfp-2`(ㅋ 한 개 → 서운함 → 협정)의 장면·연출 코드를 가져와 **대본·화면 글씨·음성을 일본 문화로 새로 쓴** 판(110.3초, 장면 5개). 대본·역번역·현지화 메모·캡션: `script_ja.md`.

- 현지화: ㅋ 한 개 → 「。」 한 개(マルハラ) / 읽씹 → 既読スルー / 친한 친구 스토리 → 「親しい友達」 / 협정 제1조 → 「！」는 세 개 이상
- BGM 없음(효과음만 build_audio.py 합성, 한국판 그대로)
- 일본어 검토(별도 에이전트, 녹음 전) 반영 — `script_ja.md` 참고
- 목소리(eleven_v4, 역할별 1테이크, flow UUQaFhxFV7ulfH6IaLMf, 약 608크레딧): 내레이터 Sun-taro · 장군(ぼく) Akio shima · 적장(おれ) ryo kazuma
- 순서: `python3 seg.py nar gen foe` → `python3 split.py`(silencedetect 구간 + 문장 사이 가장 조용한 지점, `-ss/-t`는 `-i` 앞, 클립 -35dB 검사) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py 0:2,...` → `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 1,3` → `python3 mix.py` → `python3 check_audio.py woongif_JP_023_ENFP_war2.mp4` → `python3 thumb.py 1.2`
- `ja.py` — 한국판 코드의 글씨를 일본어로 바꾼 1회용 스크립트(이미 적용됨)
- 주의: Scribe 단어 시각은 실제 소리와 0.3~0.5초 어긋남 → 자르기에는 silencedetect 구간을 쓸 것
- 소리 검사: 대사 창 -14~-29dB(단일 창 -28·-29만, 2연속 없음), 최대 -1.3dB, FAIL 0
- 커버: thumb_ENFP_war2_JP.jpg (타이틀 장면 첫 프레임 + 타이틀 크게)
