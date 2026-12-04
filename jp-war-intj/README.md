# INTJ 전쟁편 — 日本語版 (woong_if #16) 「もし世界中がINTJで、戦争が起きたら？」

영어판 `../en-war-intj`(한국판 `war-intj` v3 = 저장소에 코드 없음, 영상 기반 재구성본) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(약 103.6초, 장면 5개). 대본·역번역·현지화 메모·일본어 검토 반영: `script_ja.md`.
(지난 세션의 미커밋 jp-war-intj가 저장소에 없어 영어판에서 처음부터 다시 만듦)

- **BGM 없음**: 효과음(포성·북·군화·바람·찢는 소리·고양이 야옹·그르렁)만 build_audio.py에서 합성
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow G0jJqidSSJ6sfXkmuXM2): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 병사 Sato · 적 병사 Takeru. 속삭임·무전은 [whispering] 태그 + build_audio.py 무전 필터
- 순서: `raw/*.mp3`(역할별 원본) → `python3 split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB) → `python3 ja.py`(한 번, 적용됨) → `python3 build_audio.py`(내레이션 1.12배속·대사 1.1배속) → `bash build.sh` → `python3 shot.py ...` → `WK=0 python3 render.py 0,4` & `WK=1 python3 render.py 1,2,3` → `python3 mix.py` → `woongif_JP_016_INTJ_war.mp4`
- 검사: `python3 soundcheck.py woongif_JP_016_INTJ_war.mp4`(FAIL 0, max -1.3dB) · contact_sheet.jpg(2초 간격 7x8) · 커버 `python3 thumb.py` → `thumb_INTJ_war_JP.jpg`
- 장면 점검에서 고친 것: 타이틀 3줄 위치(tag 150·1줄 215·2줄 345·3줄 570), 타이틀 페이드·카메라를 일본어 n1 길이(endOf)에 맞춤, 지면 「射程」 글씨가 근접 컷에서 잘려 짧게, 자막 중복 깜빡임 방지(`nx[0]-L[idx][0]<0.6`)
