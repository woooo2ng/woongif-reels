import json
C=[["INTP가 사랑에 빠지면?","본인만, 몰라요.","\"왜 자꾸,\n저 사람 생각이 나지?\"","그래서, 검색을 해요.","그 사람 말고, 자기를요."],
["영상을 보니까,\n전부 자기 얘기예요.","열 개 중에,\n열 개가 맞아요.","INTP는, 결론을 내려요.","\"우연이네.\""],
["INTP는, 남의 일을\n잘 기억 못 해요.","옆자리 동료 생일은,\n3년째 까먹어요.","그런데 그 사람이\n지난달에 먹은 점심은,","전부 기억나요."],
["좋아하면 보통,\n눈을 피하잖아요.","INTP는,\n몰래 계속 쳐다봐요.","그러다 눈이 마주치면,\n고장 나요."],
["그러다 어느 날, 깨달아요.","\"아. 나, 좋아하네.\"","보통은, 설레죠.","INTP는,\n세상이 무너져요.","\"큰일 났다.","이제 엄청,\n피곤해지겠다.\""],
["INTP는, 네 컷 사진을\n이해 못 해요.","\"폰으로 찍으면,\n공짜잖아요.\"","그런 INTP가, 토끼\n머리띠를 쓰고 있어요.","그 사람이 물었어요.","\"네. 이해는, 안 돼요.\"","\"한 번 더, 찍을까요?\"","INTP가 이해 안 되는 걸,\n같이 하고 있다면,","그건, 좋아하는 거예요.","\"이런 거,\n이해 안 된다면서요?\""],
["여러분 주변의 INTP는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
f=lambda s,w:next(x[1] for x in M[s] if x[0].startswith(w))
CA[2].append(f(2,'전부'));CA[4].append(f(4,'이제'));CA[5].append(f(5,'"이런'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
