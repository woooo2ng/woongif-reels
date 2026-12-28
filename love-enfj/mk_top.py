import json
C=[["ENFJ가 사랑에 빠지면?","안 물어봤는데,\n다 알려 줘요.","\"저 밥 먹으러 가요!\"","\"저 밥 먹었어요!\"","\"저 이제, 커피 마셔요!\""],
["그런데 그 사람은,\n몰라요.","ENFJ는 원래,\n모두한테 다정하거든요.","떨리는 마음으로,\n커피를 줬는데,","\"역시, 다들 챙기시네요.\""],
["그래서, 직진해요.","\"주말에,\n둘이서 밥 먹어요.\"","\"아, 회식이요?\"","\"아니요. 둘이요.\"","\"아, 다른 분들은\n늦게 오세요?\""],
["퇴근 인사까지 했는데,","그 사람이,\n야근을 한대요.","ENFJ는, 가방을\n다시 내려놨어요.","\"아, 저도,\n일이 남았네요.\"","남은 일은, 없어요."],
["그런데 ENFJ는,\n자기가 힘든 날엔,","\"저요? 괜찮아요!\"","웃으면서 말하니까,\n다들 믿었어요.","말을 안 해요."],
["그 사람만, 안 믿었어요.","\"오늘, 힘들었죠?\"","\"어떻게, 알았어요?\"","\"톡에, 느낌표가\n없어서요.\"","모두한테 웃어 주는\nENFJ가,","힘들다는 말을\n꺼낸다면,","그건, 좋아하는 거예요."],
["여러분 주변의 ENFJ는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
f=lambda s,w:next(x[1] for x in M[s] if x[0].startswith(w))
CA[4].append(f(4,'말을'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
