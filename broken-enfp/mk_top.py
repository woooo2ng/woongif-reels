import json
C=[["좋아하는 사람 앞에서만\n고장 나는 ENFP.","처음 본 사람과도\n3초면 친해져요.","그런데 그 사람한테는,","\"안녕하세요\" 하려다,","\"안녕히 계세요\" 하고,","진짜 갔어요."],
["단톡방에선\n1분에 톡 40개.","그 사람한테는\n인사 한 줄에, 2시간.","그렇게 보낸 게,","\"안녕하새요\"예요."],
["노래방에선\n마이크를 안 놓는데,","그 사람이 들어오니까,","리모컨에 대고 불렀어요.","끝까지요."],
["그 사람이 물었어요.","\"저랑 있으면,\n불편하세요?\"","\"아니요.\n잘 보이고 싶어서요.\"","그 사람 얼굴이\n빨개지더니,","\"안녕히 계세요\" 하고,","갔어요."],
["여러분 주변의 ENFP는,\n누구 앞에서 고장 나나요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
def f(s,w,n=0): return [x for x in M[s] if x[0].startswith(w)][n][1]
CA[0].append(f(0,'진짜'));CA[1].append(f(1,'"안녕하새요'));CA[3].append(f(3,'갔어요'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
