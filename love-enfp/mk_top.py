import json
C=[["ENFP가 사랑에 빠지면?","온몸에서, 티가 나요.","좋아하는 사람이\n\"안녕하세요\" 인사만 해 줘도,","집에 가는 내내 춤을 춰요."],
["비밀이라면서, 친구한테 말해요.","\"너만 알아야 돼.\"","그 말을, 17명한테 했어요."],
["그 사람이 등산을 좋아한대요.","ENFP는 산을 싫어해요.","근데 벌써, 산꼭대기예요."],
["톡은 열 줄을 썼다가,\n다 지우고 한 줄만 보내요.","\"넹ㅋㅋ\"","답장이 1분만 늦어도,\n머릿속은 긴급 특보예요."],
["티 안 내려고, 모르는 척도 해 봤어요.","2초 참았어요."],
["그런데 진짜 고백하려니까,\n그 말 많던 ENFP가, 말을 못 해요.","\"저… 진짜로, 좋아해요.\"","그 사람이 웃었어요.","\"알아요. 17명이 말해 줬어요.\""],
["여러분 주변의 ENFP는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));CA[0].append(json.load(open('marks.json'))[0][12][1])  # 긴 문장은 자막만 둘로 나눔
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MK__',json.dumps([[w[1] for w in s] for s in json.load(open('marks.json'))])))
