import json
C=[["ESFP가 사랑에 빠지면?","그 사람만 빼고,","부장님한테도,","그런데 그 사람\n앞에서는,","\"…안녕하세요.\"","끝이에요.","전부한테 장난쳐요.","택배 기사님한테도."],
["그 사람이\n근처에 있으면,","별로 안 웃긴\n얘기에도,","사실, 신경은\n딴 데 가 있어요.","그 사람이 보는지만,\n보고 있어요.","옆 사람이랑,\n더 크게 놀아요.","\"아 진짜요? 대박!\""],
["퇴근할 때,\n그 사람이 물어봐요.","\"어느 쪽으로\n가세요?\"","\"어? 저도,\n그쪽이에요!\"","집은, 반대쪽이에요."],
["ESFP는, 노는 게\n제일 좋아요.","집에도,\n제일 늦게 가요.","그런데 그 사람이,","\"저요?\n아무것도 안 해요!\"","\"지금 뭐 해요?\" 하면,"],
["그런데 그 사람은,\n헷갈려요.","맨날 옆에 있는데,","나한테만,\n장난을 안 치니까요."],
["회식이 끝나고,\n둘만 남았어요.","그 사람이 물어봐요.","\"저한테는,\n왜 장난 안 치세요?\"","제일 시끄럽던 ESFP가,\n조용해져요.","\"…떨려서요.\"","모두를 웃기는 사람이,","그건, 좋아하는 거예요.","내 앞에서만\n조용해진다면,"],
["여러분 주변의 ESFP는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
def f(s,w,d=0):
    i=next(i for i,x in enumerate(M[s]) if x[0].startswith(w));return M[s][i+d][1]
CA[0]+=[f(0,'전부'),f(0,'택배')];CA[1]+=[f(1,'옆'),f(1,'"아')];CA[3].append(f(3,'"지금'));CA[4].append(f(4,'나한테만'));CA[5].append(f(5,'앞에서만',-1))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
