import json
C=[["INFJ가 사랑에 빠지면?","좋아하는 사람이 인사했는데,\n못 본 척했어요.","그리고 3초 만에,\n후회해요."],
["INFJ는 원래,\n남의 마음을 잘 읽어요.","친구가 괜찮다고 해도,\n안 괜찮은 걸 바로 알아요."],
["그런데 그 사람이\n나를 좋아하는지는,","\"밥 먹었어요?\"","이 한마디를,\n새벽까지 분석해요.","도저히 모르겠어요."],
["그래서, 티를 안 내요.","그 사람이 다른 사람이랑\n웃고 있어도,","속은, 난리예요.","표정은 평온해요."],
["너무 티를 안 내서,\n그 사람은 몰라요.","오히려, 자기를\n싫어하는 줄 알아요."],
["결국 그 사람이,\n물어봤어요.","\"혹시, 저 싫어하세요?\"","INFJ는 놀라서,\n처음으로 크게 말했어요.","\"아니요! 그 반대예요!\"","말하고 나서,\n본인이 제일 놀랐어요."],
["여러분 주변의 INFJ는,\n사랑에 빠지면 어떤가요?","댓글에 태그해 주세요!"]]
CA=json.load(open('capt.json'));M=json.load(open('marks.json'))
CA[2].append(M[2][5][1]);CA[3].append(M[3][10][1])  # 긴 문장은 자막만 나눔
t=open('top_tpl.js').read()
open('top.js','w').write(t.replace('__CAPS__',json.dumps(C,ensure_ascii=False)).replace('__CAPT__',json.dumps(CA)).replace('__MK__',json.dumps([[w[1] for w in s] for s in M])))
