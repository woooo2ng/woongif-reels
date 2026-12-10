# 한국판 sp-istj-zombie 코드의 화면 글씨를 영어로 치환 (한 번만 실행)
import re
def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: print('MISSING', path, repr(a)); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
sub('head.html', [("'Noto Sans CJK KR',sans-serif", "'Inter',sans-serif"), ("'\"Noto Sans CJK KR\"'", "'\"Inter\"'")])
sub('scenes.js', [
 ("fillText('번호표',w/2,25)", "fillText('TICKET',w/2,25)"),
 ("fillText('감염 접수',w/2,175)", "fillText('INTAKE',w/2,175)"),
 ("lab='현재 번호'", "lab='NOW SERVING'"),
 ("fillText('감염 접수',w/2,74)", "fillText('INTAKE',w/2,74)"),
 ("fillText('번호표 ▶',w/2,141)", "fillText('TAKE ▶',w/2,141)"),
 ("labelSprite('감염 접수',", "labelSprite('INTAKE',"),
 ('<div class="tag">ISTJ × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ISTJ인데</div><div class="title3 out">좀비 사태가 터진다면?</div>',
  '<div class="tag">ISTJ × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was ISTJ</div><div class="title3 out">and zombies attacked?</div>'),
 ("['#ffffff','전입신고 안내'],['#dff0ff','민원 서류 발급'],['#ffe4e4','좀비 사태 행동 요령'],['#fff4c8','번호표를 뽑아 주세요']",
  "['#ffffff','Change of Address'],['#dff0ff','Permits & Records'],['#ffe4e4','Zombie Outbreak Info'],['#fff4c8','Please take a number']"),
 ("fillText('행복동 주민센터',520,130)", "fillText('COUNTY SERVICES',520,130)"),
 ("fillText('민원 접수 09:00 ~ 18:00',520,180)", "fillText('Open 9:00 AM – 6:00 PM',520,180)"),
 ("<i>긴급재난문자</i> 지금", "<i>EMERGENCY ALERT</i> now"),
 ("[행정안전부] 좀비 사태 발생. 전 국민 외출을 금지합니다.", "Zombie outbreak. All residents must stay indoors."),
 ("11월 23일 (월)", "Mon, Nov 23"), ("<h1>오늘 일정</h1>", "<h1>Today's Plan</h1>"),
 ("기상 ✔", "Wake up ✔"), ("</i>출근</p>", "</i>Work</p>"), ("</i>점심</p>", "</i>Lunch</p>"), ("</i>헬스</p>", "</i>Gym</p>"), ("</i>좀비 사태</p>", "</i>Zombies</p>"),
 ("chip('일정에 없던 일 발생',180)", "chip('Not on the schedule',180)"),
 ("labelSprite('안내',", "labelSprite('INFO',"), ("fillText('안내',w/2,86)", "fillText('INFO',w/2,86)"),
 ("'으어어어!!'", "'Uhhhh!!'"), ("'…으어?'", "'…Uhh?'"), ("'…으어.'", "'…Uhh.'"),
 ("'번호표 뽑으세요'", "'Take a number'"), ("'순서대로 해야죠'", "'In order'"),
 ("chip('대기 인원 47명',1110)", "chip('Waiting: 47 people',1110)"), ("chip('AM 8:59 · 그래도 출근',200)", "chip('AM 8:59 · Still at work',200)"),
 ("'행복동 주민센터 · 민원 창구'", "'COUNTY SERVICES · WINDOW 3'"),
 ("fillText('업무 종료',w/2,160)", "fillText('CLOSED',w/2,160)"), ("fillText('내일 09:00 접수',w/2,218)", "fillText('Back tomorrow 9:00',w/2,218)"),
 ("<h1>감염 신청서</h1><p>물으실 분 성함 <span></span></p><p>동·호수 <span></span></p><p>감염 사유 <span></span></p><p>신분증 사본 <span>□ 첨부</span></p><p>신청인 서명 <span class=\"scr\"></span></p>",
  "<h1>Infection Form</h1><p>Name <span></span></p><p>Address <span></span></p><p>Reason <span></span></p><p>Photo ID <span>□ attached</span></p><p>Signature <span class=\"scr\"></span></p>"),
 ("div('stampR','반려')", "div('stampR','DENIED')"), ("'으어':''", "'uhh':''"),
 ("<small>물린 사람</small><b>0명</b></div><div><small>대기 좀비</small><b>0명</b>", "<small>Bitten</small><b>0</b></div><div><small>Zombies waiting</small><b>0</b>"),
 ("sb.textContent=fmt(cnt)+'명'", "sb.textContent=fmt(cnt)"),
 ("<small>좀비 사태</small><b>1년째</b></div><div><small>물린 사람</small><b style=\"color:#2a9d5c\">0명</b>", "<small>Outbreak</small><b>Year 1</b></div><div><small>Bitten</small><b style=\"color:#2a9d5c\">0</b>"),
 ("div('yr out','1년 후')", "div('yr out','One year later')"),
 ("div('end1 out','다음 좀비편은?')", "div('end1 out','Which type is next?')"), ("div('end2 out','팔로우하고 기다려 주세요')", "div('end2 out','Tell us in the comments')"),
])
sub('top.js', [(".title3{position:absolute;left:0;right:0;text-align:center;top:640px;font-size:96px;letter-spacing:-4px}", ".title3{position:absolute;left:0;right:0;text-align:center;top:640px;font-size:78px;letter-spacing:-2px}"),
 (".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:110px}", ".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:92px;white-space:nowrap}"),
 (".stampR{position:absolute;left:540px;top:700px;border:16px solid #e2332d;color:#e2332d;font-size:190px;", ".stampR{position:absolute;left:380px;top:700px;border:16px solid #e2332d;color:#e2332d;font-size:130px;")])
