// woong.if.en — English community page API (/api/en/*)
// Korean API(/api/*)와 완전히 분리: 테이블 이름이 모두 en_ 로 시작. 같은 D1(DB)·ADMIN_PASSWORD를 씀.
// 기능: 다음 편 주제 게시판(바로 공개, 좋아요) · 유형별 게시판(msg·ask·trait, 답글은 ask만) · Google 로그인
// Google 로그인: 환경 변수 GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET(Secret)가 있으면 켜짐 → 글쓰기·답글·삭제에 로그인 필요.
//   없으면 예전처럼 기기 ID로 글쓰기. 하트·신고는 항상 로그인 없이 기기 기준.
//   리디렉션 주소: https://<도메인>/api/en/auth/google/callback  · 세션 쿠키 wfen_s (서명, 180일)

const MBTI = [
  "ISTJ","ISFJ","INFJ","INTJ","ISTP","ISFP","INFP","INTP",
  "ESTP","ESFP","ENFP","ENTP","ESTJ","ESFJ","ENFJ","ENTJ",
];
const CATS = ["msg", "ask", "trait"];
const catOf = (c) => (CATS.includes(c) ? c : "msg");
const POST_MAX = 140, REPLY_MAX = 140, IDEA_MAX = 80;
const DAILY_IP_POSTS = 10, DAILY_IP_REPLIES = 30, DAILY_IP_IDEAS = 10, SAME_ITEM_PER_IP = 3, REPORT_HIDE = 3;
const BAD = ["fuck", "shit", "bitch", "cunt", "nigg", "fag", "retard", "kys", "kill yourself", "porn", "onlyfans", "nude",
  "시발", "씨발", "병신", "좆"];
const SPAM = /https?:|www\.|\.com\b|\.net\b|\.ly\b|link in bio|dm me|telegram|whatsapp|t\.me|discord\.gg|promo|crypto|forex/i;
const STAGES = ["open", "making", "done"];
const ADJ = ["Sleepy", "Chaotic", "Cozy", "Overthinking", "Midnight", "Snack-loving", "Plant-parent", "Introverted",
  "Caffeinated", "Daydreaming", "Spontaneous", "Quietly-judging"];

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
const err = (msg, status = 400) => json({ error: msg }, status);
const kstDay = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const validVoter = (v) => typeof v === "string" && /^[a-zA-Z0-9-]{16,64}$/.test(v);
const clean = (s, max) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
async function ipHash(req, salt) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|en|" + salt));
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function nickOf(type, seed) {
  let h = 0; for (const ch of String(seed || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `${ADJ[h % ADJ.length]} ${type || ""} ${10 + (h % 90)}`.replace(/\s+/g, " ");
}
function textProblem(text, min) {
  if (text.length < min) return "Write a little more 🙏";
  const low = text.toLowerCase();
  if (BAD.some((w) => low.includes(w))) return "Keep it friendly please 🙏";
  if (SPAM.test(text)) return "Links and promos aren't allowed";
  if (/(.)\1{9,}/.test(text)) return "That looks like spam";
  return null;
}
function isAdmin(req, env) {
  let key = req.headers.get("x-admin-key") || "";
  try { key = decodeURIComponent(key); } catch {}
  const pw = String(env.ADMIN_PASSWORD || "").trim();
  return !!pw && key.trim() === pw;
}

// ---------- 로그인 세션 ----------
const gOn = (env) => !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
const validUid = (v) => typeof v === "string" && (/^g:\d{1,40}$/.test(v) || validVoter(v));
const b64u = (str) => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (str) => decodeURIComponent(escape(atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4))));
function getCookie(req, name) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? m[1] : null;
}
async function hmac(env, msg) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(env.SESSION_SECRET || env.ADMIN_PASSWORD || "woongif") + "|en-session"),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function makeSession(env, uid) {
  const body = b64u(uid) + "." + (Date.now() + 180 * 864e5);
  return body + "." + (await hmac(env, body));
}
async function readSession(req, env) {
  const t = getCookie(req, "wfen_s");
  if (!t) return null;
  const i = t.lastIndexOf(".");
  const body = t.slice(0, i), sig = t.slice(i + 1);
  if (!body || sig !== (await hmac(env, body))) return null;
  const [u, exp] = body.split(".");
  if (Number(exp) < Date.now()) return null;
  try { return unb64u(u); } catch { return null; }
}
const cookie = (name, val, maxAge, path = "/") => `${name}=${val}; Path=${path}; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
const redirect = (to, cookies = []) => { const h = new Headers({ Location: to, "cache-control": "no-store" }); cookies.forEach((c) => h.append("Set-Cookie", c)); return new Response(null, { status: 302, headers: h }); };
const safeNext = (n) => (typeof n === "string" && /^\/en\/[\w\-./#?=&%]*$/.test(n) ? n : "/en/");
function cleanNick(v) {
  const n = clean(v, 20);
  if (n.length < 2) return { error: "Nickname needs at least 2 characters" };
  if (!/^[\p{L}\p{N} ._\-]+$/u.test(n)) return { error: "Letters, numbers, spaces, . _ - only" };
  const low = n.toLowerCase();
  if (BAD.some((w) => low.includes(w)) || SPAM.test(n)) return { error: "Pick a friendlier nickname 🙏" };
  if (/woong|admin|official|moderator/i.test(n)) return { error: "That nickname is reserved" };
  return n;
}
async function bump(db, col) {
  await db.prepare(`INSERT INTO en_auth_stats (day, ${col}) VALUES (?,1) ON CONFLICT(day) DO UPDATE SET ${col}=${col}+1`).bind(kstDay()).run();
}

let ready = false;
async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS en_residents (voter TEXT PRIMARY KEY, type TEXT NOT NULL, ip TEXT, created_at INTEGER, updated_at INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL, cat TEXT NOT NULL, text TEXT NOT NULL, writer_type TEXT,
      hearts INTEGER NOT NULL DEFAULT 0, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0,
      ip TEXT, voter TEXT, created_at INTEGER)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS en_posts_list ON en_posts(type, cat, hidden, hearts)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS en_posts_ip ON en_posts(ip, created_at)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_post_likes (post_id INTEGER NOT NULL, voter TEXT NOT NULL, ip TEXT, PRIMARY KEY(post_id, voter))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_post_reports (post_id INTEGER NOT NULL, voter TEXT NOT NULL, ip TEXT, created_at INTEGER, PRIMARY KEY(post_id, voter))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_replies (
      id INTEGER PRIMARY KEY AUTOINCREMENT, post_id INTEGER NOT NULL, text TEXT NOT NULL, writer_type TEXT,
      reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0, ip TEXT, voter TEXT, created_at INTEGER)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS en_replies_post ON en_replies(post_id, hidden, created_at)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_reply_reports (reply_id INTEGER NOT NULL, voter TEXT NOT NULL, ip TEXT, created_at INTEGER, PRIMARY KEY(reply_id, voter))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_ideas (
      id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, type TEXT, approved INTEGER NOT NULL DEFAULT 0,
      stage TEXT NOT NULL DEFAULT 'open', link TEXT, hearts INTEGER NOT NULL DEFAULT 0, ip TEXT, voter TEXT, created_at INTEGER)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS en_ideas_list ON en_ideas(approved, hearts)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_idea_likes (idea_id INTEGER NOT NULL, voter TEXT NOT NULL, day TEXT NOT NULL, ip TEXT, PRIMARY KEY(idea_id, voter, day))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_visits (day TEXT NOT NULL, voter TEXT NOT NULL, PRIMARY KEY(day, voter))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_users (uid TEXT PRIMARY KEY, email TEXT, name TEXT, nickname TEXT, nick_key TEXT, created_at INTEGER, last_at INTEGER)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS en_users_nick ON en_users(nick_key)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS en_auth_stats (day TEXT PRIMARY KEY, starts INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, fails INTEGER NOT NULL DEFAULT 0)`),
  ]);
  for (const col of ["writer_type TEXT", "reports INTEGER NOT NULL DEFAULT 0", "hidden INTEGER NOT NULL DEFAULT 0"]) {
    try { await db.prepare(`ALTER TABLE en_ideas ADD COLUMN ${col}`).run(); } catch (e) { /* 이미 있음 */ }
  }
  await db.prepare(`CREATE TABLE IF NOT EXISTS en_idea_reports (idea_id INTEGER NOT NULL, voter TEXT NOT NULL, ip TEXT, created_at INTEGER, PRIMARY KEY(idea_id, voter))`).run();
  ready = true;
}

export async function onRequest({ request, env, params }) {
  if (!env.DB) return err("No D1 binding (DB)", 500);
  const db = env.DB;
  await setup(db);
  const path = (params.path || []).join("/");
  const method = request.method;
  const body = method === "POST" ? await request.json().catch(() => ({})) : {};
  const url = new URL(request.url);
  const salt = env.ADMIN_PASSWORD || "woongif";
  const sess = await readSession(request, env);
  // 글 주인: 로그인했으면 Google 계정, 로그인 기능이 꺼져 있으면 기기 ID
  const who = (voter) => sess || (!gOn(env) && validVoter(voter) ? voter : null);
  const needLogin = () => json({ error: "Sign in with Google to post", login: true }, 401);

  // 한국판 차단 목록(기기·IP)을 영어판에도 적용
  if (method === "POST" && !path.startsWith("admin/")) {
    const b = await db.prepare("SELECT 1 x FROM blocks WHERE kind='voter' AND value IN (?,?) LIMIT 1").bind(String(body.voter || "-"), sess || "-").first().catch(() => null);
    if (b) return err("You can't post right now.", 403);
  }

  // ---------- auth ----------
  if (path === "auth/google" && method === "GET") {
    if (!gOn(env)) return redirect("/en/?login=off");
    const nonce = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const v = url.searchParams.get("voter") || "";
    const st = b64u(JSON.stringify({ n: nonce, v: validVoter(v) ? v : "", r: safeNext(url.searchParams.get("next")), t: Date.now() }));
    const state = st + "." + (await hmac(env, st));
    await bump(db, "starts");
    const q = new URLSearchParams({ client_id: String(env.GOOGLE_CLIENT_ID).trim(), redirect_uri: url.origin + "/api/en/auth/google/callback",
      response_type: "code", scope: "openid email profile", state, prompt: "select_account" });
    return redirect("https://accounts.google.com/o/oauth2/v2/auth?" + q, [cookie("wfen_st", nonce, 900, "/api/en/auth")]);
  }
  if (path === "auth/google/callback" && method === "GET") {
    const fail = async (why) => { await bump(db, "fails").catch(() => {}); console.log("google login fail:", why); return redirect("/en/?login=fail", [cookie("wfen_st", "", 0, "/api/en/auth")]); };
    if (!gOn(env)) return redirect("/en/?login=off");
    if (url.searchParams.get("error")) return redirect("/en/?login=cancel", [cookie("wfen_st", "", 0, "/api/en/auth")]);
    const stateRaw = url.searchParams.get("state") || "", code = url.searchParams.get("code") || "";
    const i = stateRaw.lastIndexOf(".");
    const st = stateRaw.slice(0, i);
    if (!code || i < 1 || stateRaw.slice(i + 1) !== (await hmac(env, st))) return fail("bad state");
    let S; try { S = JSON.parse(unb64u(st)); } catch { return fail("state parse"); }
    if (!S.n || S.n !== getCookie(request, "wfen_st") || Date.now() - S.t > 15 * 60e3) return fail("nonce/expired");
    const tr = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ code, client_id: String(env.GOOGLE_CLIENT_ID).trim(), client_secret: String(env.GOOGLE_CLIENT_SECRET).trim(),
        redirect_uri: url.origin + "/api/en/auth/google/callback", grant_type: "authorization_code" }) }).catch(() => null);
    const tk = tr ? await tr.json().catch(() => ({})) : {};
    if (!tr || !tr.ok || !tk.id_token) return fail("token " + (tk.error || (tr && tr.status)));
    // id_token은 Google 토큰 주소에서 TLS로 직접 받은 것이라 서명 검증 대신 발급자·대상·만료만 확인 (Google 문서 기준)
    let c; try { c = JSON.parse(unb64u(tk.id_token.split(".")[1])); } catch { return fail("id_token parse"); }
    if (!["accounts.google.com", "https://accounts.google.com"].includes(c.iss) || c.aud !== String(env.GOOGLE_CLIENT_ID).trim() || c.exp * 1000 < Date.now() || !c.sub) return fail("claims");
    const uid = "g:" + c.sub, now = Date.now();
    await db.prepare(`INSERT INTO en_users (uid, email, name, created_at, last_at) VALUES (?,?,?,?,?)
      ON CONFLICT(uid) DO UPDATE SET email=excluded.email, name=excluded.name, last_at=excluded.last_at`).bind(uid, c.email || null, clean(c.name, 60) || null, now, now).run();
    // 로그인 전에 이 기기로 쓴 글·유형을 계정으로 옮김
    if (validVoter(S.v)) {
      const hasType = await db.prepare("SELECT 1 x FROM en_residents WHERE voter=?").bind(uid).first();
      await db.batch([
        db.prepare("UPDATE en_posts SET voter=? WHERE voter=?").bind(uid, S.v),
        db.prepare("UPDATE en_replies SET voter=? WHERE voter=?").bind(uid, S.v),
        db.prepare("UPDATE en_ideas SET voter=? WHERE voter=?").bind(uid, S.v),
        hasType ? db.prepare("DELETE FROM en_residents WHERE voter=?").bind(S.v) : db.prepare("UPDATE en_residents SET voter=? WHERE voter=?").bind(uid, S.v),
      ]);
    }
    await bump(db, "done");
    const [pq, hs] = safeNext(S.r).split("#");
    return redirect(pq + (pq.includes("?") ? "&" : "?") + "login=ok" + (hs ? "#" + hs : ""), [cookie("wfen_s", await makeSession(env, uid), 180 * 86400), cookie("wfen_st", "", 0, "/api/en/auth")]);
  }
  if (path === "auth/logout" && method === "POST") {
    return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json", "Set-Cookie": cookie("wfen_s", "", 0) } });
  }

  // ---------- me ----------
  if (path === "me" && method === "GET") {
    const voter = url.searchParams.get("voter") || "";
    const id = who(voter);
    const [r, u] = await Promise.all([
      id ? db.prepare("SELECT type FROM en_residents WHERE voter=?").bind(id).first() : null,
      sess ? db.prepare("SELECT email, name, nickname FROM en_users WHERE uid=?").bind(sess).first() : null,
    ]);
    return json({ google: gOn(env), loggedIn: !!(sess && u), type: r?.type || null, nick: u?.nickname || (r ? nickOf(r.type, id) : null),
      customNick: !!u?.nickname, name: u?.name || null, email: u?.email || null });
  }
  if (path === "me" && method === "POST") {
    const type = String(body.type || "").toUpperCase();
    if (!MBTI.includes(type)) return err("Pick your type");
    const id = who(body.voter);
    if (!id) return needLogin();
    const ip = await ipHash(request, salt);
    await db.prepare(`INSERT INTO en_residents (voter, type, ip, created_at, updated_at) VALUES (?,?,?,?,?)
      ON CONFLICT(voter) DO UPDATE SET type=excluded.type, updated_at=excluded.updated_at`).bind(id, type, ip, Date.now(), Date.now()).run();
    await db.batch([db.prepare("UPDATE en_posts SET writer_type=? WHERE voter=?").bind(type, id), db.prepare("UPDATE en_replies SET writer_type=? WHERE voter=?").bind(type, id),
      db.prepare("UPDATE en_ideas SET writer_type=? WHERE voter=?").bind(type, id)]);
    const u = sess ? await db.prepare("SELECT nickname FROM en_users WHERE uid=?").bind(sess).first() : null;
    return json({ type, nick: u?.nickname || nickOf(type, id) });
  }
  if (path === "me/nick" && method === "POST") {
    if (!sess) return needLogin();
    const n = cleanNick(body.nick);
    if (n.error) return err(n.error);
    const key = n.toLowerCase().replace(/\s+/g, "");
    const taken = await db.prepare("SELECT 1 x FROM en_users WHERE nick_key=? AND uid<>? LIMIT 1").bind(key, sess).first();
    if (taken) return err("That nickname is taken");
    await db.prepare(`INSERT INTO en_users (uid, nickname, nick_key, created_at, last_at) VALUES (?,?,?,?,?)
      ON CONFLICT(uid) DO UPDATE SET nickname=excluded.nickname, nick_key=excluded.nick_key`).bind(sess, n, key, Date.now(), Date.now()).run();
    return json({ nick: n });
  }
  if (path === "me/delete" && method === "POST") {
    if (!sess) return needLogin();
    await db.batch([
      db.prepare("DELETE FROM en_replies WHERE post_id IN (SELECT id FROM en_posts WHERE voter=?)").bind(sess),
      db.prepare("DELETE FROM en_posts WHERE voter=?").bind(sess), db.prepare("DELETE FROM en_replies WHERE voter=?").bind(sess),
      db.prepare("DELETE FROM en_ideas WHERE voter=?").bind(sess), db.prepare("DELETE FROM en_residents WHERE voter=?").bind(sess),
      db.prepare("DELETE FROM en_users WHERE uid=?").bind(sess),
    ]);
    return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json", "Set-Cookie": cookie("wfen_s", "", 0) } });
  }
  if (path === "visit" && method === "POST") {
    if (validVoter(body.voter)) await db.prepare("INSERT OR IGNORE INTO en_visits (day, voter) VALUES (?,?)").bind(kstDay(), body.voter).run();
    return json({ ok: true });
  }

  // ---------- boards ----------
  const REPLY_CNT = "(SELECT COUNT(*) FROM en_replies r WHERE r.post_id=p.id AND r.hidden=0) replies";
  const row = (p, me, liked) => ({ id: p.id, to: p.type, cat: catOf(p.cat), text: p.text, writer: p.writer_type,
    nick: p.nn || nickOf(p.writer_type, p.voter), hearts: p.hearts, replies: p.replies || 0, at: p.created_at, liked: !!liked, mine: !!me && p.voter === me });
  if (path === "board" && method === "GET") {
    const type = String(url.searchParams.get("type") || "").toUpperCase();
    if (!MBTI.includes(type)) return err("Unknown type");
    const cat = catOf(url.searchParams.get("cat"));
    const sort = url.searchParams.get("sort") === "new" ? "p.created_at DESC" : "p.hearts DESC, p.created_at DESC";
    const voter = url.searchParams.get("voter") || "";
    const [list, counts, cats] = await Promise.all([
      db.prepare(`SELECT p.id, p.type, p.cat, p.text, p.writer_type, p.hearts, p.voter, p.created_at, u.nickname nn, ${REPLY_CNT} FROM en_posts p
        LEFT JOIN en_users u ON u.uid=p.voter WHERE p.type=? AND p.cat=? AND p.hidden=0 ORDER BY ${sort} LIMIT 200`).bind(type, cat).all(),
      db.prepare("SELECT type, COUNT(*) n FROM en_posts WHERE hidden=0 GROUP BY type").all(),
      db.prepare("SELECT cat, COUNT(*) n FROM en_posts WHERE hidden=0 AND type=? GROUP BY cat").bind(type).all(),
    ]);
    let liked = new Set();
    if (validVoter(voter) && list.results.length) {
      const ids = list.results.map((p) => p.id);
      const q = await db.prepare(`SELECT post_id FROM en_post_likes WHERE voter=? AND post_id IN (${ids.map(() => "?").join(",")})`).bind(voter, ...ids).all();
      liked = new Set(q.results.map((x) => x.post_id));
    }
    const catCounts = { msg: 0, ask: 0, trait: 0 };
    for (const r of cats.results) catCounts[catOf(r.cat)] += r.n;
    return json({ type, cat, catCounts, counts: Object.fromEntries(counts.results.map((x) => [x.type, x.n])),
      posts: list.results.map((p) => row(p, who(voter), liked.has(p.id))) });
  }
  if (path === "board" && method === "POST") {
    const type = String(body.type || "").toUpperCase();
    if (!MBTI.includes(type)) return err("Pick a type board");
    const uid = who(body.voter);
    if (!uid) return needLogin();
    const me = await db.prepare("SELECT type FROM en_residents WHERE voter=?").bind(uid).first();
    if (!me) return err("Pick your own MBTI first");
    const text = clean(body.text, POST_MAX);
    const bad = textProblem(text, 4); if (bad) return err(bad);
    const ip = await ipHash(request, salt);
    const n = await db.prepare("SELECT COUNT(*) n FROM en_posts WHERE ip=? AND created_at>?").bind(ip, Date.now() - 864e5).first();
    if (n.n >= DAILY_IP_POSTS) return err("You can post up to 10 times a day");
    const dup = await db.prepare("SELECT 1 x FROM en_posts WHERE type=? AND lower(text)=lower(?)").bind(type, text).first();
    if (dup) return err("Someone already posted that — give it a ❤️ instead");
    const r = await db.prepare("INSERT INTO en_posts (type, cat, text, writer_type, ip, voter, created_at) VALUES (?,?,?,?,?,?,?)")
      .bind(type, catOf(body.cat), text, me.type, ip, uid, Date.now()).run();
    return json({ ok: true, id: r.meta.last_row_id });
  }
  const replyMatch = path.match(/^board\/(\d+)\/replies$/);
  if (replyMatch && method === "GET") {
    const voter = url.searchParams.get("voter") || "";
    const me = who(voter);
    const r = await db.prepare("SELECT r.id, r.text, r.writer_type, r.voter, r.created_at, u.nickname nn FROM en_replies r LEFT JOIN en_users u ON u.uid=r.voter WHERE r.post_id=? AND r.hidden=0 ORDER BY r.created_at ASC LIMIT 300")
      .bind(Number(replyMatch[1])).all();
    return json({ replies: r.results.map((x) => ({ id: x.id, text: x.text, writer: x.writer_type, nick: x.nn || nickOf(x.writer_type, x.voter), at: x.created_at, mine: !!me && x.voter === me })) });
  }
  if (replyMatch && method === "POST") {
    const id = Number(replyMatch[1]);
    const post = await db.prepare("SELECT id, cat FROM en_posts WHERE id=? AND hidden=0").bind(id).first();
    if (!post) return err("Post not found", 404);
    if (post.cat !== "ask") return err("Replies are only for questions");
    const uid = who(body.voter);
    if (!uid) return needLogin();
    const me = await db.prepare("SELECT type FROM en_residents WHERE voter=?").bind(uid).first();
    if (!me) return err("Pick your own MBTI first");
    const text = clean(body.text, REPLY_MAX);
    const bad = textProblem(text, 2); if (bad) return err(bad);
    const ip = await ipHash(request, salt);
    const n = await db.prepare("SELECT COUNT(*) n FROM en_replies WHERE ip=? AND created_at>?").bind(ip, Date.now() - 864e5).first();
    if (n.n >= DAILY_IP_REPLIES) return err("That's a lot of replies today — try tomorrow");
    const r = await db.prepare("INSERT INTO en_replies (post_id, text, writer_type, ip, voter, created_at) VALUES (?,?,?,?,?,?)")
      .bind(id, text, me.type, ip, uid, Date.now()).run();
    return json({ ok: true, id: r.meta.last_row_id });
  }
  const replyAct = path.match(/^board\/reply\/(\d+)\/(delete|report)$/);
  if (replyAct && method === "POST") {
    const rid = Number(replyAct[1]);
    if (!validVoter(body.voter)) return err("Please try again");
    const rp = await db.prepare("SELECT id, voter FROM en_replies WHERE id=? AND hidden=0").bind(rid).first();
    if (!rp) return err("Reply not found", 404);
    if (replyAct[2] === "delete") {
      if (!who(body.voter) || rp.voter !== who(body.voter)) return err("You can only delete your own reply", 403);
      await db.batch([db.prepare("DELETE FROM en_reply_reports WHERE reply_id=?").bind(rid), db.prepare("DELETE FROM en_replies WHERE id=?").bind(rid)]);
      return json({ ok: true });
    }
    const ip = await ipHash(request, salt);
    const ins = await db.prepare("INSERT OR IGNORE INTO en_reply_reports (reply_id, voter, ip, created_at) VALUES (?,?,?,?)").bind(rid, body.voter, ip, Date.now()).run();
    if (ins.meta.changes) {
      const c = await db.prepare("SELECT COUNT(DISTINCT ip) n FROM en_reply_reports WHERE reply_id=?").bind(rid).first();
      await db.prepare("UPDATE en_replies SET reports=?, hidden=CASE WHEN ?>=? THEN 1 ELSE hidden END WHERE id=?").bind(c.n, c.n, REPORT_HIDE, rid).run();
    }
    return json({ ok: true });
  }
  const postAct = path.match(/^board\/(\d+)\/(heart|report|delete)$/);
  if (postAct && method === "POST") {
    const id = Number(postAct[1]), act = postAct[2];
    if (!validVoter(body.voter)) return err("Please try again");
    const post = await db.prepare("SELECT id, voter FROM en_posts WHERE id=? AND hidden=0").bind(id).first();
    if (!post) return err("Post not found", 404);
    if (act === "delete") {
      if (!who(body.voter) || post.voter !== who(body.voter)) return err("You can only delete your own post", 403);
      await db.batch([
        db.prepare("DELETE FROM en_post_likes WHERE post_id=?").bind(id), db.prepare("DELETE FROM en_post_reports WHERE post_id=?").bind(id),
        db.prepare("DELETE FROM en_replies WHERE post_id=?").bind(id), db.prepare("DELETE FROM en_posts WHERE id=?").bind(id),
      ]);
      return json({ ok: true });
    }
    const ip = await ipHash(request, salt);
    if (act === "heart") {
      const had = await db.prepare("SELECT 1 x FROM en_post_likes WHERE post_id=? AND voter=?").bind(id, body.voter).first();
      if (had) {
        await db.batch([db.prepare("DELETE FROM en_post_likes WHERE post_id=? AND voter=?").bind(id, body.voter),
          db.prepare("UPDATE en_posts SET hearts=MAX(hearts-1,0) WHERE id=?").bind(id)]);
      } else {
        const same = await db.prepare("SELECT COUNT(*) n FROM en_post_likes WHERE post_id=? AND ip=?").bind(id, ip).first();
        if (same.n >= SAME_ITEM_PER_IP) return err("This network already liked this a few times");
        const ins = await db.prepare("INSERT OR IGNORE INTO en_post_likes (post_id, voter, ip) VALUES (?,?,?)").bind(id, body.voter, ip).run();
        if (ins.meta.changes) await db.prepare("UPDATE en_posts SET hearts=hearts+1 WHERE id=?").bind(id).run();
      }
      const r = await db.prepare("SELECT hearts FROM en_posts WHERE id=?").bind(id).first();
      return json({ liked: !had, hearts: r.hearts });
    }
    const ins = await db.prepare("INSERT OR IGNORE INTO en_post_reports (post_id, voter, ip, created_at) VALUES (?,?,?,?)").bind(id, body.voter, ip, Date.now()).run();
    if (ins.meta.changes) {
      const c = await db.prepare("SELECT COUNT(DISTINCT ip) n FROM en_post_reports WHERE post_id=?").bind(id).first();
      await db.prepare("UPDATE en_posts SET reports=?, hidden=CASE WHEN ?>=? THEN 1 ELSE hidden END WHERE id=?").bind(c.n, c.n, REPORT_HIDE, id).run();
    }
    return json({ ok: true });
  }

  // ---------- next-episode ideas (게시판처럼: 바로 올라가고, 좋아요는 기기당 1번, 신고 3번이면 숨김) ----------
  // approved: 1 = 공개, -1 = 관리자가 숨김. hidden = 신고로 숨김
  const ideaRow = (r, voter, liked) => ({ id: r.id, text: r.text, type: r.type, stage: r.stage, link: r.link, hearts: r.hearts,
    writer: r.writer_type || null, nick: r.voter ? (r.nn || nickOf(r.writer_type || "", r.voter)) : "woong.if.en", official: !r.voter,
    at: r.created_at, liked: !!liked, mine: !!voter && r.voter === voter });
  if (path === "ideas" && method === "GET") {
    const sort = url.searchParams.get("sort") === "new" ? "created_at DESC" : "hearts DESC, created_at DESC";
    const voter = url.searchParams.get("voter") || "";
    const ft = String(url.searchParams.get("type") || "").toUpperCase();
    const byType = MBTI.includes(ft);
    const list = await db.prepare(`SELECT i.id, i.text, i.type, i.stage, i.link, i.hearts, i.writer_type, i.voter, i.created_at, u.nickname nn FROM en_ideas i
      LEFT JOIN en_users u ON u.uid=i.voter WHERE i.approved=1 AND i.hidden=0 ${byType ? "AND i.type=?" : ""} ORDER BY ${sort.replace(/(hearts|created_at)/g, "i.$1")} LIMIT 300`).bind(...(byType ? [ft] : [])).all();
    let liked = new Set();
    if (validVoter(voter) && list.results.length) {
      const ids = list.results.map((r) => r.id);
      const q = await db.prepare(`SELECT idea_id FROM en_idea_likes WHERE voter=? AND day='all' AND idea_id IN (${ids.map(() => "?").join(",")})`).bind(voter, ...ids).all();
      liked = new Set(q.results.map((x) => x.idea_id));
    }
    const counts = await db.prepare("SELECT type, COUNT(*) n, SUM(hearts) h FROM en_ideas WHERE approved=1 AND hidden=0 AND type IS NOT NULL GROUP BY type").all();
    return json({ ideas: list.results.map((r) => ideaRow(r, who(voter), liked.has(r.id))),
      types: Object.fromEntries(counts.results.map((x) => [x.type, { n: x.n, hearts: x.h || 0 }])) });
  }
  if (path === "ideas" && method === "POST") {
    const text = clean(body.text, IDEA_MAX).replace(/^what if (everyone was \w+ )?(and )?/i, "").replace(/\?+$/, "").trim();
    const type = MBTI.includes(String(body.type || "").toUpperCase()) ? String(body.type).toUpperCase() : null;
    const uid = who(body.voter);
    if (!uid) return needLogin();
    const bad = textProblem(text, 3); if (bad) return err(bad);
    const ip = await ipHash(request, salt);
    const n = await db.prepare("SELECT COUNT(*) n FROM en_ideas WHERE ip=? AND created_at>?").bind(ip, Date.now() - 864e5).first();
    if (n.n >= DAILY_IP_IDEAS) return err("Max 10 ideas a day");
    const dup = await db.prepare("SELECT id FROM en_ideas WHERE lower(text)=lower(?) AND IFNULL(type,'')=? AND approved=1 AND hidden=0").bind(text, type || "").first();
    if (dup) return err("Someone already suggested that — give it a ❤️ instead!");
    const me = await db.prepare("SELECT type FROM en_residents WHERE voter=?").bind(uid).first();
    const r = await db.prepare("INSERT INTO en_ideas (text, type, approved, writer_type, ip, voter, created_at) VALUES (?,?,1,?,?,?,?)")
      .bind(text, type, me?.type || null, ip, uid, Date.now()).run();
    return json({ ok: true, id: r.meta.last_row_id });
  }
  const ideaAct = path.match(/^ideas\/(\d+)\/(heart|report|delete)$/);
  if (ideaAct && method === "POST") {
    const id = Number(ideaAct[1]), act = ideaAct[2];
    if (!validVoter(body.voter)) return err("Please try again");
    const idea = await db.prepare("SELECT id, voter, stage FROM en_ideas WHERE id=? AND approved=1 AND hidden=0").bind(id).first();
    if (!idea) return err("Idea not found", 404);
    if (act === "delete") {
      if (!who(body.voter) || idea.voter !== who(body.voter)) return err("You can only delete your own idea", 403);
      await db.batch([db.prepare("DELETE FROM en_idea_likes WHERE idea_id=?").bind(id), db.prepare("DELETE FROM en_idea_reports WHERE idea_id=?").bind(id),
        db.prepare("DELETE FROM en_ideas WHERE id=?").bind(id)]);
      return json({ ok: true });
    }
    const ip = await ipHash(request, salt);
    if (act === "report") {
      const ins = await db.prepare("INSERT OR IGNORE INTO en_idea_reports (idea_id, voter, ip, created_at) VALUES (?,?,?,?)").bind(id, body.voter, ip, Date.now()).run();
      if (ins.meta.changes) {
        const c = await db.prepare("SELECT COUNT(DISTINCT ip) n FROM en_idea_reports WHERE idea_id=?").bind(id).first();
        await db.prepare("UPDATE en_ideas SET reports=?, hidden=CASE WHEN ?>=? THEN 1 ELSE hidden END WHERE id=?").bind(c.n, c.n, REPORT_HIDE, id).run();
      }
      return json({ ok: true });
    }
    const had = await db.prepare("SELECT 1 x FROM en_idea_likes WHERE idea_id=? AND voter=? AND day='all'").bind(id, body.voter).first();
    if (had) {
      await db.batch([db.prepare("DELETE FROM en_idea_likes WHERE idea_id=? AND voter=? AND day='all'").bind(id, body.voter),
        db.prepare("UPDATE en_ideas SET hearts=MAX(hearts-1,0) WHERE id=?").bind(id)]);
    } else {
      const same = await db.prepare("SELECT COUNT(*) n FROM en_idea_likes WHERE idea_id=? AND ip=? AND day='all'").bind(id, ip).first();
      if (same.n >= SAME_ITEM_PER_IP) return err("This network already liked this a few times");
      const ins = await db.prepare("INSERT OR IGNORE INTO en_idea_likes (idea_id, voter, day, ip) VALUES (?,?,'all',?)").bind(id, body.voter, ip).run();
      if (ins.meta.changes) await db.prepare("UPDATE en_ideas SET hearts=hearts+1 WHERE id=?").bind(id).run();
    }
    const r = await db.prepare("SELECT hearts FROM en_ideas WHERE id=?").bind(id).first();
    return json({ liked: !had, hearts: r.hearts });
  }

  // ---------- admin ----------
  if (path.startsWith("admin/")) {
    if (!isAdmin(request, env)) return err("Wrong password", 401);
    if (path === "admin/check") return json({ ok: true });
    if (path === "admin/overview" && method === "GET") {
      const d = kstDay();
      const [v, p, i, pend, res, users, auth] = await Promise.all([
        db.prepare("SELECT COUNT(*) n FROM en_visits WHERE day=?").bind(d).first(),
        db.prepare("SELECT COUNT(*) n FROM en_posts WHERE created_at>?").bind(Date.now() - 864e5).first(),
        db.prepare("SELECT COUNT(*) n FROM en_ideas WHERE created_at>?").bind(Date.now() - 864e5).first(),
        db.prepare("SELECT COUNT(*) n FROM en_ideas WHERE approved=1 AND hidden=1").first(),
        db.prepare("SELECT type, COUNT(*) n FROM en_residents GROUP BY type ORDER BY n DESC").all(),
        db.prepare("SELECT COUNT(*) n FROM en_users").first(),
        db.prepare("SELECT day, starts, done, fails FROM en_auth_stats ORDER BY day DESC LIMIT 14").all(),
      ]);
      return json({ visitsToday: v.n, posts24h: p.n, ideas24h: i.n, pendingIdeas: pend.n, residents: res.results, google: gOn(env), users: users.n, auth: auth.results });
    }
    if (path === "admin/ideas" && method === "GET") {
      const r = await db.prepare("SELECT id, text, type, approved, hidden, reports, writer_type, voter, stage, link, hearts, created_at FROM en_ideas ORDER BY created_at DESC LIMIT 500").all();
      return json({ ideas: r.results });
    }
    if (path === "admin/ideas/update" && method === "POST") {
      const id = Number(body.id);
      if (body.delete) { await db.batch([db.prepare("DELETE FROM en_idea_likes WHERE idea_id=?").bind(id), db.prepare("DELETE FROM en_idea_reports WHERE idea_id=?").bind(id), db.prepare("DELETE FROM en_ideas WHERE id=?").bind(id)]); return json({ ok: true }); }
      const sets = [], vals = [];
      if (body.approved != null) { sets.push("approved=?", "hidden=?"); vals.push(body.approved ? 1 : -1, 0); }
      if (STAGES.includes(body.stage)) { sets.push("stage=?"); vals.push(body.stage); }
      if (body.link != null) { sets.push("link=?"); vals.push(clean(body.link, 300) || null); }
      if (body.text != null) { sets.push("text=?"); vals.push(clean(body.text, IDEA_MAX)); }
      if (!sets.length) return err("Nothing to update");
      await db.prepare(`UPDATE en_ideas SET ${sets.join(",")} WHERE id=?`).bind(...vals, id).run();
      return json({ ok: true });
    }
    if (path === "admin/ideas/add" && method === "POST") {
      const text = clean(body.text, IDEA_MAX);
      if (text.length < 3) return err("Too short");
      const type = MBTI.includes(String(body.type || "").toUpperCase()) ? String(body.type).toUpperCase() : null;
      await db.prepare("INSERT INTO en_ideas (text, type, approved, created_at) VALUES (?,?,1,?)").bind(text, type, Date.now()).run();
      return json({ ok: true });
    }
    if (path === "admin/board" && method === "GET") {
      const r = await db.prepare("SELECT id, type, cat, text, writer_type, hearts, reports, hidden, created_at, voter FROM en_posts ORDER BY created_at DESC LIMIT 300").all();
      const rp = await db.prepare("SELECT r.id, r.post_id, r.text, r.writer_type, r.reports, r.hidden, r.created_at, r.voter, p.type FROM en_replies r LEFT JOIN en_posts p ON p.id=r.post_id ORDER BY r.created_at DESC LIMIT 300").all();
      return json({ posts: r.results, replies: rp.results });
    }
    if (path === "admin/board/update" && method === "POST") {
      const t = body.kind === "reply" ? "en_replies" : "en_posts";
      await db.prepare(`UPDATE ${t} SET hidden=? WHERE id=?`).bind(body.hidden ? 1 : 0, Number(body.id)).run();
      return json({ ok: true });
    }
    if (path === "admin/block" && method === "POST") {
      // 한국판 blocks 테이블에 기기 차단 추가 (영어판·한국판 둘 다 막힘)
      if (!validUid(body.voter)) return err("Bad voter");
      await db.prepare("INSERT OR REPLACE INTO blocks (kind, value, until, note, created_at) VALUES ('voter',?,NULL,?,?)").bind(body.voter, "en: " + clean(body.note, 60), Date.now()).run();
      return json({ ok: true });
    }
    return err("Unknown admin path", 404);
  }
  return err("Not found", 404);
}
