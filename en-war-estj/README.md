# [EN] If everyone was ESTJ… and a war broke out? (woong.if.en #11)

한국판 `war-estj`(v4) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 100초, 장면 7개.

- 음성(eleven_v4, ElevenLabs flow x1Aildm9DbBGKft0LCZL, 역할별 1테이크, 1,532크레딧): 내레이터 Liam · 장군 Jerry B. · 적장 Adam · 병사 Lip · 적 병사 Nelson(신병 r1도 Nelson).
- `split.py`: Scribe 단어 타임스탬프 + silencedetect 무음 중간점에서 자름(`-ss`/`-t`는 `-i` 앞, 클립마다 mean_volume·길이 검사). r1(지친 한숨 톤)은 원본이 작아 +10dB.
- `build_audio.py`: 대사 1.1배(한국판 1.2), 대사별 활성 RMS -20dBFS. 엔딩 2,676 카드는 n8 'Two thousand' 시작(3.1초)에 맞춤(ev.stat2). BGM 없음, 효과음만.
- 현지화: 합리적이네요 → "…Valid." / 결론부터·세 줄 요약 → "Get to the point. Three bullet points." + 칩 "Could've been an email" / 라떼는 → "Back in my day…" 배틀 / 보고서 양식 잔소리 → "Per my last email, your report format is wrong!" / 잔소리 → nitpicks, unsolicited feedback.
- 장면 점검에서 고친 것: 긴 자막 줄바꿈 직접 지정(한 단어만 떨어지는 줄 없음, 브라우저로 줄 수 검사 `capcheck.py`) / 현수막 DECLARATION OF WAR 글자 폭 자동 맞춤 / TING!이 YES!! 말풍선·ALLY 이름표와 겹침 → 위치 올리고 s5 전에 사라지게.
- 커버: `thumb.py` → `cover_ESTJ_war_EN.jpg` (작전 지도 앞 장군 정면 + 타이틀을 아래쪽에 크게, 자막 없이)
- 글꼴 Inter.
