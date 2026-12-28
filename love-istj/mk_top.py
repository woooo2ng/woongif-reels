import json
C=[["ISTJ가 사랑에 빠지면?","톡 하나 보내는 데,\n30분이 걸려요.","\"내일 회의, 몇 시예요?\"","사실, 알고 있어요.","그냥, 말 걸고 싶었어요."],
["답장이 오면,\n질문만 해요.","\"점심 드셨어요?\"","관심 없는 게 아니에요.","뭐라고 받아쳐야 할지,\n모르는 거예요.","\"뭐 드셨어요?\"","\"맛있었어요?\""],
["원래는, 남한테\n관심이 없어요.","옆자리 동료가\n염색을 해도, 몰라요.","그런데 그 사람은,\n앞머리만 잘라도 알아요.","하루 종일 고민하다가,\n겨우 말해요.","\"머리… 자르셨네요.\""],
["갑자기 부르는 것도,\n정말 싫어해요.","친구가\n\"지금 나올래?\" 하면,","그 사람이\n\"지금 나올래요?\" 하면,","씻었는데,\n또 씻어요.","\"나 벌써 씻었어.\""],
["ISTJ는, 티를 다\n냈다고 생각해요.","먼저 톡하고,\n머리도 알아보고,","그런데 그 사람은,\n친구한테 이렇게 말해요.","\"그분, 나한테\n관심 없는 것 같아.\"","밤에 나가기까지\n했으니까요."],
["그러다 그 사람이,\n톡을 올려 봤어요.","\"잘 들어가셨어요?\"","어제도, 그제도,","말은 서툴러도,\n하루도 안 빠지고 챙긴다면,","그건, 좋아하는 거예요.","바쁜 날에도,\n매일 와 있었어요."],
["여러분 주변의 ISTJ는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
f=lambda s,w:next(x[1] for x in M[s] if x[0].startswith(w))
CA[1]+=[f(1,'"뭐'),f(1,'"맛')];CA[3].append(f(3,'"나'));CA[4].append(f(4,'밤에'));CA[5].append(f(5,'바쁜'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
