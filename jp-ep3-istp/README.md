# #003 ISTP — 日本語版 (woong_if #2)

영어판(ep3-istp/en) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판.
`index.html` = head.html + caps.js + helpers.js + scenes_b.js + scenes_c.js + scenes_d.js (`bash build.sh`)
caps.js의 vt()가 영어판 대사 길이(VOICE_EN)에 맞춰 짠 장면 타이밍을 일본어 대사 길이로 늘이거나 줄인다.
목소리: ElevenLabs Sun-taro (ujUcDW4TqX87xpsTzJZd), eleven_v4, 1테이크 → split.py(-ss를 -i 앞에)로 자름
렌더: `python3 -m http.server 8132` → `python3 render.py 0,2,4,6,8,10` / `python3 render.py 1,3,5,7,9` → `python3 mix.py`
썸네일: `python3 thumb.py` → thumb_ISTP_JP.jpg
