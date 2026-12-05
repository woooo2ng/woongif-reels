# [EN] What if everyone was ESTP? (woong.if.en #19)

한국판 ep4-estp(ESTP 본편, 코드 없음)를 영상 보고 다시 만든 영어판(ep4-estp/en 초안을 새 규칙으로 보강). 약 51초, 장면 9개.
- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션(audio/v1~v9.mp3, 장면별 1테이크). 자막 시점은 무음 구간(silencedetect)과 일치 확인.
- 이번 보강: 글꼴 Inter, 한국 시리즈 번호 칩(#004) 제거, 타이틀 크기 축소(화면 안에 들어오게), 'Mind Games 101' 라벨 화면 안쪽으로, 전용 썸네일 thumb.py → cover_ESTP_EN.jpg.
- 빌드: index.html = head.html + scenes_a.js + helpers.js + common.js + scenes_b.js + scenes_c.js. `npm i` → `python3 -m http.server 8125` → `python3 render.py 0,2,4,6,8` / `python3 render.py 1,3,5,7` → `python3 mix.py`.
- 검사: 완성본 1초 단위 평균 -15~-26dB(문장 사이 쉼 몇 초만 -29~-35dB, 2초 연속 없음), max -1.2dB.
