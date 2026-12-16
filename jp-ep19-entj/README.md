# [JP] もし世界中がENTJだったら？ (woong_if #34)

한국판 ep19-entj(본편 #019, 한국 조회수 27위 약 15만) 코드를 일본어로 재구성(영어판 en-ep19-entj의 구조 참고). 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(장면별 한국어 역번역 포함). 86.4초, 장면 8개(지하철 장면 제외, 한국판도 영상에서 뺌), BGM 없음·효과음만.

- 화면 글씨: `ja.py`가 `../ep19-entj/*.js`의 한글을 일본어로 치환해 `index.html` 생성(글꼴 Noto Sans CJK JP, 자막 직접 줄바꿈 + `white-space:pre-line`). 현지화: 붕어빵→たい焼き, 김치찌개→洋食屋のカレー, 썸→いい感じ, 윷놀이→お正月のゲーム, 원→円.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(generations_count 1, flow RtDE7pmmnkUpkCxicF04, 약 330크레딧, 재생성 없음). 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd, 1.12배속) / ENTJ Akio shima(BSPow8LcoXJ0UVg1ws3x) / 손님 Sato(kzpmPsjen3reh7rf4N6r) / 요리 손님 Takeru(mWOVfPBSOPWsUxKpIoEg) / 합창 Tetsu(MCeSRA6qoxUn6XL5DiCp) / 친구 Nao(iTqcz0mjbxzCZAfsqojU). `raw/*.mp3` 원본 포함. 내레이션 Scribe 전사 = 음성용 대본 일치.
- 자르기: `split.py` = Scribe/TTS 단어 시각 근처의 silencedetect 무음 구간 중앙에서 컷(-ss/-t는 -i 앞), 클립 -20dB 정규화 → `build_audio.py`(장면별 음성·효과음·timing) → `mix.py`.
- 빌드: `npm i` → `python3 split.py` → `python3 build_audio.py` → `python3 ja.py` → `python3 shot.py ...` → `python3 render.py 0,3,7` & `python3 render.py 1,4,5,6,8` → `python3 mix.py` → `python3 check_audio.py woongif_JP_034_ENTJ.mp4` → `python3 thumb.py`(index_thumb.html = index.html + 타이틀 확대 CSS).
- 소리 검사: 대사 창 -26~-13dB, -27dB 이하 2연속 없음, 최대 -1.3dB (PASS).
- 최종 영상 `woongif_JP_034_ENTJ.mp4`, 커버 `thumb_ENTJ_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
