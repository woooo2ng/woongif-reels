import re, json
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:80]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)
rep('head.html', [("font-family:'Noto Sans CJK KR',sans-serif;", "font-family:'Inter',sans-serif;"),
 ("letter-spacing:-1px;word-break:keep-all}", "letter-spacing:-0.5px;word-break:normal;white-space:pre-line}"),
 ("font-size:62px;line-height:1.32", "font-size:56px;line-height:1.3"),
 ("const FONT='\"Noto Sans CJK KR\"';", "const FONT='\"Inter\"';")])
CAPS = {
 0: ["What if an ISTP and an ENFP\nwere a couple?"],
 1: ["When the ENFP sends\na whole essay,", "the ISTP replies\nwith one letter."],
 2: ["Every weekend, the ENFP\nbegs to go out,", "and the ISTP swears home\nis the best place."],
 3: ["When she asks for photos,", "the ENFP strikes\na hundred poses,", "and the ISTP takes\nexactly one."],
 4: ["When she asks,\n\"Notice anything different?\"", "the ISTP has never\nonce gotten it right."],
 5: ["When they fight, the ENFP\nwants empathy,", "and the ISTP shows up\nwith a solution."],
 6: ["He says, \"Why even bother?\"", "Then he wins her\nthe plushie anyway."],
 7: ["When she seems a little down,", "the guy who said\n\"Do we have to?\"", "is the first one\nputting on his shoes."],
 8: ["A loud ENFP and a quiet ISTP,", "and somehow, it's\nthe perfect balance."],
}
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const CAPS=\{.*?\n\};", lambda m: 'const CAPS=' + json.dumps({str(k): v for k, v in CAPS.items()}, ensure_ascii=False) + ';', s, count=1, flags=re.S)
s = s.replace("// ===== #006 궁합편: ISTP×ENFP 커플이라면? (한 커플 시점) =====", "// ===== [EN] couples edition: ISTP x ENFP (one couple) =====")
open('top.js', 'w', encoding='utf-8').write(s)
rep('scenes.js', [
 # S0
 ("['그래서 내가!!','근데 있잖아~','대박이지?!','들어 봐 들어 봐','ㅋㅋㅋㅋㅋ','아 그리고!!']", "['So then I said!!','Okay but listen~','Isn\\'t it crazy?!','Wait wait listen','LOLOLOL','Oh and also!!']"),
 ('<div class="tag">#007 궁합편</div>', '<div class="tag">What if</div>'),
 ('style="font-size:150px;top:500px;color:#fff">커플이라면?</div>', 'style="font-size:112px;top:510px;color:#fff">were a couple?</div>'),
 ("'대화 비율 ENFP 99 : ISTP 1'", "'Talk ratio ENFP 99 : ISTP 1'"),
 # S1
 ("자기야 오늘 진짜 대박인 일 있었는데 들어 봐!! 아침에 버스 탔는데 ㅋㅋㅋㅋ", "Babe something CRAZY happened today!! so I got on the bus and LOL"),
 ("그래서 내가 뭐라고 했게?? 진짜 상상도 못 할걸 ㅋㅋㅋㅋㅋ 아 웃겨", "And guess what I said?? You will NEVER guess lol so funny"),
 ("아 그리고 저녁에 뭐 먹을까?? 떡볶이? 파스타?? 둘 다?!! 빨리 골라 줘 ♥♥", "Oh and what should we eat tonight?? Tacos? Pasta?? Both?!! Pick fast ♥♥"),
 ("자기야?? 보고 있지?? ㅋㅋㅋ", "Babe?? You're seeing this right?? lol"),
 ("자기 ♥", "Babe ♥"),
 ("'1글자'", "'1 letter'"),
 ("`보낸 글자 ${chars.toLocaleString()}자 · 답장 대기 중…`:'보낸 글자 1,240자 · 받은 답장 1자'", "`Sent: ${chars.toLocaleString()} chars · waiting…`:'Sent: 1,240 chars · Got: 1 char'"),
 ("'응'", "'k'"),
 # S2
 ("'현관 →'", "'Door →'"),
 ("`토요일 AM 11:00 · 소파째 끌려가는 중 ${Math.round(pr*100)}%`", "`Dragged out, couch and all ${Math.round(pr*100)}%`"),
 ("'나가자~!!'", "'Let\\'s go out~!!'"), ("'집이 최고…'", "'Home is best…'"),
 # S3
 ("'포토존'", "'PHOTO SPOT'"), ("'찰칵'", "'Click'"), ("'이것도! 이것도!'", "'This one too!'"),
 ("'찍은 사진 1장'", "'1 photo taken'"), ("'머리 잘림'", "'Head cut off'"),
 ("`ENFP 포즈 ${poses}개 · ISTP 사진 ${t<SHOT?0:1}장`", "`ENFP poses: ${poses} · ISTP photos: ${t<SHOT?0:1}`"),
 # S4
 ("'나 뭐 달라진 거 없어?'", "'Notice anything different?'"), ("'음…'", "'Um…'"), ("'…머리 감았어?'", "'…Did you wash your hair?'"), ("'뭐?!!'", "'WHAT?!!'"),
 ("'정답: 앞머리 0.5cm 자름'", "'Answer: new bangs'"), ("'오답 · 생명 위험'", "'Wrong · Life in danger'"),
 # S5
 ("'해결책'", "'Solutions'"), ("['1. 원인 분석','2. 재발 방지','3. 다음엔 안 늦음']", "['1. Root cause','2. Prevention','3. Won\\'t be late again']"),
 ("'내 맘 알아?!'", "'Do you get me?!'"), ("'그래서 해결책은'", "'So the solution is…'"), ("'공감해 달라고!!'", "'I need empathy!!'"),
 ("'공감 0% · 해결책 100%'", "'Empathy 0% · Solutions 100%'"),
 # S6
 ("'오락실'", "'ARCADE'"), ("'인형뽑기'", "'CLAW'"), ("'아 또 실패ㅠ'", "'Failed again…'"), ("'그런 걸 왜 해'", "'Why even bother?'"), ("'헐 대박!!'", "'No way!!'"),
 ("'인형 뽑기 · ENFP 7번째 실패':t<BACK?`ENFP 화장실 간 사이 · ISTP ${money.toLocaleString()}원째`:'ISTP 쓴 돈 23,000원 · \"그냥 됐어\"'",
  "'Claw machine · ENFP fail #7':t<BACK?`ENFP in the restroom · ISTP spent $${money/1000}`:'ISTP spent $23 · \"Whatever.\"'"),
 ("'그냥 됐어'", "'Whatever.'"),
 # S7
 ("'벚꽃 보러 갈래?'", "'Cherry blossoms?'"), ("'굳이?'", "'Do we have to?'"), ("'…알겠어'", "'…Okay.'"), ("'가자.'", "'Let\\'s go.'"),
 ("'꺄!! 가자!!'", "'Yay!! Let\\'s go!!'"), ("'슝~'", "'WHOOSH'"), ("'현관'", "'DOOR'"),
 ("'토요일 AM 11:00 · 벚꽃 시즌':t<CUT?'ENFP 시무룩 감지 · ISTP 출동':'끌려간 거리 0m · 스스로 나감'", "'Sat 11 AM · Cherry blossom season':t<CUT?'ENFP sad · ISTP dispatched':'Dragged: 0 ft · Left on his own'"),
 # S8
 ("'꺄 재밌다!!'", "'Wheee!!'"), ("'ㅎㅎ'", "'hehe'"), ("`균형 ${bal}%`", "`Balance ${bal}%`"),
 # S9
 ('여러분 주변의<br><span style="color:${C_I}">ISTP</span>×<span style="color:${C_E}">ENFP</span> 커플은<br>어떤가요?', 'Do you know an<br><span style="color:${C_I}">ISTP</span>×<span style="color:${C_E}">ENFP</span> couple<br>like this?'),
 ("ISTP×ENFP 커플 친구를 태그해 주세요!", "Tag an ISTP × ENFP couple!"),
])
