# [EN] What if everyone was INTJ… and zombies attacked? (woong.if.en #13)

한국판 `sp-intj-zombie`(INTJ 좀비편 v2) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 75초, 장면 5개.

- 음성(eleven_v4, ElevenLabs flow 7XycXCe5KMwoo7XkrjUg, 역할별 1테이크, 893크레딧): 내레이터 Liam · INTJ 주인공 Adam - Chill & Sharp(gBDv2oGht23KfZZMSUEi) · 아파트 방송 Kate(스피커 필터) · 속마음 합창 Kate+Lip+Nelson(피치 변형 겹치기) · 좀비 신음은 한국판 클립 재사용.
- `split.py`: Scribe 단어 타임스탬프 사이 가장 조용한 지점에서 자름(`-ss`/`-t`는 `-i` 앞). h5/h6 경계는 단어 시각이 어긋나서 실제 음량으로 다시 잡음(9.62~9.84). k2·k4·h4는 작게 말해서 GAIN.
- `build_audio.py`: 내레이션 1.12배(제목 줄 1.0), 대사 1.1배, 합창 1.05배. 대사별 활성 RMS -18dBFS로 맞춤(영어 음성이 한국판보다 5dB 작아 효과음에 묻히던 것 수정). BGM 없음, 효과음만. `mix.py`에서 효과음 0.75(1장면 0.6).
- 현지화: '…막히는데' → "…That's a bottleneck." / '동선 왜 저래' → "…Terrible pathing." / '목표가 뭐예요?' → "Where do you see yourself in five years?"(면접 질문 밈) / '목표가 없으니까 동선이 그 모양이죠' → "No goals. That explains the pathing." / '…괜찮네요' → "…Not bad." / 야근 엔딩 → "for one more 'not bad.'" / 쪽지 → "It says PULL, not push." 등.
- 장면 점검에서 고친 것: 타이틀 3줄째가 화면 밖으로 잘림 → 82px, 타이틀이 0.5초 안에 다 뜨도록 팝 시간 단축 / 옷 가게 첫 컷에서 말하는 주인공이 화면 밖 → 카메라 오른쪽으로 / '3 SEC FASTER' 라벨 잘림 → 위치 이동 / 칭찬 칩 너무 길어 잘림 → "INTJ compliments: 1st ever" / 엔딩 문구 겹침 → 두 줄 "Which type / is next?" / SALE 간판이 기둥에 가림 → 왼쪽으로.
- 커버: `thumb.py` → `cover_INTJ_zombie_EN.jpg` (책 읽는 INTJ + 창밖 좀비 떼 + 타이틀 크게)
- 글꼴 Inter.
