import json
C=[["ENFP 꼬시는 법.","첫 번째,\n착각하지 마세요.","ENFP가,\n하트를 보냈어요.","\"혹시,\n나 좋아하나?\"","그런데 부장님한테도,\n하트.","택배 기사님한테도,\n하트예요."],
["밀당도, 하지 마세요.","일부러,\n답장을 안 했어요.","지금쯤, 애타겠죠?","ENFP는, 벌써 까먹고,","폰만 보고 있는 건,","신나게 놀고 있어요.","저예요."],
["제일 안 되는 건,\n말리는 거예요.","\"저, 붕어빵 장사\n해 볼까요?\"","\"그거,\n남는 거 없어요.\"","신나서 흔들던\n두 팔이,","축, 처졌어요."],
["그럼\n이렇게 해 보세요.","\"좋은데요?\n저는, 팥 담당할게요.\"","5분 만에,\n가게 이름까지 지었어요.","그리고 다음 날,\n까먹었어요.","그래도, 같이\n신나 했던 사람은,","안 까먹어요."],
["ENFP가,\n혼잣말을 했어요.","\"아, 바다 보고 싶다.\"","그냥, 한 말이에요.","그런데, \"토요일에\n갈래요?\" 했더니,","벌써,\n튜브를 불고 있어요."],
["칭찬은,\n아끼지 마세요.","\"웃는 거 예뻐요.\n얘기도 재밌어요.\"","\"아, 그만해요!\"\n하면서,","의자를,\n더 가까이 당겨요."],
["고백은,\n그냥 솔직하게요.","\"저, 그쪽 좋아해요.\"","1초 만에,\n답이 왔어요.","\"저도요!","사실, 같이\n할머니 할아버지","된 것까지,\n상상했어요.\""],
["ENFP 공략,\n세 줄 요약.","재지 말고,","말리지 말고,","솔직하게.","지금 떠오르는\nENFP가 있다면,","저장해 두세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
def f(s,w,n=0): return [x for x in M[s] if x[0].startswith(w)][n][1]
CA[1]+=[f(1,'신나게'),f(1,'저예요')];CA[2].append(f(2,'축'));CA[3].append([x[1] for x in M[3] if x[0]=='안'][-1]);CA[6].append(f(6,'된'));CA[7].append(f(7,'저장'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
