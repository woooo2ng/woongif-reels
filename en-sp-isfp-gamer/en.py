# 한국판 sp-isfp-gamer 코드의 화면 글씨를 영어로 치환 (한 번만 실행)
import re
def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: print('MISSING', path, repr(a)); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
sub('head.html', [("'Noto Sans CJK KR',sans-serif", "'Inter',sans-serif"), ("'\"Noto Sans CJK KR\"'", "'\"Inter\"'")])
sub('helpers.js', [
 ('ISFP × 프로게이머편</div><div class="title1 out" style="color:${C_P}">ISFP가</div><div class="title2 out" style="color:#fff">롤 프로게이머가</div><div class="title3 out">된다면?</div>',
  'WHAT IF… ISFP × PRO GAMER</div><div class="title1 out" style="color:${C_P}">ISFP</div><div class="title2 out" style="color:#fff">became a</div><div class="title3 out">pro gamer?</div>'),
])
sub('top.js', [("W[0]+(inn?' 속마음':'')", "W[0]+(inn?' (thoughts)':'')"),
 ("c:['감독'", "c:['Coach'"), ("u:['서포터'", "u:['Support'"), ("d:['해설'", "d:['Caster'"), ("t:['팀원'", "t:['Teammate'"), ("k:['팀원'", "k:['Teammate'"), ("p:['기자'", "p:['Reporter'")])
sub('scenes.js', [
 ("'선택 완료'", "'Lock In'"), ("'전략 회의 2초 · 스킨 고르기 58초'", "'Strategy talk 2 sec · Picking a skin 58 sec'"),
 ("'봄꽃 요정 스킨'", "'Spring Fairy skin'"), ("'카운터 픽'", "'Counter pick'"), ("'예쁨 100%'", "'Cuteness 100%'"), ("'승률 72% · 기본 스킨'", "'72% win rate · default skin'"),
 ("'선택 완료!'", "'Locked in!'"), ("btn.textContent=dn?'Locked in!':'선택'", "btn.textContent=dn?'Locked in!':'Lock in'"),
 ("hpbar('서포터'", "hpbar('Support'"), ("hpbar('대포'", "hpbar('Cannon'"),
 ("div('camtag','서포터'),t2=div('camtag','ISFP 원딜')", "div('camtag','Support'),t2=div('camtag','ISFP · Carry')"),
 ("'<b>대포 미니언</b> = 돈 많이 주는 미니언'", "'<b>Cannon minion</b> = gives lots of gold'"), ("'+돈'", "'+Gold'"),
 ("chip('괜찮아요 1번',690)", "chip('\"It\\'s fine\" ×1',690)"),
 ("'괜찮아요 3번 · 진짜 괜찮음 0번':`괜찮아요 ${nc}번`", "'\"It\\'s fine\" ×3 · Actually fine ×0':`\"It\\'s fine\" ×${nc}`"),
 ("hpbar('적'", "hpbar('Enemy'"), ("'해설위원'", "'Caster'"),
 ("'<b>점멸</b> = 순간이동 비상기'", "'<b>Flash</b> = emergency teleport'"), ("'칭찬 1번 · 벽에 쓴 점멸 1번'", "'Compliments ×1 · Flash into a wall ×1'"), ("'1 대 3'", "'1 vs 3'"),
 ("'<b>바론</b> = 잡으면 크게 유리해지는 몬스터'", "'<b>Baron</b> = huge-advantage monster'"),
 ("'용 가자!!'", "'Dragon, go!!'"), ("'미드 밀어!!'", "'Push mid!!'"), ("'일단 빼, 빼!!'", "'Back off, back off!!'"),
 ("'바론 말한 횟수 2번 · 들린 횟수 0번'", "'Said \"Baron\" ×2 · Heard ×0'"),
 ("['탑','정글','ISFP','미드','서폿']", "['Top','Jungle','ISFP','Mid','Supp']"), ("'팀 보이스'", "'Team Voice'"),
 ("'어쨌든 우승'", "'Anyway, we won'"), ("'상상 속'", "'In their head'"), ("'준비한 소감 3분 · 실제 소감 4초'", "'Speech prepared 3 min · Speech given 4 sec'"),
 ("'다음 프로게이머는<br>어떤 MBTI?'", "'Which MBTI is the<br>next pro gamer?'"), ("'팔로우하고 기다려 주세요'", "'Follow and stay tuned'"),
 ("'A 덮은 앞머리'", "'A'"), ("'B 가르마'", "'B'"), ("'C 부드러운 웨이브'", "'C'"), ("'D 옆으로 넘긴 머리'", "'D'"),
])
sub('scenes_base.js', [("'작전 회의'", "'Strategy'")])
