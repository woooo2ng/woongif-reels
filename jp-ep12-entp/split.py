# 내레이션 1테이크(raw/nar.mp3, eleven_v4 Sun-taro) → 장면별 클립(audio/vN.mp3) + 자막 시작(CAPT) + voice.json
# 규칙: -ss/-t는 반드시 -i 앞. 장면 경계 = silencedetect 무음 구간(장면 사이 가장 긴 무음) 안쪽에서 앞뒤 여백만 남기고 트림.
import subprocess, json, re, sys
SP = 1.12
LEADPAD, TAILPAD = 0.06, 0.12       # 클립 앞뒤에 남기는 자연 무음(원본 초)
SCENES = [
 ["もし世界中が、イーエヌティーピーだったら？","みんなドーパミン不足で、","ふつうの速さじゃ、もどかしくて見られません。","だから世界中の映画館は、","ぜんぶにばいそくで上映しています。"],
 ["試験勉強はしないで、","勉強法を、3時間も検索します。","そして試験の前の晩、","全員、天才になります。"],
 ["新しい趣味は、まず道具をフルセットでそろえます。","そして、みっかご、ぜんぶフリマで売ります。","私が売ったギターは、","町を一周して、私のところに戻ってきました。"],
 ["みんな討論が大好きで、飲み会もすぐ、討論会になります。","今夜のテーマは、猫が人間サイズなら、どっちが勝つか。","最後は、店長まで参戦していました。"],
 ["グループラインにお知らせが届くと、ネタ返信が、300個つきます。","お知らせはネタに埋もれて、だれも気づきませんでした。"],
 ["ふだんは、ふざけてばかりですが、","友達がぬれぎぬを着せられると、急に真面目になります。","そのよく回る口で、","仲間を最後まで守ります。"],
 ["あなたのまわりのイーエヌティーピーは、どんな人？","コメントで、タグしてね！"],
]
words = [w for w in json.load(open('raw/scribe_words.json')) if w['type'] == 'word']
chars = []   # (char, start, end)
for w in words:
    n = len(w['text'])
    for k, ch in enumerate(w['text']):
        chars.append((ch, w['start'] + (w['end']-w['start'])*k/n, w['start'] + (w['end']-w['start'])*(k+1)/n))
full = ''.join(c[0] for c in chars)
script = ''.join(''.join(s) for s in SCENES).replace(' ', '')
assert full.replace(' ', '') == script, ('전사≠대본', full[:60], script[:60])
# 파트 시작/끝 문자 인덱스
idx = 0; part_start = []; scene_end = []
for sc in SCENES:
    ps = []
    for p in sc: ps.append(idx); idx += len(p)
    part_start.append(ps); scene_end.append(idx-1)
def sil(d):
    o = subprocess.run(['ffmpeg','-hide_banner','-i','raw/nar.mp3','-af',f'silencedetect=noise=-38dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    s = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; e = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)]
    return list(zip(s, e))
big = sil(0.3); small = sil(0.1)
tot = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','raw/nar.mp3']))
# 장면 경계: 장면 마지막 글자 끝 ~ 다음 장면 첫 글자 시작 사이에서 가장 긴 무음
bounds = []
for i in range(len(SCENES)-1):
    a = chars[scene_end[i]][2]; b = chars[part_start[i+1][0]][1]
    cand = [(e-s, s, e) for s, e in big if s < b+0.3 and e > a-0.3]
    assert cand, ('경계 무음 없음', i)
    L, s, e = max(cand); bounds.append((s, e)); print('boundary', i, round(s,2), round(e,2), 'len', round(L,2), 'scribe', round(a,2), round(b,2))
    assert L >= LEADPAD+TAILPAD+0.1
starts = [0.0] + [e-LEADPAD for s, e in bounds]
ends = [s+TAILPAD for s, e in bounds] + [tot]
V = []; capt = {}; bad = []
for i in range(len(SCENES)):
    a, b = max(0.0, starts[i]), min(tot, ends[i]); L = b-a; out = f'audio/v{i+1}.mp3'
    af = f'afade=t=in:d=0.01,afade=t=out:st={max(0,L-0.04):.3f}:d=0.04,atempo={SP}'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',af,'-ar','48000','-ac','1','-b:a','192k','audio/_t.mp3'],check=True)
    o = subprocess.run(['ffmpeg','-i','audio/_t.mp3','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1)); g = -20 - mv
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/_t.mp3','-af',f'volume={g:.2f}dB,alimiter=limit=0.89','-ar','48000','-ac','1','-b:a','192k',out],check=True)
    o2 = subprocess.run(['ffmpeg','-i',out,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv2 = float(re.search(r'mean_volume: ([-\d.]+)', o2).group(1))
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out]))
    V.append(round(d,3))
    cs = [0.0]
    for p in range(1, len(SCENES[i])):
        ws = chars[part_start[i][p]][1]
        c = [e for s, e in small if ws-0.5 < e < ws+0.2 and s > a]
        t = (max(c, key=lambda e: -abs(e-ws)) if c else ws-0.12) - 0.03
        cs.append(round((t-a)/SP, 2))
    capt[str(i)] = cs
    ok = mv2 > -35 and abs(d - L/SP) < 0.15
    if not ok: bad.append(i+1)
    print(f'v{i+1}', f'{a:.2f}-{b:.2f}', f'dur {d:.2f}', f'mean {mv2} dB', 'OK' if ok else 'FAIL', cs)
json.dump(V, open('voice.json','w')); print(V, round(sum(V),2), 'FAILED' if bad else 'all ok', bad)
s = open('top.js').read()
s = re.sub(r'/\*CAPT\*/.*?/\*END\*/', lambda m: '/*CAPT*/'+json.dumps(capt)+'/*END*/', s); open('top.js','w').write(s)
