# [EN] What if everyone was INFJ… and a war broke out? (woong.if.en #12)

한국판 `war-infj`(가면 버전) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 107초, 장면 6개.

- 음성(eleven_v4, ElevenLabs flow WXgJ5Wz3f3dnhU3P4kZP, 역할별 1테이크, 1,409크레딧): 내레이터 Liam · 장군 Jerry B. · 적장 Adam · 병사·부관 Lip(부관은 피치 +6%) · 적 병사 Nelson. 감정은 v4 태그([warmly] [happy] [deep voice] [slowly] [tired] [softly]).
- `split.py`: Scribe 단어 타임스탬프 사이 가장 조용한 10ms 지점에서 자름(`-ss`/`-t`는 `-i` 앞, 클립마다 mean_volume·길이·경계 음량 검사). f1(+12dB)·g5(+6dB)는 작게 말해서 클립 음량 올림.
- `build_audio.py`: 대사 1.1배, 내레이션 1.07배, 속마음(e3·g3)은 피치 -3% + 로우패스. 대사별 활성 RMS -20dBFS. **BGM 없음**(한국판 마림바·오르골·전쟁 북 루프 제거 — BGM은 산타편만), 효과음·환경음만.
- `soundcheck.py`: 완성본 대사 구간 1초 창 RMS 검사(-27dB 이하 2연속이면 실패).
- 현지화: 존댓말↔반말 속마음 대비 → 밝은 톤 ↔ 낮고 느린 톤 + "(inner voice)" 자막 / 속 서운함 → "Silent grudge" / 충전이 필요했거든요 → "Everyone's social battery was dead." / 센 척·공손·편한 가면 → Tough·Polite·Chill / ㅎㅎ → hehe / 찡긋 → wink.
- 장면 점검에서 고친 것: 다리 위 딥토크 말풍선이 화면 밖으로 잘림 → 문구 줄이고 크기 축소("Why the masks?", "Every. Single. Day.") / 엔딩 적장 말풍선 잘림 → "No mercy~!" / 참호에서 화면 끝 장군의 '…?' 말풍선이 칩과 겹침 → 뺌 / 막사 부관 말풍선이 배터리 칩에 가림 → 배터리 칩을 화면 맨 위로 / 벽에 건 가면이 화면 끝에 반쯤 잘림(한국판에도 있던 것) → 벽 가운데로 / 선전포고문 제목 글자 폭 자동 맞춤.
- 커버: `thumb.py` → `cover_INFJ_war_EN.jpg` (첫 장면, 두 장군이 웃는 가면을 쓴 순간 + 타이틀 크게, 자막·칩 없이)
- 글꼴 Inter.
