import json
C=[["ISFP 꼬시는 법.","첫 번째,\n들이대지 마세요.","\"저, 그쪽 좋아해요!\"\n했더니,","ISFP가, 사라졌어요."],
["답장 재촉도,\n하지 마세요.","\"자요?\" \"바빠요?\"\n\"화났어요?\"","물음표가\n하나 올 때마다,","호감도가,\n뚝뚝 떨어져요."],
["그럼 밀당은요?","일부러\n답장을 안 했더니,","ISFP는, \"아, 나한테\n관심 없구나.\" 하고,","혼자 마음을 접었어요.","5분 만에요.","제일 안 돼요."],
["데이트 신청은,\n의외로 잘 받아 줘요.","거절을, 못 하거든요.","그런데 호감도가\n제일 많이 오른 건,","\"피곤하면,\n다음에 볼까요?\"","했을 때예요."],
["진짜 통하는 건,\n대놓고 다정한 거예요.","손 시리다고 했더니,","지나가듯 말한 빵을,","ISFP는,\n심장이 멈췄어요.","핫팩을 주고,","기억했다가 사 오고."],
["칭찬도, 하나 해 주세요.","\"오늘 옷, 예쁘네요.\"","ISFP는, \"아, 네.\"\n하고 말았는데,","버스에서도,","침대에서도,","그 말만 생각해요."],
["그렇게 천천히,\n옆에 있었더니,","어느 날 ISFP가,","\"저, 그쪽이,","ISFP한테\n침대 다음이면,","사람 중에선,\n1등이에요.","먼저 와서 앉았어요.","침대 다음으로 좋아요.\""],
["ISFP 공략,\n세 줄 요약.","들이대지 말고,","재지 말고,","대놓고 다정하게.","지금 떠오르는\nISFP가 있다면,","저장해 두세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
def f(s,w,n=0): return [x for x in M[s] if x[0].startswith(w)][n][1]
CA[1].append(f(1,'호감도가'));CA[2].append(f(2,'제일'));CA[3].append(f(3,'했을'));CA[4]+=[f(4,'핫팩'),f(4,'기억')];CA[5]+=[f(5,'침대'),[x[1] for x in M[5] if x[0]=='그'][-1]];CA[6]+=[f(6,'먼저'),f(6,'침대')];CA[7].append(f(7,'저장'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
