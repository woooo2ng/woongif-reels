import json
C=[["ESTJ가 사랑에 빠지면?","매일 오후 1시에,\n영양제를 줘요.","1분도, 안 늦어요.","그런데 이유를,\n말을 안 해 줘요.","그 사람은, 자기가\n어디 아픈 줄 알았어요."],
["ESTJ는, 관심 없으면,\n잔소리도 안 해요.","동료가 3일째\n라면을 먹어도,","그 사람이,\n한 번 먹으면,","\"국물은 남겨요.","\"맛있게 드세요.\"","물은요?","채소는요?\""],
["친구가, 밀당을 하래요.","\"답장을,\n좀 늦게 해 봐.\"","그래서 ESTJ는,\n톡을 보냈어요.","\"답장은, 3시간 뒤에\n드리겠습니다.\""],
["ESTJ는, 식단을\n3년 동안 지켰어요.","회식 때도,\n닭가슴살이에요.","그런데 그 사람이,","ESTJ가,\n일정표를 꺼냈어요.","\"마침, 오늘이\n치킨 먹는 날이네요.\"","\"치킨 먹을래요?\" 했어요."],
["그런데 어느 날,\n1시가 됐는데,","감기로,\n처음 결근했거든요.","그 사람은,\n시계만 계속 봤어요.","ESTJ가 안 왔어요."],
["다음 날 1시, 이번엔\n그 사람이 왔어요.","\"드세요.\"","늘 챙기기만 하던 ESTJ는,\n고장 났어요.","\"이걸, 왜 저한테…\"","\"매일 주셨잖아요.\"","\"저도, 같은 이유예요.\"","ESTJ가, 매일 같은 시간에\n챙겨 준다면,","그건, 좋아하는 거예요."],
["여러분 주변의 ESTJ는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
f=lambda s,w:next(x[1] for x in M[s] if x[0].startswith(w))
CA[1]+=[f(1,'"맛있게'),f(1,'물은요'),f(1,'채소는요')];CA[3].append(f(3,'"치킨'));CA[4].append(f(4,'이에스'))
for a,b in zip(C,CA): assert len(a)==len(b),(a,b)
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MW__',json.dumps([[w[0] for w in s] for s in M],ensure_ascii=False)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
