// 만약에 소개팅 — 프로토타입
// 대본은 data/<상대>.json에 있음. 화면 코드는 대본 내용을 몰라도 돌아가게 둔다.
(() => {
'use strict';

// ===== 설정 (과금은 나중에 여기 스위치만 켬) =====
const CONFIG = {
  paywall: false,          // true면 무료 횟수 이후 잠금
  freeCount: 1,            // 무료로 할 수 있는 상대 수 (아무 MBTI나 유저가 고름)
  hiddenLocked: false,     // true면 히든 엔딩을 잠금 상태로 보여 줌
  adSlot: false,           // true면 결과 화면 아래 광고 자리 표시
  voteUrl: '/en/',            // 신청소 첫 화면 (신청소 안 /sogaeting/ 에서 돌아감)
  track: false,            // true면 /api/track으로 통계 전송 (Cloudflare 함수 붙인 뒤 켬)
};
const MBTI = ['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'];
// 지금 열려 있는 상대 (나중에 여기 추가: { mbti:'ISTP', g:'m', file:'istp-m' })
const PARTNERS_ALL = [{ mbti: 'ENFP', g: 'f', file: 'enfp-f' }, { mbti: 'ENFP', g: 'm', file: 'enfp-m' }, { mbti: 'INFP', g: 'f', file: 'infp-f' }, { mbti: 'INFP', g: 'm', file: 'infp-m' }, { mbti: 'ISFP', g: 'f', file: 'isfp-f' }, { mbti: 'ISFP', g: 'm', file: 'isfp-m' }, { mbti: 'ISTP', g: 'f', file: 'istp-f' }, { mbti: 'ISTP', g: 'm', file: 'istp-m' }, { mbti: 'INTJ', g: 'f', file: 'intj-f' }, { mbti: 'INTJ', g: 'm', file: 'intj-m' }, { mbti: 'INTP', g: 'f', file: 'intp-f' }, { mbti: 'INTP', g: 'm', file: 'intp-m' }, { mbti: 'ISTJ', g: 'f', file: 'istj-f' }, { mbti: 'ISTJ', g: 'm', file: 'istj-m' }, { mbti: 'ISFJ', g: 'f', file: 'isfj-f' }, { mbti: 'ISFJ', g: 'm', file: 'isfj-m' }, { mbti: 'INFJ', g: 'f', file: 'infj-f' }, { mbti: 'INFJ', g: 'm', file: 'infj-m' }, { mbti: 'ESTP', g: 'f', file: 'estp-f' }, { mbti: 'ESTP', g: 'm', file: 'estp-m' }, { mbti: 'ESFP', g: 'f', file: 'esfp-f' }, { mbti: 'ESFP', g: 'm', file: 'esfp-m' }, { mbti: 'ENTP', g: 'f', file: 'entp-f' }, { mbti: 'ENTP', g: 'm', file: 'entp-m' }, { mbti: 'ESTJ', g: 'f', file: 'estj-f' }, { mbti: 'ESTJ', g: 'm', file: 'estj-m' }, { mbti: 'ESFJ', g: 'f', file: 'esfj-f' }, { mbti: 'ESFJ', g: 'm', file: 'esfj-m' }, { mbti: 'ENFJ', g: 'f', file: 'enfj-f' }, { mbti: 'ENFJ', g: 'm', file: 'enfj-m' }, { mbti: 'ENTJ', g: 'f', file: 'entj-f' }, { mbti: 'ENTJ', g: 'm', file: 'entj-m' }];

const OPEN = ['INTJ','INTP','ENTP','INFJ','ENFP','INFP'];
const PARTNERS = PARTNERS_ALL.filter(p => OPEN.includes(p.mbti));
const IMG = '/sogaeting/';
const $ = s => document.querySelector(s);
// 신청소와 같은 기기 ID (주민 등록·결과 저장에 씀)
let voter; try { voter = localStorage.getItem('wf_voter'); if (!voter) { voter = crypto.randomUUID(); localStorage.setItem('wf_voter', voter); } } catch { voter = ''; }
async function api(path, body) {
  const r = await fetch('/api/en/' + path, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify({ ...body, voter }) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.error || 'Something went wrong. Try again.'); e.status = r.status; throw e; }
  return d;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k, d) { try { const v = localStorage.getItem('sgten_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sgten_' + k, JSON.stringify(v)); } catch {} },
};

// ===== 통계 (서버 붙이면 /api/track으로 쌓임, 지금은 실패해도 무시) =====
const sid = Math.random().toString(36).slice(2, 10);
function track(ev, data = {}) {
  if (!CONFIG.track) return;
  const body = JSON.stringify({ ev, sid, t: Date.now(), ...data });
  try { navigator.sendBeacon ? navigator.sendBeacon('/api/track', body) : fetch('/api/track', { method: 'POST', body, keepalive: true }).catch(() => {}); } catch {}
}

// ===== 화면 전환 =====
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === 'scr-' + id));
  if (window.Snd && Snd.ctx) $('#snd').classList.toggle('on', id !== 'start');
  $('#quit').classList.toggle('on', id === 'game');
  track('screen', { id });
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); }
function modal(title, text) { $('#modal-title').textContent = title; $('#modal-text').textContent = text; $('#modal-ok').textContent = 'OK'; $('#modal').hidden = false; }
$('#modal-ok').onclick = () => { $('#modal').hidden = true; };

// ===== 상태 =====
const S = { me: store.get('me', null), data: null, partner: null, score: 0, picks: {}, ending: null, run: 0 };
const params = new URLSearchParams(location.search);

// ===== 시작 =====
// ===== 입장: 로그인 없음. 내 MBTI는 기기에 저장 =====
const startBtn = $('#btn-start');
function checkResident() {
  startBtn.disabled = false;
  startBtn.textContent = viaLink && PARTNERS.some(p => p.file === viaLink) ? "Try the date your friend did" : 'Start a blind date';
  if (S.me) { $('#who-in').hidden = false; $('#who-in').innerHTML = `Playing as <b>${S.me === 'unknown' ? '???' : S.me}</b> · <a href="#" id="chg-me">change</a>`; $('#chg-me').onclick = e => { e.preventDefault(); Snd.init(); show('me'); }; }
  startBtn.onclick = () => { Snd.init(); Snd.play('pop'); Snd.setMood('start'); renderPartners();
    if (!S.me) { show('me'); return; }
    if (viaLink && !viaUsed && PARTNERS.some(p => p.file === viaLink)) { viaUsed = true; tryStart(viaLink); return; }
    if (pickParam && !pickUsed) { pickUsed = true; show('partner'); pickGender(pickParam); return; }
    show('partner'); };
}
const sndBtn = $('#snd'); sndBtn.textContent = Snd.on ? '🔊' : '🔇';
sndBtn.onclick = () => { Snd.init(); sndBtn.textContent = Snd.toggle() ? '🔊' : '🔇'; track('sound', { on: Snd.on }); };
// 친구 결과 카드 링크로 들어오면(?with=enfp-f) 그 상대로 바로
const viaLink = params.get('with');
const pickParam = OPEN.includes(String(params.get('pick') || '').toUpperCase()) ? String(params.get('pick')).toUpperCase() : null;
let pickUsed = false;
let viaUsed = false;
track('open', { via: viaLink || '' });

// 내 MBTI
$('#grid-me').innerHTML = MBTI.map(m => `<button class="cell" data-m="${m}">${m}</button>`).join('');
const pickMe = m => { S.me = m; store.set('me', m); track('pick_me', { m }); renderPartners(); checkResident();
  if (viaLink && !viaUsed && PARTNERS.some(p => p.file === viaLink)) { viaUsed = true; tryStart(viaLink); return; }
  if (pickParam && !pickUsed) { pickUsed = true; show('partner'); pickGender(pickParam); return; }
  show('partner'); };
document.querySelectorAll('#grid-me .cell').forEach(b => b.onclick = () => { Snd.play('pop'); pickMe(b.dataset.m); });
$('[data-pick-me]').onclick = () => pickMe('unknown');

// 상대
function played() { return store.get('played', []); }
function renderPartners() {
  $('#grid-partner').innerHTML = MBTI.map(m => {
    const ps = PARTNERS.filter(x => x.mbti === m);
    return ps.length
      ? `<button class="cell open" data-m="${m}"><span class="face">💗</span>${m}<small>${ps.map(p => p.g === 'f' ? 'girl' : 'guy').join(' · ')}</small></button>`
      : `<button class="cell locked" data-soon="${m}"><span class="face">🔒</span>${m}<small>soon</small></button>`;
  }).join('');
  document.querySelectorAll('#grid-partner .open').forEach(b => b.onclick = () => pickGender(b.dataset.m));
  document.querySelectorAll('#grid-partner .locked').forEach(b => b.onclick = () => {
    track('want', { m: b.dataset.soon });
    modal(`${b.dataset.soon} is coming soon`, "We're counting taps. The most-wanted types get added first!");
  });
}
// 같은 MBTI 안에서 남/여 고르기
function pickGender(m) {
  const ps = PARTNERS.filter(x => x.mbti === m), dex = store.get('dex', {});
  $('#modal-title').textContent = `Which ${m}?`;
  $('#modal-text').innerHTML = `<span class="gpick">${['f', 'm'].map(g => { const p = ps.find(x => x.g === g); const best = p && dex[p.file] && dex[p.file].best;
    return p ? `<button class="gbtn" data-file="${p.file}"><img src="${IMG}img/${p.file}/smile.png" alt=""><b>${m} ${g === 'f' ? 'girl' : 'guy'}</b><small>${best ? `Your best: ${best}%` : 'Not met yet'}</small></button>`
             : `<button class="gbtn off" disabled><b>${m} ${g === 'f' ? 'girl' : 'guy'}</b><small>soon</small></button>`; }).join('')}</span>`;
  $('#modal-ok').textContent = 'Close'; $('#modal').hidden = false;
  document.querySelectorAll('#modal .gbtn[data-file]').forEach(b => b.onclick = () => { $('#modal').hidden = true; Snd.play('pop'); tryStart(b.dataset.file); });
}
function tryStart(file) {
  const p = played();
  if (CONFIG.paywall && !p.includes(file) && p.length >= CONFIG.freeCount && file !== viaLink) {
    track('paywall', { file });
    modal('Locked', 'Coming soon.');
    return;
  }
  startGame(file);
}

// ===== 게임 =====
const stage = $('#stage'), charEl = $('#char'), textEl = $('#text'), whoEl = $('#who'), nextEl = $('#next'), choicesEl = $('#choices');
let tapResolve = null, typing = null;
// 대화 넘기기: 대화창뿐 아니라 화면 아무 데나 눌러도 넘어감
function advance() {
  if (typing) { typing.skip = true; return; }
  if (tapResolve) { const r = tapResolve; tapResolve = null; taps++; store.set('taps', taps); r(); }
}
let taps = store.get('taps', 0);
$('#dialog').onclick = advance;
stage.addEventListener('click', advance);
function preload(d) { ['smile','excited','happy','blush','pout','teary','surprised'].forEach(e => { const i = new Image(); i.src = d.img + e + '.png'; }); }
// {cb:s3} → 앞 장면에서 고른 선택에 맞는 말로 바꿈
const tpl = t => String(t).replace(/\{cb:(\w+)\}/g, (_, id) => ((S.data.callbacks || {})[id] || {})[S.picks[id]] || '');
const use3D = () => !!(window.Scene3D && Scene3D.ready);
function setExpr(e, bounce = true, act) {
  if (use3D()) { Scene3D.setExpr(e, act); return; }
  const src = S.data.img + e + '.png';
  if (!charEl.src.endsWith(src)) charEl.src = src;
  if (bounce) { charEl.classList.remove('bounce'); void charEl.offsetWidth; charEl.classList.add('bounce'); }
}
async function say(who, text) {
  const run = S.run;
  if (use3D()) Scene3D.setFocus(who === 'her');
  whoEl.className = 'who' + (who === 'me' ? ' me' : who === 'nar' ? ' nar' : '');
  whoEl.textContent = who === 'me' ? 'You' : who === 'nar' ? '' : S.data.mbti;
  whoEl.style.display = who === 'nar' ? 'none' : '';
  nextEl.classList.remove('on');
  textEl.textContent = '';
  const t = { skip: false }; typing = t;
  if (who === 'her' && use3D()) Scene3D.talk(true);
  for (let i = 1; i <= text.length; i++) {
    if (t.skip) { textEl.textContent = text; break; }
    textEl.textContent = text.slice(0, i);
    if (who !== 'nar' && i % 3 === 1 && text[i - 1] !== ' ') Snd.play('tick');
    await sleep(text[i - 1] === ' ' ? 18 : 34);
  }
  if (run !== S.run) return new Promise(() => {}); // 그만두기로 나간 판
  typing = null;
  if (use3D()) Scene3D.talk(false);
  // 처음 몇 번은 '눌러서 넘기기' 안내를 크게
  nextEl.textContent = taps < 4 ? 'Tap to continue ▼' : '▼'; nextEl.classList.toggle('hint', taps < 4);
  nextEl.classList.add('on');
  await new Promise(r => { tapResolve = r; });
  if (run !== S.run) return new Promise(() => {});
}
function heart() { Snd.play('ding'); const h = $('#heart-pop'); h.classList.remove('on'); void h.offsetWidth; h.classList.add('on'); }
function setProg(i) { $('#prog').innerHTML = S.data.scenes.map((_, k) => `<i class="${k < i ? 'done' : ''}"></i>`).join(''); }
function statChip(text) { const el = $('#stat-chip'); el.classList.remove('on'); if (!text) return; el.innerHTML = text.replace(/(\d[\d,]*)/g, '<b>$1</b>'); setTimeout(() => el.classList.add('on'), 700); }
// 장면별 연출 컷 (대본의 fx)
const fxEl = $('#fx'); let menuN = 0, galN = 0;
function clearFx() { clearInterval(fxEl._typing); fxEl.innerHTML = ''; galN = 0; }
function fx(f) {
  if (!f) return;
  const [kind, arg, arg2] = f.split(':');
  if (kind === 'menu') {
    const seq = arg.split('>'); menuN++;
    const show1 = (m, i) => { if (use3D()) Scene3D.setMenu(m); fxEl.innerHTML = `<div class="menu-pill">Order changed <b>${menuN}</b>× · <b>${window.SG_TR ? SG_TR(m) : m}</b></div>`; };
    show1(seq[0]); if (seq[1]) setTimeout(() => { menuN++; show1(seq[1]); Snd.play('pop'); }, 1100);
  } else if (kind === 'gallery') {
    const to = +arg, from = galN; galN = to;
    let ph = fxEl.querySelector('.phone');
    if (!ph) { fxEl.innerHTML = '<div class="phone"><div class="scr"><div class="bar"><span>📷 Photos</span><span><b class="cnt">1</b></span></div><div class="tiles"></div></div></div>'; ph = fxEl.querySelector('.phone'); }
    const pics = [...(arg2 || '📷🌷☕🍰🌿')], tiles = ph.querySelector('.tiles'), cnt = ph.querySelector('.cnt'), cols = ['#cde9ff', '#ffe0f0', '#fff3c4', '#d8f0c8', '#e9ddff'];
    const add = Math.min(15, to) - tiles.children.length;
    for (let i = 0; i < add; i++) { const t = document.createElement('i'); t.textContent = pics[(tiles.children.length) % pics.length]; t.style.background = cols[(tiles.children.length) % 5]; t.style.animationDelay = (i * 0.05) + 's'; tiles.prepend(t); }
    let k = from || 1; const step = Math.max(1, Math.ceil((to - k) / 20)); const iv = setInterval(() => { k = Math.min(to, k + step); cnt.textContent = k; if (k >= to) clearInterval(iv); }, 40);
  } else if (kind === 'staff' || kind === 'notes' || kind === 'bus' || kind === 'cakeman' || kind === 'couple' || kind === 'umbrella' || kind === 'fireworks') {
    if (use3D()) Scene3D.special(kind);
    Snd.play(kind === 'bus' ? 'bus' : kind === 'staff' ? 'ding' : kind === 'cakeman' || kind === 'couple' ? 'whoosh' : 'tick');
  } else if (kind === 'seabus') {
    if (fxEl.querySelector('.flight')) return;
    fxEl.innerHTML = '<div class="flight"><div class="route">🚌 Bus to the beach</div><div class="meta">Leaving now · ~2 hrs · get there right before sunset</div><div class="row"><span class="left">Last bus 9:40 PM</span><span class="buy">Get on?</span></div></div>';
    Snd.play('ding');
  } else if (kind === 'ktyping') {
    fxEl.innerHTML = '<div class="kchat"><div class="khead">' + ((S.data.kakao || {}).head || "Today's Date 💗") + '</div><div class="kbody"></div><div class="kinput"><span class="kdraft"></span><i>|</i></div></div>';
    const K = S.data.kakao || {}, drafts = K.drafts || ['today was SO fu', 'did i talk too mu', 'lol home safe?', 'Had fun today :)', 'ok so'], el = fxEl.querySelector('.kdraft');
    let di = 0, ci = 0, del = false;
    fxEl._typing = setInterval(() => { const dr = drafts[di % drafts.length];
      if (!del) { ci++; el.textContent = dr.slice(0, ci); if (ci >= dr.length) del = true; }
      else { ci -= 2; el.textContent = dr.slice(0, Math.max(0, ci)); if (ci <= 0) { del = false; ci = 0; di++; } } }, 70);
  } else if (kind === 'kmsg') {
    clearInterval(fxEl._typing);
    const body = fxEl.querySelector('.kbody'), inp = fxEl.querySelector('.kdraft'); if (!body) return;
    if (inp) inp.textContent = '';
    const K = S.data.kakao || {}, pics = K.pics || ['🍰', '☕', '🧟', '🌧️', '🌊'];
    body.innerHTML += `<div class="kb mine">${K.msg || 'Today was SO fun!!!!! 🥹🥹'}</div>` + (pics.length ? '<div class="kpics mine">' + pics.map(e => `<i>${e}</i>`).join('') + '</div>' : '');
    Snd.play('ding');
  } else if (kind === 'kme') {
    const body = fxEl.querySelector('.kbody'); if (!body) return;
    body.innerHTML += `<div class="kb other">${S.lastText.replace(/^\(.*?\)\s*/, '')}</div>`;
    Snd.play('ding');
  } else if (kind === 'flight') {
    if (fxEl.querySelector('.flight')) return;
    fxEl.innerHTML = '<div class="flight"><div class="route">LAX ✈ HNL</div><div class="meta">Next Saturday · 7:10 AM · 2 adults</div><div class="row"><span class="left">4 seats left!</span><span class="buy">Book now</span></div></div>';
    Snd.play('ding');
  }
}
// 장면 전환 카드: 화면을 덮었다가 걷히면서 다음 장면
const wipe = $('#wipe');
function sceneCard(n, title, swap) {
  return new Promise(res => {
    $('#wipe-n').textContent = n; $('#wipe-t').textContent = title;
    wipe.classList.remove('out'); wipe.classList.add('in'); Snd.play('whoosh');
    setTimeout(() => { swap(); wipe.classList.add('out'); }, 650);
    setTimeout(() => { wipe.classList.remove('in', 'out'); res(); }, 1150);
  });
}
function ask(choices) {
  if (use3D()) Scene3D.setFocus(false);
  nextEl.classList.remove('on'); // 고르는 동안엔 '넘기기' 안내 숨김
  if (!fxEl.querySelector('.kchat')) clearFx(); // 카톡 화면은 선택하는 동안에도 유지
  // 선택지 순서는 매번 섞음 (제일 좋은 답이 늘 맨 위에 있어서 외우면 98%가 나오던 문제)
  const order = choices.map((_, i) => i).sort(() => Math.random() - 0.5);
  return new Promise(res => {
    choicesEl.innerHTML = (store.get('picked', 0) < 2 ? '<div class="choose-hint">💬 What would you say? Pick one</div>' : '') + order.map(i => choices[i]).map((c, k) => `<button class="choice" data-i="${order[k]}">${tpl(c.text)}</button>`).join('');
    choicesEl.querySelectorAll('.choice').forEach(b => b.onclick = () => { store.set('picked', store.get('picked', 0) + 1); choicesEl.innerHTML = ''; Snd.play('pop'); res(choices[+b.dataset.i]); });
  });
}

async function startGame(file) {
  const r = await fetch('data/' + file + '.json');
  const run = ++S.run;
  S.data = await r.json(); S.data.img = IMG + S.data.img; S.partner = file;
  api('date/play', { partner: file, me: S.me }).catch(() => {}); S.score = 0; S.picks = {}; S.tags = []; S.ending = null;
  preload(S.data);
  track('start', { file, me: S.me });
  show('game');
  const d = S.data;
  Snd.init(); Snd.setMood('cafe');
  try { await document.fonts.ready; } catch {}
  if (window.Scene3D && !Scene3D.ready && !Scene3D.failed) { Scene3D.failed = !Scene3D.init($('#c3d')); }
  if (use3D()) { Scene3D.attach(stage); Scene3D.setModel(S.data.model || S.partner); }
  const first = d.scenes[0].bg; stage.className = 'stage ' + first + (use3D() ? ' three' : ''); setProg(0);
  if (use3D()) { Scene3D.setSet(first); Scene3D.setExpr('smile', 'idle'); Scene3D.hideChar(); }
  if (use3D()) Scene3D.prewarm(d.scenes.map(x => x.bg).concat(d.endings.map(x => x.set || 'cafe')));
  setTimeout(() => Snd.play('bell'), 400);
  $('#scene-chip').textContent = d.intro.chip; statChip('');
  charEl.style.opacity = 0;
  await say('nar', d.intro.text);
  charEl.style.opacity = 1;
  for (let i = 0; i < d.scenes.length; i++) {
    const sc = d.scenes[i];
    await sceneCard(i + 1, sc.title, () => {
      if (run !== S.run) return;
      stage.className = 'stage ' + sc.bg + (use3D() ? ' three' : ''); setProg(i); Snd.setMood(sc.bg); clearFx(); menuN = 0;
      if (use3D() && (i > 0 || Scene3D.set !== sc.bg)) Scene3D.setSet(sc.bg);
    });
    if (run !== S.run) return;
    if (i === 0 && use3D()) { Snd.play('bell'); await Scene3D.enter(); }
    $('#scene-chip').textContent = `${i + 1}. ${sc.title}`;
    statChip(sc.chip || '');
    for (const l of sc.lines) { setExpr(l.expr, true, l.act); fx(l.fx); await say('her', l.text); }
    const c = await ask(sc.choices);
    if (run !== S.run) return;
    S.picks[sc.id] = c.key; S.score += c.score; S.tags.push(...(c.tags || [])); S.lastText = tpl(c.text);
    track('choice', { file, scene: sc.id, key: c.key });
    await say('me', tpl(c.text));
    if (c.score >= 2) heart(); // 좋은 선택에만 하트 (모든 선택이 플러스인 유형이 많아서)
    for (const l of c.react) { setExpr(l.expr, true, l.act); fx(l.fx); await say('her', l.text); }
  }
  if (run !== S.run) return;
  setProg(d.scenes.length);
  finish();
}

// 그만두기: 두 번 눌러야 나감 (실수 방지)
let quitAt = 0;
$('#quit').onclick = () => {
  if (Date.now() - quitAt > 2000) { quitAt = Date.now(); toast('Tap again to leave the date'); return; }
  quitAt = 0; S.run++; track('quit', { file: S.partner });
  if (typing) typing.skip = true; tapResolve = null; choicesEl.innerHTML = ''; clearFx();
  Snd.setMood('start'); renderPartners(); show('partner');
};

// ===== 엔딩 =====
function scoreRange() {
  let lo = 0, hi = 0; S.data.scenes.forEach(sc => { const s = sc.choices.map(c => c.score); lo += Math.min(...s); hi += Math.max(...s); });
  return [lo, hi];
}
function pct() {
  if (S.ending && S.ending.id === 'hidden') return 99;
  const [lo, hi] = scoreRange();
  return Math.max(12, Math.min(98, Math.round(20 + (S.score - lo) / (hi - lo) * 78)));
}
function pickEnding() {
  const E = S.data.endings;
  const hid = E.find(e => e.when && Object.entries(e.when).every(([k, v]) => S.picks[k] === v));
  if (hid && !hid.locked) return hid;
  const p = pct();
  return E.filter(e => e.minPct != null).sort((a, b) => b.minPct - a.minPct).find(e => p >= e.minPct);
}
// 고른 선택지 태그로 '너는 ○○였어'
function pattern() {
  const c = {}; S.tags.forEach(t => c[t] = (c[t] || 0) + 1);
  const pj = (c.P || 0) - (c.J || 0), ft = (c.F || 0) - (c.T || 0);
  const label = pj === 0 && ft === 0 ? 'Perfectly Balanced' : pj >= 0 ? (ft >= 0 ? 'Spontaneous Softie' : 'Chill Adventurer') : (ft >= 0 ? 'Sweet Planner' : 'Steady Realist');
  return { type: label, line: `With the ${S.data.mbti}, you were a '${label}'.` };
}
function finish() {
  const e = pickEnding(); S.ending = e;
  const p = played(); if (!p.includes(S.partner)) { p.push(S.partner); store.set('played', p); }
  
  track('ending', { file: S.partner, end: e.id, score: S.score });
  Snd.setMood('end'); Snd.duck(3); Snd.play(e.id);
  const locked = e.id === 'hidden' && (CONFIG.hiddenLocked || e.locked);
  $('#end-chip').textContent = e.chip || `Date with the ${S.data.mbti}: over`;
  $('#end-char').src = S.data.img + (e.expr || 'smile') + '.png';
  // 도감 기록
  const dex = store.get('dex', {}), cur = dex[S.partner];
  const prev = Array.isArray(cur) ? { ends: cur, best: 0 } : (cur || { ends: [], best: 0 });
  dex[S.partner] = { mbti: S.data.mbti, g: S.data.gender, ends: [...new Set([...prev.ends, e.id])], best: Math.max(prev.best || 0, pct()) }; store.set('dex', dex);
  const es = $('.end-stage'); es.classList.toggle('three', use3D());
  if (use3D()) {
    Scene3D.attach(es); Scene3D.setSet(e.set || 'cafe'); Scene3D.setFocus(false);
    if (e.special) Scene3D.special(e.special);
    $('.end-stage .hidcard')?.remove();
    if (e.special && e.special.startsWith('h_') && !locked) { const hc = Scene3D.hidCard(e.special); const im = document.createElement('img'); im.className = 'hidcard'; im.src = hc.src; im.style.borderColor = hc.edge; es.appendChild(im); }
    if (e.special !== 'istj') Scene3D.setExpr(e.expr || 'smile', e.act);
  }
  $('#end-name').textContent = `${e.emoji} ${e.name}`;
  const isChat = e.lines.some(l => l.startsWith('"'));
  const D = i => 0.3 + i * 0.75;
  if (locked) $('#end-lines').innerHTML = '<p>You found the hidden ending!</p><p>Unlock it to see.</p>';
  else if (isChat) {
    // 카톡 화면: 따옴표 대사는 ENFP 메시지, 나머지는 회색 안내
    const av = S.data.img + 'smile.png';
    $('#end-lines').innerHTML = '<div class="kakao">' + e.lines.map((l, i) => l.startsWith('"')
      ? `<div class="msg" style="animation-delay:${D(i)}s"><div class="av" style="background-image:url('${av}')"></div><div><div class="nm">${S.data.mbti}</div><div class="bb">${l.replace(/^"|"$/g, '')}</div></div></div>`
      : `<div class="nar" style="animation-delay:${D(i)}s">${l}</div>`).join('') + '</div>' +
      `<p class="end-punch" style="animation-delay:${D(e.lines.length)}s">${e.punch}</p>`;
    e.lines.forEach((l, i) => { if (l.startsWith('"')) setTimeout(() => Snd.play('ding'), D(i) * 1000); });
  } else $('#end-lines').innerHTML = e.lines.map((l, i) => `<p style="animation-delay:${D(i)}s">${l}</p>`).join('') +
      `<p class="end-punch" style="animation-delay:${D(e.lines.length)}s">${e.punch}</p>`;
  const st = $('#end-stat'); st.textContent = e.stat; st.style.animationDelay = `${0.6 + e.lines.length * 0.75}s`;
  show('ending');
}

// ===== 결과 카드 =====
function dexHTML() {
  const dex = store.get('dex', {}), d = S.data, me = dex[S.partner] || { ends: [] }, got = me.ends || [];
  const ends = d.endings.map(e => `<i class="${got.includes(e.id) ? 'on' : ''}" title="${e.name}">${got.includes(e.id) ? e.emoji : '?'}</i>`).join('');
  const rows = Object.values(dex).filter(x => x && x.mbti).sort((a, b) => b.best - a.best);
  const done = new Set(rows.map(x => x.mbti)); const people = rows.length;
  const grid = MBTI.map(m => { const r = rows.filter(x => x.mbti === m).sort((a, b) => b.best - a.best)[0]; return `<b class="${r ? 'on' : ''}">${m}${r ? `<small>${r.best}%</small>` : ''}</b>`; }).join('');
  const rank = rows.slice(0, 3).map((x, i) => `<li><span>#${i + 1}</span><b>${x.mbti} ${x.g === 'm' ? 'guy' : x.g === 'f' ? 'girl' : ''}</b><em>${x.best}%</em></li>`).join('');
  return { ends, grid, rank, n: got.length, total: d.endings.length, people };
}
$('#btn-result').onclick = () => {
  const d = S.data, e = S.ending, p = pattern(), n = pct();
  S.shot = use3D() ? Scene3D.snapshot() : null;
  const card = $('#card'), th = e.theme || ['#ff6fb5', '#ffe0f0', '#fff3c4'];
  card.style.setProperty('--ac', th[0]); card.style.setProperty('--b1', th[1]); card.style.setProperty('--b2', th[2]);
  $('#card-who').textContent = `${S.me && S.me !== 'unknown' ? S.me : 'You'} × ${d.mbti} match`;
  const ph = $('#card-photo'); ph.src = S.shot || (d.img + (e.expr || 'smile') + '.png'); ph.classList.toggle('png', !S.shot);
  $('#card-end').textContent = `${e.emoji} ${e.name}`;
  $('#card-pattern').textContent = p.line;
  $('#card-fun').innerHTML = d.result.funStats.map(s => `<li>${s}</li>`).join('');
  const dx = dexHTML();
  $('#card-dex').innerHTML = `<div class="dex-row"><span>${d.mbti} endings ${dx.n}/${dx.total}</span><span class="dex-ends">${dx.ends}</span></div>`;
  $('#dex').innerHTML = `<div class="dex-title">Your top matches <small>${dx.people}/${PARTNERS.length} dated</small></div><ol class="dex-rank">${dx.rank}</ol>` +
    `<div class="dex-grid">${dx.grid}</div><div class="dex-sub">${dx.people < PARTNERS.length ? `${PARTNERS.length - dx.people} left to meet. Your real soulmate type might still be out there 👀` : `You dated all ${PARTNERS.length}! More types coming soon.`}</div>`;
  $('#ad-slot').hidden = !CONFIG.adSlot;
  // 궁합편 투표로: 커플 궁합편은 '남자 × 여자' 순서라 상대가 여자면 내가 앞
  $('#btn-vote').href = '/en/#ideas'; $('#btn-vote').hidden = false;
  $('#btn-vote').onclick = () => track('vote_click', { file: S.partner });
  show('result');
  const el = $('#card-pct'); let k = 0; const t = setInterval(() => { k = Math.min(n, k + Math.ceil(n / 25)); el.textContent = k; if (k >= n) clearInterval(t); }, 30);
  track('result', { file: S.partner, pct: n, type: p.type });
};
$('#btn-again').onclick = () => startGame(S.partner);
$('#home-link').href = CONFIG.voteUrl;
$('#btn-other').onclick = () => { renderPartners(); show('partner'); };

// 결과 이미지 만들기 (인스타 스토리·카톡 공유용 1080x1920)
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
function wrap(ctx, text, x, y, maxW, lh) {
  let line = '', yy = y;
  for (const ch of text) { if (ctx.measureText(line + ch).width > maxW && line) { ctx.fillText(line, x, yy); line = ch; yy += lh; } else line += ch; }
  ctx.fillText(line, x, yy); return yy;
}
async function makeImage() {
  const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), d = S.data, e = S.ending, th = e.theme || ['#ff6fb5', '#ffe0f0', '#fff3c4'];
  const T = '"Fredoka","Inter",sans-serif', B = '"Inter",sans-serif';
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, th[1]); g.addColorStop(1, th[2]); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.textAlign = 'center';
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(W / 2 - 230, 110, 460, 76, 38); x.fill();
  x.fillStyle = th[0]; x.font = `40px ${T}`; x.fillText('MBTI Blind Date · @woong.if.en', W / 2, 162);
  x.fillStyle = '#2b2b3a'; x.font = `66px ${T}`; x.fillText($('#card-who').textContent, W / 2, 280);
  try {
    const im = await loadImg($('#card-photo').src);
    const pw = 860, phh = 640, px = (W - pw) / 2, py = 320;
    x.save(); x.beginPath(); x.roundRect(px, py, pw, phh, 48); x.clip();
    if (S.shot) { const s = Math.max(pw / im.width, phh / im.height); x.drawImage(im, px + (pw - im.width * s) / 2, py + (phh - im.height * s) / 2, im.width * s, im.height * s); }
    else { x.fillStyle = '#fff'; x.fillRect(px, py, pw, phh); const h = phh * 0.95, w = im.width * h / im.height; x.drawImage(im, W / 2 - w / 2, py + phh - h, w, h); }
    x.restore(); x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.roundRect(px, py, pw, phh, 48); x.stroke();
  } catch {}
  x.fillStyle = th[0]; x.font = `190px ${T}`; x.fillText(pct() + '%', W / 2, 1160);
  x.fillStyle = '#2b2b3a'; x.font = `70px ${T}`; x.fillText(`${e.emoji} ${e.name}`, W / 2, 1265);
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(110, 1310, W - 220, 180, 40); x.fill();
  x.fillStyle = '#5a4d60'; x.font = `700 42px ${B}`; wrap(x, pattern().line, W / 2, 1385, W - 300, 60);
  x.fillStyle = '#6b5d70'; x.font = `700 40px ${B}`; d.result.funStats.forEach((s, i) => x.fillText(s, W / 2, 1575 + i * 60));
  const dx = dexHTML(); x.fillStyle = th[0]; x.font = `46px ${T}`; x.fillText(`${d.mbti} endings found: ${dx.n}/${dx.total}`, W / 2, 1790);
  x.fillStyle = '#9a8da0'; x.font = `36px ${T}`; x.fillText('Play it → link in @woong.if.en bio', W / 2, 1855);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
$('#btn-share').onclick = async () => {
  const url = location.origin + location.pathname + '?with=' + S.partner;
  const text = `I went on a blind date with an ${S.data.mbti} and got ${S.ending.emoji} ${S.ending.name} lol. Your turn`;
  track('share_click', { file: S.partner });
  try {
    const blob = await makeImage();
    const f = new File([blob], 'mbti-blind-date.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text: text + ' ' + url }); track('share_done', { how: 'file' }); return; }
    if (navigator.share) { await navigator.share({ text, url }); track('share_done', { how: 'link' }); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mbti-blind-date.png'; a.click();
    try { await navigator.clipboard.writeText(text + ' ' + url); } catch {}
    toast('Image saved + link copied!'); track('share_done', { how: 'download' });
  } catch (err) { if (err && err.name !== 'AbortError') toast("Couldn't share. Screenshot it instead!"); }
};

// ===== 첫 화면 =====
show('start');
checkResident();
// 신청소 갔다가 뒤로 오면 다시 확인 (뒤로 가기 캐시)
window.addEventListener('pageshow', e => { if (e.persisted) checkResident(); });
})();
