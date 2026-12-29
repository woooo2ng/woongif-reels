import json
C=[["ISFJ가 사랑에 빠지면?","그 사람이 한 말을,\n전부 기억해요.","\"아, 립밤 다 썼네.\"","다음 날, 책상 위에\n립밤이 있어요.","\"원 플러스 원이라서요.\"","원 플러스 원,\n아니었어요."],
["톡이 오면, 1초 만에\n답을 다 써요.","그런데, 안 보내요.","너무 빠르면,\n부담스러울까 봐요.","10분을, 꾹 참고\n보내요.","\"앗, 지금 봤어요!\""],
["ISFJ도, 티를 내요.","그 사람이 물을\n마시러 가면, 같이 가요.","그리고,\n옆에 서 있어요.","끝이에요.","아주, 크게 내요."],
["둘이 밥을 먹기로 하면,\n전날 미리 가 봐요.","주차는 되는지,\n의자는 편한지,","그리고 당일엔,\n이렇게 말해요.","\"저도, 여기 처음이에요.\"","그때, 사장님이 나와요.","\"어? 어제 오신 분!\"","시끄럽진 않은지."],
["그런데 ISFJ는,\n자기 얘기는 안 해요.","\"뭐 못 드시는 거 있어요?\"","\"저는, 다 괜찮아요!\"","사실, 오이를\n못 먹어요.","그 사람이 냉면을\n좋아한다고 해서, 온 거예요."],
["며칠 뒤, 그 냉면집에\n또 갔어요.","그 사람이, 주문을 해요.","\"저, 말한 적 없는데…\"","\"지난번에,\n다 골라내시길래요.\"","늘 기억해 주기만 하던\nISFJ를, 누가 기억해 준 거예요.","지나가듯 한 말까지\n기억해 준다면,","그건, 좋아하는 거예요.","\"하나는,\n오이 빼 주세요.\""],
["여러분 주변의 ISFJ는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
f=lambda s,w:next(x[1] for x in M[s] if x[0].startswith(w))
CA[2].append(f(2,'아주'));CA[3].append(f(3,'시끄'));CA[5].append(f(5,'"하나는'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
