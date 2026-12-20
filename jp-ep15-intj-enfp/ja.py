# 한국판 ep15-intj-enfp 코드 → 일본어판 글씨 교체 (한 번 실행). CAPT는 build_voice.py가 만든 capt.json
import re, json
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:80]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)
rep('head.html', [("font-family:'Noto Sans CJK KR',sans-serif;", "font-family:'Noto Sans CJK JP',sans-serif;"),
 ("letter-spacing:-1px;word-break:keep-all}", "letter-spacing:-0.5px;word-break:normal;white-space:pre-line}"),
 ("const FONT='\"Noto Sans CJK KR\"';", "const FONT='\"Noto Sans CJK JP\"';")])
CAPS = json.load(open('caps_ja.json', encoding='utf-8'))
CAPT = json.load(open('capt.json'))
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const CAPS=\{.*?\n\};", lambda m: 'const CAPS=' + json.dumps(CAPS, ensure_ascii=False) + ';', s, count=1, flags=re.S)
s = re.sub(r"const CAPT=\{.*?\};", lambda m: 'const CAPT=' + json.dumps({str(i): CAPT[i] for i in range(7)}) + ';', s, count=1)
s = s.replace("// ===== #015 궁합편: INTJ♂ × ENFP♀ 커플이라면? (한 커플 시점) =====", "// ===== [JP] #015 相性編: INTJ彼氏 × ENFP彼女 (한 커플 시점, 일본어판) =====")
open('top.js', 'w', encoding='utf-8').write(s)
PIC1="['pic','#ffd9a8']"
rep('scenes.js', [
 ('font-size:132px;top:330px;letter-spacing:-4px"><span style="color:${C_J}">INTJ</span><span style="font-size:90px">♂</span>×<span style="color:${C_E}">ENFP</span><span style="font-size:90px">♀</span>',
  'font-size:118px;top:330px;letter-spacing:-2px"><span style="color:${C_J}">INTJ</span><span style="font-size:76px">彼氏</span>×<span style="color:${C_E}">ENFP</span><span style="font-size:76px">彼女</span>'),
 ('style="font-size:150px;top:500px;color:#fff">커플이라면?</div>', 'style="font-size:130px;top:490px;color:#fff">カップルなら？</div>'),
 ("titleUI('#015 궁합편')", "titleUI('相性編')"),
 ("'고백 계획서 v12.pptx'", "'告白プラン_v12.pptx'"), ("'성공 확률'", "'成功率'"), ("'장소 후보'", "'場所候補'"),
 ("['① 한강 공원','② 전시회','③ 단골 카페']", "['① 河川敷','② 展覧会','③ 駅前のカフェ']"),
 ("'우리 그냥 사귈래?'", "'もう付き合っちゃう？'"), ("'…응.'", "'…うん。'"), ("'고백 계획서 v12'", "'告白プラン v12'"),
 ("['D-day: 90일 차','장소: 한강 공원','멘트 47개 준비']", "['Dデー: 90日目','場所: 河川敷','セリフ47個 準備ずみ']"),
 ("'와르르'", "'ガラガラ'"),
 ("`고백 준비 ${d}일째`", "`告白準備 ${d}日目`"),
 ("'만난 지 3일':'만난 지 3일 · 계획서 사용 0회'", "'出会って3か月':'出会って3か月・プラン使用 0回'"),
 ("'여름 바다'", "'夏の海'"), ("'기차로 2시간!'", "'電車で2時間！'"),
 ("'어!! 바다 보러 가자!!'", "'あっ!! 海行こう!!'"), ("'…지금 자유시간이네. 가자.'", "'…今、自由時間だな。行こう。'"),
 ('오늘 데이트 코스<small>by INTJ</small>', '今日のデートコース<small>by INTJ</small>'),
 ('<span class="tm">11:00</span>전시회<span class="ok">예매 ✔</span>', '<span class="tm">11:00</span>展覧会<span class="ok">予約 ✔</span>'),
 ('<span class="tm">13:00</span>파스타 맛집<span class="ok">예약 ✔</span>', '<span class="tm">13:00</span>パスタの名店<span class="ok">予約 ✔</span>'),
 ('<span class="tm">14~18시</span>자유시간 (즉흥용)</div>', '<span class="tm">14-18時</span>自由時間（即興用）</div>'),
 ('<span class="tm">19:00</span>저녁 + 산책<span class="ok">예약 ✔</span>', '<span class="tm">19:00</span>夕食＋散歩<span class="ok">予約 ✔</span>'),
 ('<span class="tm" style="font-size:44px">14~18시</span>자유시간 (즉흥용)<span class="ok" style="color:#c2307a">지금 ✔</span>', '<span class="tm" style="font-size:44px">14-18時</span>自由時間<span class="ok" style="color:#c2307a">今 ✔</span>'),
 ("'즉흥 데이트: 계획대로 진행 중'", "'即興デート：計画どおり進行中'"),
 ("'해결책'", "'解決策'"), ("['① 이직하기','② 대화 녹음','③ 인사팀 신고']", "['① 転職する','② 会話を録音','③ 人事に報告']"),
 ("'팀장님이 나한테… ㅠㅠ'", "'課長がまた私に…'"), ("'해결 말고 공감해 달라고!!'", "'解決じゃなくて共感してほしいの!!'"),
 ("'공감 대화법'", "'共感トーク術'"),
 ('공감 공부 노트 · INTJ', '共感の勉強ノート・INTJ'), ('공감 = "그랬구나"', '共感 =「そっか」'),
 ('※ 해결책 말하기 금지', '※ 解決策は言わない'), ('※ 표정: 진지하게', '※ 表情：まじめに'),
 ("['나 커피 쏟았어','버스 놓쳤어','택배 안 왔어','배고파','나 오늘 예뻐?']", "['コーヒーこぼした','バス乗り遅れた','荷物が届かない','おなかすいた','私、今日かわいい？']"),
 ("'그랬구나.'", "'そっか、つらいね。'"), ("bE('ㅋㅋㅋㅋㅋㅋ'", "bE('ちょっとｗｗ'"),
 ("'해결책 3개 · 공감 0개'", "'解決策 3つ・共感 0'"), ("'AM 2:00 · 공감 공부 중'", "'AM 2:00・共感を勉強中'"),
 ("`\"그랬구나\" ${n}회`", "`「そっか」 ${n}回`"),
 ("['ㅋㅋㅋㅋㅋ','대박!!','건배~!','2차 가?','노래방 콜!!','사진 찍자!!']", "['ｗｗｗｗｗ','マジで!!','かんぱ〜い！','二次会行く？','カラオケ行こ!!','写真撮ろ!!']"),
 ("'배 아픈 사람 맞아?'", "'本当におなか痛い人？'"), ("'아야… 나 배 아파서 먼저 갈게~'", "'いたた…おなか痛いから先帰るね〜'"),
 ("'친구 모임 1시간째':'연기력 0점 · 배터리 충전 중'", "'友だちの集まり 1時間目':'演技力 0点・充電中'"),
 ("'사과문'", "'謝罪文'"), ("'흥!'", "'ふん！'"), ("'ㅋㅋㅋㅋ 이게 뭐야'", "'ｗｗｗ何これ'"), ("'…사과문입니다.'", "'…謝罪文です。'"),
 ('<h1>사 과 문</h1><div class="sub">작성자: INTJ · 총 3장</div>', '<h1>謝罪文</h1><div class="sub">作成者：INTJ・全3枚</div>'),
 ('1. 원인 분석', '1. 原因分析'), ('2. 내 잘못 3가지', '2. 私のミス3つ'),
 ('· 답장 늦음 · 말투가 딱딱함 · 기념일 착각', '・返信が遅い ・口調が固い ・記念日を勘違い'),
 ('3. 재발 방지 대책', '3. 再発防止策'), ('· 기념일 캘린더 등록 완료 ✔<br>· 답장 30분 이내 원칙', '・記念日をカレンダー登録ずみ ✔<br>・返信は30分以内の原則<br>・口調をやわらかく（検討中）'),
 ("'사과문 3장 · 정독 중':'사과문 3장 · 화 풀리는 데 10초'", "'謝罪文3枚・熟読中':'謝罪文3枚・許すまで10秒'"),
 ("['ㅋㅋㅋㅋㅋㅋ'],['점심 뭐 먹었어?'],['pic','#ffd9a8'],['이거 봐 고양이!!'],['pic','#d8d0c8'],['너무 귀엽지 ㅠㅠ'],['뭐해??'],['바빠?'],['나 지금 버스!'],['옆 사람 코 골아 ㅋㅋㅋ'],['보고 싶다~'],['답장해!!!']",
  "['ｗｗｗｗｗｗ'],['お昼なに食べた？'],['pic','#ffd9a8'],['見て！ねこ!!'],['pic','#d8d0c8'],['かわいすぎる〜'],['なにしてるの？？'],['忙しい？'],['今バス！'],['隣の人いびきｗｗｗ'],['会いたいなぁ〜'],['返信してー！！！']"),
 ('>ㅇㅇ</div>', '>りょ</div>'), ("(…나 사랑하긴 하나)", "(…私のこと好きなのかな)"),
 ('>알림 설정</div>', '>通知設定</div>'),
 ("[['가족방','#ffd9a8',0],['회사 팀방','#c9d4e8',0],['동기 단톡','#d9fbe9',0],['동아리','#ece2ff',0],['친구들','#fff4c2',0],['동네 모임','#d6ecff',0],['ENFP ♥',C_E,1]]",
  "[['家族','#ffd9a8',0],['職場グループ','#c9d4e8',0],['同期グループ','#d9fbe9',0],['サークル','#ece2ff',0],['友だち','#fff4c2',0],['町内会','#d6ecff',0],['ENFP ♥',C_E,1]]"),
 ("`오늘 보낸 카톡 ${n}개`", "`今日のLINE ${n}件`"), ("'알림 켜진 사람: 1명'", "'通知オンの人：1人'"),
 ("'우리 나중에 강아지 이름 뭐로 해~?'", "'将来飼う犬の名前、何にする〜？'"), ("'잠깐만.'", "'ちょっと待って。'"),
 ('▦ 우리 10년 계획.xlsx', '▦ 二人の10年計画.xlsx'), ('<td>연도</td><td>계획</td>', '<td>年</td><td>計画</td>'),
 ('1주년 여행 (예약 ✔)', '1周年旅行（予約ずみ ✔）'), ('같이 살 동네 정하기', '一緒に住む町を決める'), ('<td>같이 살기</td>', '<td>同居開始</td>'),
 ('강아지 입양<br><span style="font-size:30px;color:#777">이름 후보:</span> <span class="nm">콩이</span> <span class="nm">두부</span> <span class="nm">감자</span>', '犬を迎える<br><span style="font-size:30px;color:#777">名前候補：</span> <span class="nm">もち</span> <span class="nm">だいふく</span> <span class="nm">ポテト</span>'),
 ('ENFP 즉흥 여행용 예산', 'ENFPの即興旅行 予算'),
 ("'AM 1:00 · 통화 중':'즉흥 질문 1개 · 계획 10년치'", "'AM 1:00・通話中':'思いつきの質問 1つ・計画 10年分'"),
 ('여러분 주변의<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_E}">ENFP</span> 커플은<br>어떤가요?', 'みなさんのまわりの<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_E}">ENFP</span><br>カップルは？'),
 ('>댓글에 태그해 주세요!<', '>コメントでタグ付けしてね！<'),
])
