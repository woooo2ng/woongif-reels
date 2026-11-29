# #001 ISFP — 日本語版 (woong_if)

원본 ISFP 편(ep1-isfp)은 코드가 없어서, 한국어 영상 구도를 보고 ESTP 영어판(ep4-estp/en) 코드 틀로 다시 만든 일본어판.
`index.html` = head.html + caps.js + helpers.js + common.js + scenes.js (`bash build.sh`)
목소리: ElevenLabs "Sun-taro - Energetic Social Media & Ads" (ujUcDW4TqX87xpsTzJZd), eleven_v4, 한 번에 생성 → split.py로 무음 구간 자름 (voice.json에 장면 길이·자막 시점)
글꼴: Noto Sans CJK JP
렌더: `python3 -m http.server 8131` → `python3 render.py 0,2,4,6,8` / `python3 render.py 1,3,5,7` → `python3 mix.py` (BGM·효과음 numpy 합성 포함)
썸네일: `python3 thumb.py` → thumb_ISFP_JP.jpg
