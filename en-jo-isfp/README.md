# [EN #44] What if everyone was ISFP… in Joseon Korea? (woong.if.en)
Korean `../jo-isfp` code (Korean views 304,033, posted 2026-12-23), on-screen text/captions/voice in English. 77.7s, 6 scenes, no BGM (synth SFX only).
- Localization: 조선시대 -> Joseon Korea, 조회 -> court (5 AM), 성은이 망극하옵니다 -> "We are honored, Your Majesty!!", 국밥 -> stew (12 dish labels in English), sign "KING WANTED / WAKE UP / AT 5 AM".
- Voice (eleven_v4, flow BpC0YTlE8hJbK4nehK1w, 1 take per role, generations_count 1, 162+139+51+83 = 435 credits): narrator Liam TX3LPaxmHKxFdv7VOQHJ · king Jerry B. TxWZERZ5Hc6h9dGxVmXa · rebel leader Adam IRHApOXLvnW57QJPQH2P · servant Lip DGqQmo441r9TwJq0migX. Choir = the same line recorded by 3 voices, pitch-layered.
- Order: `python3 split.py` (TTS word-time gaps, quietest point, -ss/-t before -i) -> `python3 build_audio.py` -> `bash go.sh "scene:sec,..."` (preview) -> `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 1,3,5` -> `python3 mix.py` -> `python3 check_audio.py <mp4>` -> `python3 thumb.py 1.2`. `npm i` needed (three).
- `en.py`: one-shot KO->EN text patch (already applied). Font Inter.
- Audio check: dialogue windows -23..-14 dB, no two consecutive <= -27 dB, max -1.3 dB, mean -18.6 dB.
- Output: woongif_ISFP_joseon_EN.mp4, cover_ISFP_JOSEON_EN.jpg, contact_sheet.jpg (2s interval).
