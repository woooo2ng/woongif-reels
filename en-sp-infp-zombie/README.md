# [EN] What if everyone was INFP… and zombies attacked? (woong.if.en #20)

한국판 `sp-infp-zombie`(v9, 2026-12-03 게시) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 78.6초, 장면 5개.

- 음성(eleven_v4, ElevenLabs flow ti5db7qcDgtzv1Q3rmjp, 역할별 1테이크, 총 779크레딧): 내레이터 Liam · INFP 주인공(남) Brooks sUzXYdokj3o9QQ91yPRF · INFP 주인공(여) Kate · 확성기 Jerry B.(`megaphone()` 효과). 좀비 신음·비명은 한국판 클립 재사용(`lines/z*.wav`, `s*.wav`).
- `split.py`: 생성 단어 시각 + 문장 사이 가장 조용한 10ms 지점에서 자름(`-ss`/`-t`는 `-i` 앞). Scribe 전사 = 대본 일치.
- `build_audio.py`: 내레이션·대사 1.05배, 대사별 활성 RMS -18dBFS, 한국판 효과음 그대로, BGM 없음.
- 현지화: 몽실이 → Mochi, 지식iN → r/zombies 게시글 검색 결과, 포박 칩 12m → 40 ft, 사원증 → STAFF ID, 구조대 → RESCUE, 대피소 → SHELTER, 좀비 상담소 → ZOMBIE THERAPY, 치료제 접종 안내 → FREE CURE, 엔딩 → "Which type is next? / Tell us in the comments".
- 장면 점검에서 고친 것: 사연 칩·'Backstories' 칩 폭 줄임(가장자리 잘림), 대피소·상담소·대기 간판 글자 크기·위치, 털어놓기 말풍선 크기, 엔딩 문구 한 줄화(겹침).
- 커버: 장면 5(index 5) 전용 썸네일 → `cover_INFP_zombie_EN.jpg`. 글꼴 Inter.
- 렌더: `npm i` → `bash build.sh` → `python3 build_audio.py` → `render.py 0,2,4` / `render.py 1,3` (2워커) → `python3 mix.py`.
