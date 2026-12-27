# [EN] ENFJ war (woong.if.en #46) — "What if everyone was ENFJ… and war broke out?"

Korean `../war-enfj` code (v5 breakup version, letter airlift), on-screen text/captions/voice in English. ~82s, 8 scenes, no BGM (synth SFX only). Font Inter.

- Localization: 인스타 아이디 -> Instagram handle, 데프콘 투 -> DEFCON 2, '응 잘 지내.' -> "I'm fine." (the period is the joke), 7번 -> #7, 카톡 UI -> iMessage-style thread.
- Voice (eleven_v4, flow izDxsQiiUWpvO0hG1UY0, 1 take per role, generations_count 1, ~524 credits): narrator Liam TX3LPaxmHKxFdv7VOQHJ · general Jerry B. TxWZERZ5Hc6h9dGxVmXa · enemy general Adam IRHApOXLvnW57QJPQH2P · soldier/staff Lip DGqQmo441r9TwJq0migX · soldier #7 Brooks sUzXYdokj3o9QQ91yPRF · girlfriend Kate bshPAWYM9E3kueiqa6gJ. Group shout reused from the Korean take (language-free).
- Order: `npm i` -> `python3 split.py` (cuts at the real silent gap of each take; TTS word times can drift ~0.25 s, -ss/-t before -i) -> `python3 build_audio.py` -> `bash build.sh` -> `python3 shot.py ...` -> `WK=0 python3 render.py 0,3,5,6` & `WK=1 python3 render.py 1,2,4,7` -> `python3 mix.py` -> `python3 check_audio.py woongif_ENFJ_war_EN.mp4`
- `en.py`: one-shot KO->EN text patch (already applied).
- Cover: cover_ENFJ_war_EN.jpg (cover scene S[9], title + crying generals).
