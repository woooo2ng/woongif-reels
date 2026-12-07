import re
def sub(fn, pairs):
    s=open(fn,encoding='utf-8').read()
    for a,b in pairs:
        assert a in s, (fn,a)
        s=s.replace(a,b)
    open(fn,'w',encoding='utf-8').write(s)
sub('scenes.js',[
 ('ENTJ × 무인도편','ENTJ × 無人島編'),('온 세상이</div>','もし世界中が</div>'),('ENTJ인데</div>','ENTJで、</div>'),('무인도에 떨어진다면?</div>','無人島に流れ착いたら？</div>'.replace('착','着')),
 ("'(주)무인도 본사'","'株式会社 無人島 本社'"),
 ("'코코넛',w/2","'ココナッツ',w/2"),("'수출 1호',w/2","'輸出1号',w/2"),("'(주)무인도',w/2","'(株)無人島',w/2"),
 ("'무인도 탈출 로드맵'","'無人島 脱出ロードマップ'"),
 ("[['1주차','거점 확보'],['2주차','식량 체계화'],['3주차','수출 개시'],['4주차','탈출']]","[['1週目','拠点確保'],['2週目','食料の仕組み化'],['3週目','輸出開始'],['4週目','脱出']]"),
 ("chip('표류 3분째')","chip('上陸3分後')"),
 ("'끼끼'","'キキッ'"),("'이달의 사원'","'今月のMVP'"),("'끼끼 사원'","'キキさん'"),
 ("chip('원숭이 정규직 0마리')","chip('サル正社員 0匹')"),("`원숭이 정규직 0 → <b>${nn}</b>마리`","`サル正社員 0 → <b>${nn}</b>匹`"),
 ("chip('무인도 2일째 · AM 4:59')","chip('無人島2日目 · 4:59')"),("'무인도 2일째 · <b>AM 5:00</b> 갓생 시작'","'2日目 <b>5:00</b> · 朝活スタート'"),
 ("{text:'채용 중',size:2.5},{text:'경력 무관',size:1.55}","{text:'急募',size:2.5},{text:'未経験歓迎',size:1.45}"),
 ("chip('무인도 2일째 · 구조 신호')","chip('無人島2日目 · 救助信号')"),("'구조 신호 → <b>채용 공고</b>'","'救助信号 → <b>求人広告</b>'"),
 ("chip('무인도 3주째')","chip('無人島3週目')"),("'탈출 <b>0</b>명 · 수출 <b>1,200</b>개'","'脱出 <b>0</b>人 · 輸出 <b>1,200</b>個'"),
 ("'…네?'","'……はい？'"),("chip('구조대원 1명 → 신입 사원 1명')","chip('救助隊員1人 → 新入社員1人')"),("stp.textContent='합격'","stp.textContent='内定'"),
 ("['리조트 오픈 예정','(주)무인도 → 매각 완료']","['リゾート開業予定','(株)無人島 → 売却済み']"),("labelSprite('SOLD'","labelSprite('売却済'"),
 ("chip('무인도 30일째')","chip('無人島30日目')"),
 ("e1.textContent='다음 무인도편은?'","e1.innerHTML='次の無人島編、<br>どのタイプがいい？'"),("e2.textContent='팔로우하고 기다려 주세요'","e2.textContent='コメントで教えてね'"),
 ('"Noto Sans CJK KR"','"Noto Sans CJK JP"'),
])
sub('head.html',[("'Noto Sans CJK KR'","'Noto Sans CJK JP'"),('"Noto Sans CJK KR"','"Noto Sans CJK JP"')])
sub('top.js',[('.title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:104px','.title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:88px'),
 ('.end1{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:118px','.end1{position:absolute;left:0;right:0;top:600px;text-align:center;font-size:100px'),
 ('.end2{position:absolute;left:0;right:0;top:820px','.end2{position:absolute;left:0;right:0;top:900px'),
 ('ENTJ 대사는 코랄','ENTJ 대사는 코랄')]) if False else None
