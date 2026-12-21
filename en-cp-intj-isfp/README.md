# [EN] What if an INTJ and an ISFP were a couple? (woong.if.en #41)

Korean original: couple INTJ♂×ISFP♀ (`../cp-intj-isfp`, Korean views ~76k, rank 36). Code copied; on-screen text translated by `en.py`, Inter font. ~61.5 s, 6 scenes (Korean final order 0,1,2,3,5,6 — cold-war scene 4 stays in code but is not in the video), sfx only.
- Voice: eleven_v4 Liam (TX3LPaxmHKxFdv7VOQHJ), one take (flow g3oVcTtdDl5OENgptVfW, 420 credits, generations_count 1). `build_voice.py` cuts at the 14 silencedetect gaps (= 15 paragraphs), `-ss/-t` before `-i`, no speed-up; audio files named by scene index (v1..v4,v6,v7).
- Order: `python3 build_voice.py` -> `sh build.sh` -> `python3 shot.py ...` -> `PORT=8170 python3 render.py 0,2,5` & `PORT=8171 python3 render.py 1,3,6` -> `python3 sfx.py` -> `python3 mix.py` -> `python3 check_audio.py <mp4>` -> `python3 thumb.py` (cover). `npm i` needed (three).
