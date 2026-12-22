// 크리스마스 막차 소개팅 (2026-12-20) — lib/xmas.js를 복사해 테이블(xl_*)·주소(/last/, api last/)·일정·가격만 바꿈. 1차와 완전히 따로 돌아감
// 일정: 12/23 낮 12시 마감 → 12/23 저녁 6시 공개 → 12/24 밤 12시까지 좋아요. 가격 일반 4,900 / 우선 9,900 (지웅 결정)
// 웅이프 크리스마스 MBTI 소개팅 매칭 (2026-12)
// 규칙 (지웅 결정, 2026-12-07)
// - 참가비 2,900원(장난 신청 막는 용도, 2026-12-07 4,900원에서 내림) 계좌이체(토스페이먼츠가 만남주선 업종을 받지 않아서, 2026-12-07), 정원 없음. 카카오 계정 하나당 신청 1번
// - 신청 → 입금 안내(입금자명 = 환불 예금주 + 신청번호 끝 4자리) → 관리자가 입금 확인하면 신청 완료. 10분 안에 입금 안 하면 기한 지남(입금했으면 관리자가 확인해서 살릴 수 있음)
// - 신청 후 직접 취소 버튼 없음 (마감 전까지 조건 수정만). 법적 청약철회는 문의로 처리
// - 12/17 밤 12시 마감 → 12/18 저녁 6시 공개
// - 서로 원하는 MBTI·나이·지역이 모두 맞을 때만 1:1 매칭. 상대가 없으면 결제 전액 자동 취소
// - 결과: 상대 MBTI·나이대·지역·한 줄 소개 + 궁합 카드 → 12/23까지 서로 좋아요면 인스타 공개 (안 되면 매칭 종료, 환불 없음)
// 환불: 짝 없는 사람은 신청할 때 받은 환불 계좌로 지웅이 직접 송금 → 관리 페이지에서 '환불 완료'. 메일: Resend (RESEND_API_KEY 있을 때)

export const XM = {
  price: 4900,                                           // 신청 때 금액이 amount에 저장됨 → 환불은 각자 낸 금액으로
  priorityPrice: 9900,                                   // 우선 매칭권 (2026-12-10): 먼저 매칭, 상대 없으면 전액 환불 (남성 환불 없음 공지와 상관없이)
  deadline: Date.parse("2026-12-23T12:00:00+09:00"),     // 12/23 낮 12시 마감 (12/22 밤 12시에서 연장, 지웅 2026-12-22 23:57)
  reveal: Date.parse("2026-12-23T18:00:00+09:00"),       // 12/18 저녁 6시 공개 — 더 일찍 열려면 xl_state의 revealAt(밀리초)을 넣으면 됨 (2026-12-18)
  likeUntil: Date.parse("2026-12-25T00:00:00+09:00"),    // 12/23까지 좋아요
  minBirth: 1970, maxBirth: 2007,                        // 2026년 기준 성인(연 나이 19세 이상)
  batch: 40,                                             // 메일 한 번에 보낼 수 (요청당 외부 호출 제한)
  depositMinutes: 10,                                     // 입금 기다리는 시간 (지웅 결정, 2026-12-07)
  bank: { name: "토스뱅크", number: "1002-8918-2631", holder: "현지웅" },   // 입금 계좌
};
export const BANKS = ["토스뱅크","카카오뱅크","KB국민","신한","우리","하나","NH농협","IBK기업","SC제일","케이뱅크","부산","경남","대구","광주","전북","제주","새마을금고","신협","우체국","수협","씨티"];
export const MBTI = ["ISTJ","ISFJ","INFJ","INTJ","ISTP","ISFP","INFP","INTP","ESTP","ESFP","ENFP","ENTP","ESTJ","ESFJ","ENFJ","ENTJ"];
// 경기는 5개 권역으로 나눔 (스토리 의견 '경기권은 너무 멀다', 지웅 결정 2026-12-20). 도시 묶음은 GG_CITIES
export const REGIONS = ["서울","경기 북부","경기 동부","경기 남부","경기 서부","경기 중부","인천","부산","대구","광주","대전","울산","세종","강원","충북","충남","전북","전남","경북","경남","제주"];
const ANY = 99;   // 나이 상관없음

// ---------- 궁합 ----------
const BEST = {
  INFP: ["ENFJ","ENTJ"], ENFP: ["INFJ","INTJ"], INFJ: ["ENFP","ENTP"], ENTP: ["INFJ","INTJ"],
  INTJ: ["ENFP","ENTP"], INTP: ["ENTJ","ESTJ"], ENTJ: ["INFP","INTP"], ENFJ: ["INFP","ISFP"],
  ISFP: ["ENFJ","ESFJ","ESTJ"], ESFP: ["ISFJ","ISTJ"], ISTP: ["ESFJ","ESTJ"], ESTP: ["ISFJ","ISTJ"],
  ISFJ: ["ESFP","ESTP"], ESFJ: ["ISFP","ISTP"], ISTJ: ["ESFP","ESTP"], ESTJ: ["INTP","ISFP","ISTP"],
};
const isBest = (a, b) => (BEST[a] || []).includes(b) || (BEST[b] || []).includes(a);
function pairHash(a, b) { const s = [a, b].sort().join(""); let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
export function compat(a, b) {
  if (isBest(a, b)) return 93 + (pairHash(a, b) % 5);
  const same = [0, 1, 2, 3].filter((i) => a[i] === b[i]).length;
  const nf = (t) => t[1] === "N" && t[2] === "F", s = (t) => t[1] === "S";
  let v = 66 + same * 4;
  if (a[1] === b[1] && a[0] !== b[0]) v += 6;
  if ((nf(a) && s(b)) || (nf(b) && s(a))) v -= 8;
  return Math.max(55, Math.min(90, v + (pairHash(a, b) % 5) - 2));
}
const LINES = {
  EI: { same: { good: "둘 다 비슷한 에너지라 약속 잡는 속도가 맞아요", care: "둘 다 같은 쪽이라 가끔은 새로운 자극이 필요해요" },
        diff: { good: "한 명은 끌고 한 명은 맞춰 주는 밸런스 조합", care: "주말 계획: 한 명은 밖, 한 명은 집을 원할 수 있어요" } },
  SN: { same: { good: "대화 주제가 잘 통해서 말이 끊기지 않아요", care: "생각이 비슷해서 서로의 빈틈을 못 볼 수 있어요" },
        diff: { good: "현실 감각 + 상상력, 서로 안 보이던 걸 보여 줘요", care: "'만약에~' 얘기에 한 명만 신날 수 있어요" } },
  TF: { same: { good: "고민 상담할 때 서로 원하는 반응을 딱 해 줘요", care: "둘 다 같은 방식이라 싸우면 오래 갈 수 있어요" },
        diff: { good: "해결책과 공감을 둘 다 받을 수 있는 조합", care: "'그래서 해결책은?' vs '그냥 들어 줘' 주의" } },
  JP: { same: { good: "여행 스타일이 맞아서 데이트가 편해요", care: "둘 다 같은 쪽이라 계획이 넘치거나 아예 없을 수 있어요" },
        diff: { good: "한 명은 계획, 한 명은 즉흥 — 데이트가 지루할 틈이 없어요", care: "약속 시간 5분 전 vs 5분 후 도착" } },
};
const TITLES = [[93, "크리스마스 찰떡 궁합"], [82, "말 안 해도 통하는 사이"], [72, "서로 끌리는 반대 매력"], [0, "알아 갈수록 재밌는 사이"]];
export function compatCard(a, b) {
  const score = compat(a, b), good = [], care = [];
  ["EI", "SN", "TF", "JP"].forEach((k, i) => { const l = LINES[k][a[i] === b[i] ? "same" : "diff"]; good.push(l.good); care.push(l.care); });
  const h = pairHash(a, b);
  return { a, b, score, title: TITLES.find(([min]) => score >= min)[1], good: [good[h % 4], good[(h + 2) % 4]], care: [care[(h + 1) % 4]] };
}
function bestChar(type, gender) {
  const t = [...MBTI].sort((x, y) => compat(type, y) - compat(type, x))[0];
  return { partner: t.toLowerCase() + "-" + (gender === "남" ? "f" : "m"), type: t };
}

// ---------- 매칭 ----------
function ageBand(birth) {
  // 나이대('20대 초반') 대신 출생연도로 정확히 보여 줌 (지웅 결정, 2026-12-18 — 07년생이 '10대 후반'으로 떠서 혼란)
  return `${String(birth).slice(2)}년생`;
}
// a가 b를 받아들일 수 있나 (b의 MBTI·나이·지역이 a의 조건 안에 드나)
function accepts(a, b) {
  if (!a.wants.includes(b.mbti)) return false;
  if (!a.regions.includes(b.region)) return false;
  const older = a.birth - b.birth;   // 양수면 b가 연상
  if (older === 0 && a.no_same) return false;   // '동갑은 빼 주세요' (지웅 결정, 2026-12-20)
  if (a.no_soldier && b.soldier) return false;   // 여성 '군인은 사양할게요' (지웅 결정, 2026-12-20)
  if (older > 0 && a.age_up !== ANY && older > a.age_up) return false;
  if (older < 0 && a.age_down !== ANY && -older > a.age_down) return false;
  return true;
}
export const fits = (a, b) => a.gender !== b.gender && accepts(a, b) && accepts(b, a);
// 둘 다 '다른 MBTI도 괜찮아요'를 켰으면 MBTI는 빼고 지역·나이만 서로 맞으면 됨 (2026-12-07 추가)
function acceptsPlace(a, b) { return accepts({ ...a, wants: MBTI }, b); }
export const looseFits = (a, b) => a.gender !== b.gender && !!a.flex && !!b.flex && acceptsPlace(a, b) && acceptsPlace(b, a);
// '환불 대신 최대한 비슷한 상대로' (2026-12-07 추가, 둘 다 켰을 때만): MBTI 무시, 나이는 고른 범위 +1살까지, 지역은 같은 권역까지
// 권역: 대경·부울경은 영남으로 합침 (지웅, 2026-12-07)
const AREA = { 서울: "수도권", 경기: "수도권", "경기 북부": "수도권", "경기 동부": "수도권", "경기 남부": "수도권", "경기 서부": "수도권", "경기 중부": "수도권", 인천: "수도권", 대전: "충청", 세종: "충청", 충북: "충청", 충남: "충청", 광주: "호남", 전북: "호남", 전남: "호남",
  대구: "영남", 경북: "영남", 부산: "영남", 울산: "영남", 경남: "영남", 강원: "강원", 제주: "제주" };
const NEAR_AGE = 1;   // 3살 → 1살 (지웅 결정, 2026-12-18: 나이 차가 너무 벌어짐). '나이 상관없음'은 원래대로 제한 없음
function acceptsNear(a, b) {
  if (!a.regions.includes(b.region) && !a.regions.some((r) => AREA[r] === AREA[b.region])) return false;
  const older = a.birth - b.birth;
  if (older === 0 && a.no_same) return false;
  if (a.no_soldier && b.soldier) return false;
  if (older > 0 && a.age_up !== ANY && older > a.age_up + NEAR_AGE) return false;
  if (older < 0 && a.age_down !== ANY && -older > a.age_down + NEAR_AGE) return false;
  return true;
}
export const nearFits = (a, b) => a.gender !== b.gender && !!a.near && !!b.near && acceptsNear(a, b) && acceptsNear(b, a);
export const canPair = (a, b) => fits(a, b) || looseFits(a, b) || nearFits(a, b);
// 근사 매칭에서 얼마나 벗어났나 (a 기준) — 결과 화면 '다른 점'
function gaps(a, b) {
  const out = [], older = a.birth - b.birth;
  if (!a.wants.includes(b.mbti)) out.push(`MBTI ${b.mbti}`);
  if (older > 0 && a.age_up !== ANY && older > a.age_up) out.push(`나이 ${older - a.age_up}살 더 연상`);
  if (older < 0 && a.age_down !== ANY && -older > a.age_down) out.push(`나이 ${-older - a.age_down}살 더 연하`);
  if (!a.regions.includes(b.region)) out.push(`지역 ${b.region}`);
  return out;
}
const nearRank = (a, b) => compat(a.mbti, b.mbti) - 8 * (gaps(a, b).length + gaps(b, a).length);
// 서로 조건이 맞는 쌍 중에서 최대한 많은 사람이 짝이 되게 (증가 경로 매칭), 같은 수면 궁합 높은 쪽 우선
// 1단계: 서로 원하는 MBTI끼리. 2단계: 남은 사람 중 둘 다 '다른 MBTI도 괜찮아요'면 지역·나이만 맞춰 궁합 높은 순 (1단계 짝은 안 건드림)
// 원하는 상(선택): 조건이 아니라 '최대한 맞춰 주기' — 같은 조건 안에서 서로 원하는 상이면 먼저 짝지음 (지웅 결정, 2026-12-20)
const faceBonus = (m, f) => ((m.want_faces || []).includes(f.face) ? 15 : 0) + ((f.want_faces || []).includes(m.face) ? 15 : 0);
// 1차(크리스마스 소개팅) 때 이미 짝이었던 두 사람은 막차에서 다시 안 붙임 — 카카오 계정(uid)이나 인스타가 같으면 같은 사람으로 봄 (지웅 결정, 2026-12-20)
async function pastPairs(db) {
  try {
    const r = (await db.prepare("SELECT a.uid au, lower(a.insta) ai, b.uid bu, lower(b.insta) bi FROM xm_entries a JOIN xm_entries b ON b.id=a.match_id WHERE a.gender='남'").all()).results;
    const S = new Set();
    for (const x of r) for (const m of [x.au && "u:" + x.au, x.ai && "i:" + x.ai].filter(Boolean)) for (const f of [x.bu && "u:" + x.bu, x.bi && "i:" + x.bi].filter(Boolean)) S.add(m + "|" + f);
    return S;
  } catch (e) { return new Set(); }   // 1차 표가 없으면(로컬 테스트 등) 건너뜀
}
const metBefore = (S, m, f) => S.size > 0 && [m.uid && "u:" + m.uid, m.insta && "i:" + String(m.insta).toLowerCase()].filter(Boolean)
  .some((a) => [f.uid && "u:" + f.uid, f.insta && "i:" + String(f.insta).toLowerCase()].filter(Boolean).some((b) => S.has(a + "|" + b)));
export function runMatch(entries, past = new Set()) {
  const men = entries.filter((e) => e.gender === "남"), women = entries.filter((e) => e.gender === "여");
  const wOf = new Map();   // 여자 id → 남자
  function stage(ok0, rank = (m, f) => compat(m.mbti, f.mbti), mOk = () => true, fOk = () => true) {
    const ok = (m, f) => !metBefore(past, m, f) && ok0(m, f);
    const taken = new Set([...wOf.values()].map((m) => m.id)), done = new Set(wOf.keys());
    const ms = men.filter((m) => !taken.has(m.id) && mOk(m)), ws = women.filter((f) => !done.has(f.id) && fOk(f)), local = new Map();
    const adj = new Map(ms.map((m) => [m.id, ws.filter((f) => ok(m, f)).sort((x, y) => rank(m, y) - rank(m, x))]));
    function aug(m, seen) {
      for (const f of adj.get(m.id)) {
        if (seen.has(f.id)) continue;
        seen.add(f.id);
        const cur = local.get(f.id);
        if (!cur || aug(cur, seen)) { local.set(f.id, m); return true; }
      }
      return false;
    }
    // 상대 후보가 적은 사람부터, 같으면 궁합·원하는 상 점수가 높은 사람부터 (원하는 상이 서로 맞는 짝이 먼저 잡히게, 2026-12-20)
    const best = (m) => Math.max(-1e9, ...adj.get(m.id).map((f) => rank(m, f)));
    for (const m of [...ms].sort((x, y) => adj.get(x.id).length - adj.get(y.id).length || best(y) - best(x))) aug(m, new Set());
    for (const [fid, m] of local) wOf.set(fid, m);
  }
  // 우선 매칭권(2026-12-10): 우선권 가진 사람부터 1·2·3단계로 먼저 짝을 찾고, 그다음 나머지 전체
  const pri = (e) => e.plan === "priority", rk = (m, f) => compat(m.mbti, f.mbti) + faceBonus(m, f), nrk = (m, f) => nearRank(m, f) + faceBonus(m, f);
  for (const [ok, rank] of [[fits, rk], [looseFits, rk], [nearFits, nrk]]) { stage(ok, rank, pri); stage(ok, rank, () => true, pri); }
  stage(fits, rk);
  stage(looseFits, rk);
  stage(nearFits, nrk);
  const byId = new Map(women.map((f) => [f.id, f]));
  return [...wOf.entries()].map(([fid, m]) => { const f = byId.get(fid); return { m, f, score: compat(m.mbti, f.mbti), loose: !fits(m, f), level: fits(m, f) ? 1 : looseFits(m, f) ? 2 : 3 }; });
}

// ---------- 표 ----------
// status: waiting(입금 대기) → paid(입금 확인) → [매칭 확정 뒤 짝 없으면] refund_due(환불할 차례) → refunded(환불 완료)
//         환불 없음에 동의한 남성(no_refund=1, 2026-12-10~)이 짝 없으면 unmatched (환불 없음)
//         waiting이 기한 안에 입금 안 되면 expired, 본인이 입금 전에 지우면 dropped
let xmReady = false;
export async function xmSetup(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS xl_entries (
      id TEXT PRIMARY KEY, uid TEXT NOT NULL, voter TEXT, gender TEXT NOT NULL, birth INTEGER NOT NULL, mbti TEXT NOT NULL,
      wants TEXT NOT NULL, age_up INTEGER NOT NULL, age_down INTEGER NOT NULL, region TEXT NOT NULL, regions TEXT NOT NULL,
      intro TEXT, insta TEXT, email TEXT, status TEXT NOT NULL DEFAULT 'pending', amount INTEGER, payment_key TEXT, method TEXT, ip TEXT,
      created_at INTEGER, paid_at INTEGER, updated_at INTEGER, refunded_at INTEGER, match_id TEXT, liked INTEGER NOT NULL DEFAULT 0, liked_at INTEGER,
      notified INTEGER NOT NULL DEFAULT 0, note TEXT)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS xl_uid ON xl_entries(uid, status)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS xl_status ON xl_entries(status, gender)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS xl_state (k TEXT PRIMARY KEY, v TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS xl_visits (day TEXT NOT NULL, ip TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 1, first_at INTEGER, PRIMARY KEY (day, ip))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS xl_bank (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT, at INTEGER, result TEXT, entry_id TEXT, why TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS xl_reports (id INTEGER PRIMARY KEY AUTOINCREMENT, from_id TEXT NOT NULL, target_id TEXT NOT NULL, reason TEXT, created_at INTEGER, done INTEGER NOT NULL DEFAULT 0)`),
  ]);
  // 계좌이체용 칸 (2026-12-07 추가)
  for (const col of ["ig_ok INTEGER NOT NULL DEFAULT 0", "contact INTEGER NOT NULL DEFAULT 0", "contact_memo TEXT", "refund_bank TEXT", "refund_number TEXT", "refund_holder TEXT", "depositor TEXT", "expires_at INTEGER", "flex INTEGER NOT NULL DEFAULT 0", "near INTEGER NOT NULL DEFAULT 0", "claimed_at INTEGER", "no_refund INTEGER NOT NULL DEFAULT 0", "plan TEXT NOT NULL DEFAULT 'basic'", "seen_at INTEGER", "ideal TEXT", "kakao_id TEXT", "phone TEXT", "height INTEGER", "face TEXT", "no_same INTEGER NOT NULL DEFAULT 0", "soldier INTEGER NOT NULL DEFAULT 0", "no_soldier INTEGER NOT NULL DEFAULT 0", "want_faces TEXT", "rejected INTEGER NOT NULL DEFAULT 0", "rejected_at INTEGER"]) {
    try { await db.prepare(`ALTER TABLE xl_entries ADD COLUMN ${col}`).run(); } catch (e) { /* 이미 있음 */ }
  }
}
async function getState(db) {
  const r = (await db.prepare("SELECT k, v FROM xl_state").all()).results;
  const s = Object.fromEntries(r.map((x) => [x.k, x.v]));
  return { open: s.open === "1", matched: s.matched === "1", menNoRefundAt: Number(s.menNoRefund) || 0, revealAt: Number(s.revealAt) || 0, testUid: s.testUid || "", testKey: s.testKey || "" };
}
const setState = (db, k, v) => db.prepare("INSERT INTO xl_state (k, v) VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(k, v).run();
function newId() {
  const d = new Date(Date.now() + 9 * 3600e3).toISOString().slice(2, 10).replace(/-/g, "");
  const r = [...crypto.getRandomValues(new Uint8Array(4))].map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  return `XL-${d}-${r}`;
}
function phase(now, st) {
  if (now < XM.deadline) return "open";
  if (now < (Number(st.revealAt) || XM.reveal) || !st.matched) return "matching";   // revealAt: 지웅이 일찍 열 때 쓰는 값
  return "reveal";
}
// 입금 기한: 신청 후 10분 (2026-12-07 5분 → 10분)
const expiresOf = (now) => now + XM.depositMinutes * 60e3;
const parse = (e) => e && { ...e, wants: JSON.parse(e.wants || "[]"), regions: JSON.parse(e.regions || "[]"), want_faces: JSON.parse(e.want_faces || "[]") };
const mine = (e) => e && {
  id: e.id, status: e.status, gender: e.gender, birth: e.birth, mbti: e.mbti, wants: e.wants, ageUp: e.age_up, ageDown: e.age_down,
  region: e.region, regions: e.regions, intro: e.intro, insta: e.insta, email: e.email || "", paidAt: e.paid_at,
  depositor: e.depositor, expiresAt: e.expires_at, amount: e.amount, flex: !!e.flex, near: !!e.near, claimedAt: e.claimed_at || null, noRefund: !!e.no_refund, plan: e.plan || "basic",
  refundBank: e.refund_bank || "", refundNumber: e.refund_number || "", refundHolder: e.refund_holder || "",
  ideal: e.ideal || "", kakaoId: e.kakao_id || "", phone: e.phone || "", height: e.height || null, face: e.face || "", noSame: !!e.no_same, soldier: !!e.soldier, noSoldier: !!e.no_soldier, wantFaces: e.want_faces || [],
};

// 신청서 확인 (만들기·수정 공통)
function readForm(body, h) {
  const gender = body.gender === "남" || body.gender === "여" ? body.gender : null;
  if (!gender) return { error: "성별을 골라 주세요" };
  const birth = Math.floor(Number(body.birth));
  if (!(birth >= XM.minBirth && birth <= XM.maxBirth)) return { error: `성인(${XM.maxBirth}년생까지)만 신청할 수 있어요` };
  if (!body.adult) return { error: "성인 확인에 체크해 주세요" };
  if (!MBTI.includes(body.mbti)) return { error: "내 MBTI를 골라 주세요" };
  const wants = [...new Set((Array.isArray(body.wants) ? body.wants : []).filter((t) => MBTI.includes(t)))];
  if (!wants.length) return { error: "만나고 싶은 MBTI를 하나 이상 골라 주세요" };
  const age = (v) => { v = Math.floor(Number(v)); return v === ANY ? ANY : v >= 0 && v <= 10 ? v : null; };
  const ageUp = age(body.ageUp), ageDown = age(body.ageDown);
  if (ageUp === null || ageDown === null) return { error: "만나고 싶은 나이를 확인해 주세요" };
  if (!REGIONS.includes(body.region)) return { error: "사는 지역을 골라 주세요" };
  const regions = [...new Set((Array.isArray(body.regions) ? body.regions : []).filter((t) => REGIONS.includes(t)))];
  if (!regions.length) return { error: "만나고 싶은 지역을 하나 이상 골라 주세요" };
  const intro = h.clean(body.intro, 100);   // 한 줄 소개 → 자기소개 100자 (지웅 결정, 2026-12-20)
  if (intro.length < 10) return { error: "자기소개를 10자 이상 적어 주세요" };
  if (/https?:|www\.|@|01[0-9][\s-]?\d{3,4}|카톡|kakao|오픈채팅|인스타|insta/i.test(intro)) return { error: "자기소개엔 연락처·아이디를 넣을 수 없어요" };
  const insta = h.cleanInsta(body.insta);
  if (!insta) return { error: "인스타그램 아이디를 확인해 주세요" };
  // 이상형(선택)·카톡 아이디·전화번호(필수) — 매칭 알림은 카톡, 카톡이 틀리면 문자 (지웅 결정, 2026-12-20)
  const ideal = h.clean(body.ideal, 60);
  if (ideal.length < 5) return { error: "이상형을 5자 이상 적어 주세요" };   // 이상형 필수 (지웅 결정, 2026-12-20)
  if (/https?:|www\.|@|01[0-9][\s-]?\d{3,4}|카톡|kakao|오픈채팅|인스타|insta/i.test(ideal)) return { error: "이상형엔 연락처·아이디를 넣을 수 없어요" };
  // 키·닮은꼴(○○상) — 상대에게 보임 (지웅 결정, 2026-12-20)
  const height = Math.round(Number(body.height));
  if (!(height >= 140 && height <= 210)) return { error: "키를 확인해 주세요 (cm, 숫자만)" };
  const face = h.clean(body.face, 10);
  if (face.length < 2) return { error: "닮은꼴(○○상)을 골라 주세요" };
  if (/https?:|@|\d{3,}|카톡|kakao|인스타|insta/i.test(face)) return { error: "닮은꼴엔 연락처·아이디를 넣을 수 없어요" };
  // 남성: 현역 군인 여부 필수 / 여성: 군인 사양 선택 (지웅 결정, 2026-12-20)
  // 군인 여부 질문은 뺌 (지웅 결정, 2026-12-20 16:51) — 칸은 남겨 두고 늘 0
  const soldier = 0;
  const noSoldier = 0;
  const wantFaces = [...new Set((Array.isArray(body.wantFaces) ? body.wantFaces : []).map((t) => h.clean(t, 10)).filter((t) => t.length >= 2))].slice(0, 8);
  const kakaoId = String(body.kakaoId ?? "").trim().replace(/\s/g, "").slice(0, 30);
  if (!/^[A-Za-z0-9._-]{2,30}$/.test(kakaoId)) return { error: "카카오톡 아이디를 확인해 주세요 (영문·숫자·. _ -)" };
  const phone = String(body.phone ?? "").replace(/[^0-9]/g, "");
  if (!/^01[016789]\d{7,8}$/.test(phone)) return { error: "전화번호를 확인해 주세요 (010으로 시작하는 번호)" };
  const email = h.clean(body.email, 80);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "이메일을 확인해 주세요 (비워 둬도 돼요)" };
  const refundBank = BANKS.includes(body.refundBank) ? body.refundBank : null;
  if (!refundBank) return { error: "환불 받을 은행을 골라 주세요" };
  const refundNumber = String(body.refundNumber ?? "").replace(/[^0-9-]/g, "").slice(0, 20);
  if (refundNumber.replace(/-/g, "").length < 8) return { error: "환불 받을 계좌번호를 확인해 주세요" };
  const refundHolder = h.clean(body.refundHolder, 10).replace(/\s/g, "");
  if (refundHolder.length < 2) return { error: "예금주(입금자) 이름을 적어 주세요" };
  return { gender, birth, mbti: body.mbti, wants, flex: body.flex ? 1 : 0, near: body.near ? 1 : 0, ageUp, ageDown, region: body.region, regions, intro, insta, email, refundBank, refundNumber, refundHolder, ideal, kakaoId, phone, height, face, noSame: body.noSame ? 1 : 0, soldier, noSoldier, wantFaces };
}

// ---------- 메일 ----------
async function mail(env, to, subject, html) {
  if (!env.RESEND_API_KEY || !to) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + String(env.RESEND_API_KEY).trim(), "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.NOTIFY_FROM || "웅이프 <onboarding@resend.dev>", to: [to], subject, html }),
    });
    return r.ok;
  } catch (e) { return false; }
}
const mailBox = (title, body, origin) => `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;max-width:480px">
  <h2 style="margin:0 0 10px">${title}</h2><p>${body}</p>
  <p><a href="${origin}/last/" style="display:inline-block;padding:12px 20px;border-radius:12px;background:#e0474f;color:#fff;font-weight:700;text-decoration:none">확인하러 가기</a></p>
  <p style="color:#888;font-size:12px">웅이프 크리스마스 MBTI 소개팅 · 신청할 때 적은 이메일로 보내 드렸어요</p></div>`;

// ---------- 입금 알림 자동 확인 (2026-12-10) ----------
// 폰(MacroDroid)이 은행 앱 입금 알림 글자를 그대로 보내면, 입금자명 + 금액이 맞는 신청을 찾아 입금 확인 처리.
// 주소 열쇠는 관리자 비밀번호에서 만들어서 따로 설정할 게 없음 (관리자 페이지에 주소가 뜸)
export async function bankHookKey(env) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(env.ADMIN_PASSWORD || "woongif").trim() + "|xmas-bank-hook"));
  return [...new Uint8Array(d)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const squash = (t) => String(t || "").replace(/\s+/g, "");
// 알림 글자 → 금액 후보 (2,900 / 2900원 / 2,900원 등). 잔액·계좌번호 숫자도 섞이지만 신청 금액과 같은지만 봄
export const amountsIn = (t) => [...String(t || "").matchAll(/\d{1,3}(?:,\d{3})+|\d+/g)].map((m) => Number(m[0].replace(/,/g, "")));
// 입금 알림인지 (출금·결제 알림은 무시)
export const looksDeposit = (t) => /입금|받았|보냈어요|보냈습니다|송금|이체/.test(t) && !/출금|결제|승인|님에게/.test(t.replace(/입금/g, ""));
// 후보 고르기: 알림에 입금자명이 들어 있고 금액이 맞는 신청. 같은 사람(uid)의 여러 신청은 하나로 봄. 이름이 긴 쪽 우선(김민 < 김민지)
export function pickDeposit(text, entries) {
  const t = squash(text), nums = amountsIn(text);
  let c = entries.filter((e) => e.depositor && squash(e.depositor).length >= 2 && t.includes(squash(e.depositor)) && nums.includes(e.amount));
  if (!c.length) {
    const byName = entries.filter((e) => e.depositor && squash(e.depositor).length >= 2 && t.includes(squash(e.depositor)));
    return { why: byName.length ? `이름(${byName[0].depositor})은 있는데 금액이 안 맞음` : "맞는 입금자명이 없음" };
  }
  const longest = Math.max(...c.map((e) => squash(e.depositor).length));
  c = c.filter((e) => squash(e.depositor).length === longest);
  const uids = [...new Set(c.map((e) => e.uid))];
  if (uids.length > 1) return { why: `같은 이름 ${uids.length}명이 입금 대기 중 (${c[0].depositor})` };
  c.sort((x, y) => (x.status === "waiting" ? 0 : 1) - (y.status === "waiting" ? 0 : 1) || y.created_at - x.created_at);
  return { entry: c[0] };
}

// 우선 매칭권 남은 수: 입금 확인된 반대 성별 수까지만 팜 (우선권끼리도 짝이 모자라지 않게, 2026-12-10)
async function priorityLeft(db, gender) {
  return 99999;   // 막차: 우선 승차권 수량 제한 없음 (지웅 결정, 2026-12-20)
  const opp = gender === "남" ? "여" : "남";
  const r = await db.prepare(`SELECT SUM(gender=? AND status='paid') o, SUM(gender=? AND plan='priority' AND status IN ('waiting','paid')) p FROM xl_entries`).bind(opp, gender).first();
  return Math.max(0, (r.o || 0) - (r.p || 0));
}

// 신청자 수: 신청 받는 동안엔 매번 세고, 마감 뒤엔 5분 동안 같은 값을 씀 (결과 공개 때 몰리는 요청 줄이기, 2026-12-11)
let fitCache = { key: "", at: 0, fit: new Map() };   // 관리 페이지 매칭 가능/불가 표시 1분 재사용 (2026-12-11)
let appliedCache = { key: "", n: 0, at: 0 };
async function appliedCount(db, st, ph, now) {
  const key = st.matched ? "m" : "p";
  if (ph !== "open" && appliedCache.key === key && now - appliedCache.at < 5 * 60e3) return appliedCache.n;
  const n = (await db.prepare(`SELECT COUNT(*) n FROM xl_entries WHERE status ${st.matched ? "IN ('paid','refund_due','refunded','unmatched')" : "= 'paid'"}`).first()).n;
  appliedCache = { key, n, at: now };
  return n;
}

// ---------- API ----------
// h = 신청소 API 쪽 도우미 {json, err, clean, cleanInsta, validVoter, whoAmI, readSession, kakaoOn, ipHash}
export async function lastApi({ path, method, body, url, request, env, db, salt, h, waitUntil }) {
  if (!path.startsWith("last/") && !path.startsWith("admin/last")) return null;
  if (!xmReady) { await xmSetup(db); xmReady = true; }   // 표 만들기는 워커가 뜰 때 한 번만 (요청마다 하면 사람 몰릴 때 DB가 막힘)
  const now = Number(env.XMAS_NOW) || Date.now();   // 로컬 테스트용 시간 덮어쓰기
  const st = await getState(db), { json, err } = h; let ph = phase(now, st);
  // 입금 기한이 지난 신청은 자동 취소 — 매칭 확정 뒤엔 입금 대기 신청이 없어서 건너뜀 (결과 공개 때 몰리는 요청에 DB 쓰기 안 하게, 2026-12-11)
  if (!st.matched) await db.prepare("UPDATE xl_entries SET status='expired' WHERE status='waiting' AND expires_at<?").bind(now).run();
  const voter = body.voter || url.searchParams.get("voter") || "";
  const uid = await h.whoAmI(request, env, voter);
  // 공개 전 실제 경로 점검: 지웅 계정(testUid)만 먼저 공개 화면으로 — 테스트 신청서(XM-261218-TEST)로 진짜 결과·좋아요 흐름을 그대로 탐 (2026-12-18)
  if (uid && st.testUid && uid === st.testUid && st.matched && now >= XM.deadline) ph = "reveal";
  if (path === "last/test-claim" && method === "POST") {
    if (!st.testKey || String(body.key || "") !== st.testKey) return err("없는 주소예요", 404);
    if (!uid) return err("먼저 카카오로 로그인해 주세요", 401);
    await db.batch([
      db.prepare("INSERT INTO xl_state (k, v) VALUES ('testUid', ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(uid),
      db.prepare("UPDATE xl_entries SET uid=? WHERE id='XL-261223-TEST'").bind(uid),
    ]);
    return json({ ok: true });
  }
  // 다른 카카오 계정으로 신청해서 결과가 안 보이는 사람용: 지웅이 인스타 DM으로 보낸 1회용 주소(?claim=코드)를 로그인한 채로 열면
  // 그 신청서가 지금 카카오 계정으로 옮겨짐. 코드는 xl_state의 claim:<코드> = 신청번호 (2026-12-18)
  if (path === "last/claim" && method === "POST" && body.code) {   // 1회용 계정 옮기기 주소 — code 없으면 아래 '입금했어요'로 (2026-12-20 버그 수정)
    const code = String(body.code || "").slice(0, 40);
    const row = code ? await db.prepare("SELECT v FROM xl_state WHERE k=?").bind("claim:" + code).first() : null;
    if (!row) return err("이미 사용했거나 없는 주소예요. 웅이프에게 DM 주세요", 404);
    if (!uid) return err("먼저 카카오로 로그인한 뒤 이 주소를 다시 열어 주세요", 401);
    const mine0 = await db.prepare("SELECT id FROM xl_entries WHERE uid=? AND status IN ('waiting','paid','refund_due','refunded','unmatched') AND id<>?").bind(uid, row.v).first();
    if (mine0) return err("이 카카오 계정에는 이미 다른 신청서가 있어요. 웅이프에게 DM 주세요", 409);
    await db.batch([
      db.prepare("UPDATE xl_entries SET uid=?, note=TRIM(COALESCE(note,'')||' / 12/18 카카오 계정 다시 연결(인스타 DM 확인)') WHERE id=?").bind(uid, row.v),
      db.prepare("DELETE FROM xl_state WHERE k=?").bind("claim:" + code),
    ]);
    return json({ ok: true });
  }
  const myEntry = async () => uid ? parse(await db.prepare(`SELECT * FROM xl_entries WHERE uid=? AND status IN ('waiting','paid','refund_due','refunded','unmatched','expired')
    ORDER BY CASE status WHEN 'paid' THEN 0 WHEN 'refund_due' THEN 1 WHEN 'unmatched' THEN 1 WHEN 'refunded' THEN 2 WHEN 'waiting' THEN 3 ELSE 4 END, created_at DESC LIMIT 1`).bind(uid).first()) : null;
  const markPaid = async (e, how) => {
    await db.prepare("UPDATE xl_entries SET status='paid', paid_at=?, method=? WHERE id=? AND status IN ('waiting','expired')").bind(now, how, e.id).run();
    if (e.email) { const job = mail(env, e.email, "크리스마스 막차 소개팅 신청이 완료됐어요", mailBox("입금 확인됐어요!", "크리스마스 막차 소개팅 신청이 완료됐어요. 결과는 12월 23일 저녁 6시에 공개돼요.", url.origin)); if (waitUntil) waitUntil(job); else await job; }
  };

  if (path === "last/config" && method === "GET") {
    // 방문 기록 (관리자 화면에서만 보여 줌) — 한국 날짜별·접속자별로 한 줄, 다시 오면 n만 늘림
    if (url.searchParams.get("v") === "1") {
      const day = new Date(now + 9 * 3600e3).toISOString().slice(0, 10), vip = await h.ipHash(request, salt);
      const rec = db.prepare("INSERT INTO xl_visits (day, ip, n, first_at) VALUES (?, ?, 1, ?) ON CONFLICT(day, ip) DO UPDATE SET n = n + 1").bind(day, vip, now).run();
      waitUntil ? waitUntil(rec) : await rec;
    }
    return json({
      open: st.open, phase: ph, price: XM.price, deadline: XM.deadline, reveal: XM.reveal, likeUntil: XM.likeUntil, now,
      regions: REGIONS, banks: BANKS, bank: XM.bank, depositMinutes: XM.depositMinutes, minBirth: XM.minBirth, maxBirth: XM.maxBirth,
      kakao: h.kakaoOn(env), loggedIn: !!(await h.readSession(request, env)), me: mine(await myEntry()),
      // 지금까지 신청(입금 확인)한 사람 수 — 전체 숫자만 공개 (MBTI별·성별은 공개 안 함, 2026-12-07)
      // 정확한 수 대신 500명 단위로 내려서 공개 — 화면엔 '1,500+명'으로 보임 (지웅 결정, 2026-12-11)
      // 3,000명이 넘으면 더 늘어도 '3,000+'에서 멈춤 (지웅 결정, 2026-12-17 — 이전엔 2,000+)
      applied: await appliedCount(db, st, ph, now),   // 정확한 숫자 그대로 (지웅 요청 12/21)
      // 남성 신청이 많아 성비 맞추기: 이 시각 이후 신청한 남성은 매칭 안 돼도 환불 없음 (지웅 결정, 2026-12-10)
      menNoRefund: true,
      // 우선 매칭권 남은 수는 신청 받는 동안만 셈 (표 전체를 훑는 계산이라 마감 뒤엔 건너뜀, 2026-12-11)
      priorityPrice: XM.priorityPrice, priorityLeft: ph === "open" ? { 남: await priorityLeft(db, "남"), 여: await priorityLeft(db, "여") } : { 남: 0, 여: 0 },
    });
  }

  if (path === "last/create" && method === "POST") {
    if (!st.open) return err("아직 신청을 받지 않아요. 조금만 기다려 주세요!");
    if (now >= XM.deadline) return err("신청이 마감됐어요");
    if (!uid) return err(h.kakaoOn(env) ? "먼저 카카오로 로그인해 주세요" : "다시 시도해 주세요", 401);
    const had = await myEntry();
    if (had && !["refunded", "expired"].includes(had.status)) return err("이미 신청했어요. 신청 화면에서 확인해 주세요", 409);
    const f = readForm(body, h);
    if (f.error) return err(f.error);
    if (!body.terms) return err("이용약관·환불정책·개인정보 수집에 동의해 주세요");
    const plan = body.plan === "priority" ? "priority" : "basic";
    if (plan === "priority" && (await priorityLeft(db, f.gender)) <= 0) return err("우선 매칭권이 다 팔렸어요. 일반 신청으로 해 주세요");
    const noRefund = plan === "basic" && f.gender === "남";   // 막차: 남성 일반은 처음부터 환불 없음(성비), 여성 일반·우선은 남녀 모두 짝 없으면 전액 환불 (지웅 결정, 2026-12-20)
    if (noRefund && body.noRefundAgree !== true) return err("남성 신청은 '상대가 없어도 환불되지 않음'에 동의해야 신청할 수 있어요");
    const ip = await h.ipHash(request, salt);
    const n = await db.prepare("SELECT COUNT(*) n FROM xl_entries WHERE ip=? AND created_at>?").bind(ip, now - 86400e3).first();
    if (n.n >= 20) return err("오늘은 신청서를 너무 많이 만들었어요. 내일 다시 해 주세요", 429);
    const id = newId(), depositor = f.refundHolder.slice(0, 10);   // 입금자명 = 본인 이름 (코드 붙이기는 2026-12-08 없앰: 코드 빼고 보냈다가 두 번 입금하는 일이 많았음)
    await db.prepare(`INSERT INTO xl_entries (id, uid, voter, gender, birth, mbti, wants, age_up, age_down, region, regions, intro, insta, email, status, amount, ip, created_at,
      refund_bank, refund_number, refund_holder, depositor, expires_at, flex, near, no_refund, plan, ideal, kakao_id, phone, height, face, no_same, soldier, no_soldier, want_faces)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'waiting',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(id, uid, h.validVoter(voter) ? voter : null, f.gender, f.birth, f.mbti, JSON.stringify(f.wants), f.ageUp, f.ageDown, f.region, JSON.stringify(f.regions),
        f.intro, f.insta, f.email || null, plan === "priority" ? XM.priorityPrice : XM.price, ip, now, f.refundBank, f.refundNumber, f.refundHolder, depositor, expiresOf(now), f.flex, f.near, noRefund ? 1 : 0, plan, f.ideal || null, f.kakaoId, f.phone, f.height, f.face, f.noSame, f.soldier, f.noSoldier, JSON.stringify(f.wantFaces)).run();
    return json({ me: mine(parse(await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(id).first())) });
  }

  // '입금했어요' — 10분 기한을 멈추고 관리자 확인을 기다림 (확인이 늦어 기한 지나서 다시 신청·중복 입금하는 일 방지, 2026-12-08)
  if (path === "last/claim" && method === "POST") {
    const e = await myEntry();
    if (!e || !["waiting", "expired"].includes(e.status)) return err("입금을 기다리는 신청이 없어요", 404);
    if (st.matched) return err("매칭을 확정한 뒤라 받을 수 없어요. DM으로 문의해 주세요");
    await db.prepare("UPDATE xl_entries SET status='waiting', claimed_at=?, expires_at=?, updated_at=? WHERE id=?").bind(now, now + 3 * 86400e3, now, e.id).run();
    return json({ me: mine(parse(await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(e.id).first())) });
  }
  if (path === "last/update" && method === "POST") {
    if (now >= XM.deadline) return err("마감돼서 조건을 바꿀 수 없어요");
    const e = await myEntry();
    if (!e || !["waiting", "paid"].includes(e.status)) return err("신청 내역이 없어요", 404);
    const f = readForm({ ...body, adult: true }, h);
    if (f.error) return err(f.error);
    if (f.gender !== e.gender) return err("성별은 바꿀 수 없어요. 잘못 골랐으면 DM으로 알려 주세요");
    await db.prepare(`UPDATE xl_entries SET gender=?, birth=?, mbti=?, wants=?, age_up=?, age_down=?, region=?, regions=?, intro=?, insta=?, email=?,
      refund_bank=?, refund_number=?, refund_holder=?, flex=?, near=?, ideal=?, kakao_id=?, phone=?, height=?, face=?, no_same=?, soldier=?, no_soldier=?, want_faces=?, updated_at=?, depositor=CASE WHEN status='waiting' THEN ? ELSE depositor END WHERE id=?`)
      .bind(f.gender, f.birth, f.mbti, JSON.stringify(f.wants), f.ageUp, f.ageDown, f.region, JSON.stringify(f.regions), f.intro, f.insta, f.email || null,
        f.refundBank, f.refundNumber, f.refundHolder, f.flex, f.near, f.ideal || null, f.kakaoId, f.phone, f.height, f.face, f.noSame, f.soldier, f.noSoldier, JSON.stringify(f.wantFaces), now, f.refundHolder.slice(0, 10), e.id).run();
    return json({ me: mine(parse(await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(e.id).first())) });
  }

  // 입금 전에만 본인이 신청서를 지울 수 있음 (돈이 오가기 전)
  if (path === "last/drop" && method === "POST") {
    const e = await myEntry();
    if (!e || !["waiting", "expired"].includes(e.status)) return err("입금 전 신청서만 지울 수 있어요");
    await db.prepare("UPDATE xl_entries SET status='dropped' WHERE id=?").bind(e.id).run();
    return json({ ok: true });
  }

  // 결과 화면 미리 보기 — 가짜 예시 데이터만 돌려줌 (실제 신청자 정보 없음). 화면 주소에 ?demo=1·2·3·waiting·mutual·refund·norefund (2026-12-18)
  if (path === "last/demo" && method === "GET") {
    const s = url.searchParams.get("s") || "1";
    const me = (o = {}) => ({ id: "XL-261223-DEMO", status: "paid", gender: "남", birth: 2002, mbti: "ISFP", wants: ["ENFJ", "ESFJ", "ENFP"], ageUp: 3, ageDown: 3, region: "부산", regions: ["부산", "경남"], intro: "미리 보기용 예시예요", insta: "woong.if", email: "", paidAt: now, depositor: "예시", expiresAt: now, amount: XM.price, flex: true, near: true, claimedAt: null, noRefund: false, plan: "basic", refundBank: "", refundNumber: "", refundHolder: "", ...o });
    const pt = (mb, insta = null, o = {}) => ({ mbti: mb, age: "20대 중반", region: "부산", intro: "운동 좋아하고 맛집 찾아다니는 거 좋아해요. 편하게 얘기해요!", ideal: "웃음 많고 산책 좋아하는 사람", height: 178, face: "강아지상", insta, ...o });
    const hit = (mb, o = {}, p = {}) => ({ me: me(), liked: false, mutual: false, likeClosed: false, partner: pt(mb, null, p), loose: false, level: 1, gaps: [], card: compatCard("ISFP", mb), ...o });
    const none = (m, o) => { const c = bestChar(m.mbti, m.gender); return { me: m, refunded: false, noRefund: false, cancelled: false, partner: null, char: c, card: compatCard(m.mbti, c.type), ...o }; };
    const res = {
      "1": () => hit("ENFJ"),
      "2": () => hit("ISTJ", { loose: true, level: 2 }),
      "3": () => hit("ENTP", { loose: true, level: 3, gaps: ["MBTI ENTP", "나이 1살 더 연상", "지역 대구"] }, { region: "대구", age: "20대 후반" }),
      waiting: () => hit("ENFJ", { liked: true }),
      mutual: () => ({ ...hit("ENFJ", { liked: true, mutual: true }), partner: pt("ENFJ", "example_id") }),
      refund: () => none(me({ status: "refund_due", refundBank: "예시은행", refundNumber: "000-0000-0000", refundHolder: "예시" }), {}),
      norefund: () => none(me({ status: "unmatched", noRefund: true }), { noRefund: true }),
    }[s];
    if (!res) return err("없는 미리 보기예요", 404);
    return json(res());
  }

  if (path === "last/result" && method === "GET") {
    if (ph !== "reveal") return err("결과는 12월 23일 저녁 6시에 공개돼요!", 403);
    const e = await myEntry();
    if (!e || !["paid", "refund_due", "refunded", "unmatched"].includes(e.status)) return err("신청 내역이 없어요", 404);
    // 결과를 처음 본 시각 기록 (관리자 '결과 확인 현황') — 한 사람당 한 번만 씀, 실패해도 결과는 그대로 보여 줌 (2026-12-18)
    if (!e.seen_at) { const w = db.prepare("UPDATE xl_entries SET seen_at=? WHERE id=? AND seen_at IS NULL").bind(now, e.id).run().catch(() => {}); if (waitUntil) waitUntil(w); else await w; }
    const p = e.match_id ? parse(await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(e.match_id).first()) : null;
    // cancelled: 매칭 전에 본인 요청 등으로 취소·환불된 신청 — 확정 때 짝 없는 사람은 note가 '미매칭'으로 시작함 (2026-12-13)
    if (!p) { const c = bestChar(e.mbti, e.gender); return json({ me: mine(e), refunded: e.status === "refunded", noRefund: e.status === "unmatched", cancelled: !String(e.note || "").startsWith("미매칭") && e.status !== "unmatched", partner: null, char: c, card: compatCard(e.mbti, c.type) }); }
    const mutual = !!(e.liked && p.liked);
    return json({
      me: mine(e), liked: !!e.liked, mutual, likeClosed: now >= XM.likeUntil && !mutual,
      partnerSeen: !!(p.seen_at || p.liked || p.rejected), rejected: !!e.rejected, partnerRejected: !!p.rejected,   // 상대가 결과를 열어 봤는지 (지웅 요청, 2026-12-19)
      partner: { mbti: p.mbti, age: ageBand(p.birth), region: p.region, intro: p.intro, ideal: p.ideal || "", height: p.height || null, face: p.face || "", soldier: !!p.soldier, insta: mutual ? p.insta : null }, loose: !fits(e, p), level: fits(e, p) ? 1 : looseFits(e, p) ? 2 : 3, gaps: fits(e, p) || looseFits(e, p) ? [] : gaps(e, p),
      card: compatCard(e.mbti, p.mbti),
    });
  }

  // 거절('이번엔 넘길게요', 지웅 요청 2026-12-20): 좋아요 보내기 전에만, 되돌릴 수 없음. 상대 화면엔 '상대가 넘겼어요'로 보임
  if (path === "last/reject" && method === "POST") {
    if (ph !== "reveal") return err("결과는 12월 23일 저녁 6시에 공개돼요!", 403);
    if (now >= XM.likeUntil) return err("좋아요 기한(12월 24일)이 지나서 매칭이 이미 끝났어요");
    const e = await myEntry();
    if (!e || !e.match_id) return err("매칭 상대가 없어요", 404);
    if (e.liked) return err("이미 좋아요를 보내서 넘길 수 없어요");
    if (!e.rejected) await db.prepare("UPDATE xl_entries SET rejected=1, rejected_at=? WHERE id=?").bind(now, e.id).run();
    return json({ ok: true });
  }
  if (path === "last/like" && method === "POST") {
    if (ph !== "reveal") return err("결과는 12월 23일 저녁 6시에 공개돼요!", 403);
    if (now >= XM.likeUntil) return err("좋아요 기한(12월 24일)이 지났어요");
    const e = await myEntry();
    if (!e || !e.match_id) return err("매칭 상대가 없어요", 404);
    if (e.rejected) return err("이미 넘긴 매칭이라 좋아요를 보낼 수 없어요");
    const pr = await db.prepare("SELECT rejected FROM xl_entries WHERE id=?").bind(e.match_id).first();
    if (pr?.rejected) return err("아쉽게도 상대가 이번 매칭을 넘겼어요");
    if (!e.liked) await db.prepare("UPDATE xl_entries SET liked=1, liked_at=? WHERE id=?").bind(now, e.id).run();
    const p = await db.prepare("SELECT liked, insta, email FROM xl_entries WHERE id=?").bind(e.match_id).first();
    if (p?.liked && !e.liked) {
      const t = "서로 좋아요! 크리스마스 매칭 성공", b = "매칭 상대도 좋아요를 눌렀어요. 이제 서로의 인스타 아이디를 볼 수 있어요.";
      const job = Promise.all([mail(env, e.email, t, mailBox(t, b, url.origin)), mail(env, p.email, t, mailBox(t, b, url.origin))]);
      if (waitUntil) waitUntil(job); else await job;
    }
    return json({ mutual: !!p?.liked, insta: p?.liked ? p.insta : null });
  }

  if (path === "last/report" && method === "POST") {
    const e = await myEntry();
    if (!e || !e.match_id) return err("신고할 상대가 없어요", 404);
    const reason = h.clean(body.reason, 300);
    if (reason.length < 2) return err("어떤 일이 있었는지 적어 주세요");
    await db.prepare("INSERT INTO xl_reports (from_id, target_id, reason, created_at) VALUES (?,?,?,?)").bind(e.id, e.match_id, reason, now).run();
    return json({ ok: true });
  }

  // ---------- 관리 (비밀번호 확인은 신청소 관리자 API에서 먼저 함) ----------
  if (path === "admin/last" && method === "GET") {
    const rows = (await db.prepare("SELECT * FROM xl_entries WHERE status IN ('waiting','paid','refund_due','refunded','unmatched') OR (status='expired' AND created_at>?) ORDER BY created_at DESC").bind(now - 3 * 86400e3).all()).results.map(parse);
    const reports = (await db.prepare("SELECT * FROM xl_reports ORDER BY created_at DESC").all()).results;
    // 최근 3일 지워진 신청 — 입금했는데 지워진 경우 되살리기용 (2026-12-08)
    const dropped = (await db.prepare("SELECT id, gender, mbti, birth, region, depositor, note, created_at FROM xl_entries WHERE status='dropped' AND created_at>? ORDER BY created_at DESC").bind(now - 3 * 86400e3).all()).results;
    const byId = new Map(rows.map((r) => [r.id, r]));
    const c = (fn) => rows.filter(fn).length;
    const real = (r) => !["waiting", "expired"].includes(r.status);
    // 매칭 가능/불가 (입금 확인된 사람끼리, 지금 매칭을 돌리면 짝이 생기나) — 2026-12-07 추가
    const pool = rows.filter(real);
    // 매칭 가능/불가 표시는 1분 동안 재사용 — 2,000명이 넘으면서 계산이 1초 가까이 걸려 관리 페이지가 느려짐 (2026-12-11)
    // 신청 목록·입금 상태·숫자는 매번 새로 읽고, '짝 생기나' 표시만 최대 1분 늦을 수 있음
    const fitKey = st.matched ? "m" : "p";
    if (!(fitCache.key === fitKey && now - fitCache.at < 60e3)) {
      const pairOf = new Map();
      if (st.matched) rows.forEach((r) => r.match_id && pairOf.set(r.id, r.match_id));
      else for (const p of runMatch(pool.filter((r) => r.status === "paid").sort((x, y) => x.created_at - y.created_at || (x.id < y.id ? -1 : 1)), await pastPairs(db))) { pairOf.set(p.m.id, p.f.id); pairOf.set(p.f.id, p.m.id); }
      const opp = { 남: pool.filter((o) => o.gender === "여"), 여: pool.filter((o) => o.gender === "남") };   // 반대 성별끼리만 비교 (같은 성별은 어차피 짝 안 됨)
    const why = (e, pool) => {
      if (pool.some((o) => nearFits(e, o))) return "근사 매칭 후보가 다른 사람과 짝이 됨";
      const opp = pool.filter((o) => o.gender !== e.gender);
      if (!opp.length) return "반대 성별 신청자가 아직 없음";
      const mb = opp.filter((o) => e.wants.includes(o.mbti) && o.wants.includes(e.mbti));
      if (!mb.length && !(e.flex && opp.some((o) => o.flex))) return e.flex ? "서로 원하는 MBTI가 맞는 사람이 없음 (다른 MBTI OK인 이성도 없음)" : "서로 원하는 MBTI가 맞는 사람이 없음 (다른 MBTI OK 꺼 둠)";
      const rg = (e.flex ? [...new Set([...mb, ...opp.filter((o) => o.flex)])] : mb).filter((o) => e.regions.includes(o.region) && o.regions.includes(e.region));
      if (!rg.length) return "MBTI(또는 다른 MBTI OK)는 맞는데 지역이 안 맞음" + (e.near ? "" : " (근사 매칭 꺼 둠)");
      const ok = rg.filter((o) => canPair(e, o));
      if (!ok.length) return "MBTI·지역은 맞는데 나이가 안 맞음" + (e.near ? "" : " (근사 매칭 꺼 둠)");
      return `후보 ${ok.length}명이 모두 다른 사람과 짝이 됨`;
    };
      fitCache = { key: fitKey, at: now, fit: new Map(pool.map((e) => [e.id, { cand: (opp[e.gender] || []).filter((o) => canPair(e, o)).length, paired: pairOf.has(e.id), why: pairOf.has(e.id) ? "" : why(e, pool) }])) };
    }
    const fit = fitCache.fit;
    const today = new Date(now + 9 * 3600e3).toISOString().slice(0, 10);
    const vAll = await db.prepare("SELECT COUNT(DISTINCT ip) u, COALESCE(SUM(n),0) v FROM xl_visits").first();
    const vDays = (await db.prepare("SELECT day, COUNT(*) u, SUM(n) v FROM xl_visits GROUP BY day ORDER BY day DESC LIMIT 14").all()).results;
    const applied = (await db.prepare("SELECT COUNT(DISTINCT uid) n FROM xl_entries WHERE status IN ('waiting','paid','refund_due','refunded','unmatched','expired')").first()).n;
    const bank = (await db.prepare("SELECT * FROM xl_bank ORDER BY id DESC LIMIT 40").all()).results;
    return json({
      dropped, state: st, phase: ph, xm: XM, now, bank, bankHook: `${url.origin}/api/last/bank?k=${await bankHookKey(env)}`,
      visits: { today: vDays.find((d) => d.day === today) || { day: today, u: 0, v: 0 }, uniq: vAll.u, views: vAll.v, days: vDays, applied },
      stats: {
        waiting: c((r) => r.status === "waiting"), expired: c((r) => r.status === "expired"),
        men: c((r) => real(r) && r.gender === "남"), women: c((r) => real(r) && r.gender === "여"),
        waitMen: c((r) => r.status === "waiting" && r.gender === "남"), waitWomen: c((r) => r.status === "waiting" && r.gender === "여"),
        canMatch: [...fit.values()].filter((f) => f.paired).length, cannotMatch: [...fit.values()].filter((f) => !f.paired).length,
        paid: c((r) => r.status === "paid"), refundDue: c((r) => r.status === "refund_due"), refunded: c((r) => r.status === "refunded"), unmatched: c((r) => r.status === "unmatched"),
        noRefundMen: c((r) => r.no_refund && r.status !== "waiting" && r.status !== "expired"),
        priority: c((r) => r.plan === "priority" && real(r)), priorityLeftMen: await priorityLeft(db, "남"),
        revenue: rows.filter((r) => r.status === "paid").reduce((a, r) => a + (r.amount || 0), 0),
        matched: c((r) => r.status === "paid" && r.match_id) / 2,
        mutual: c((r) => r.gender === "남" && r.liked && byId.get(r.match_id)?.liked),
        emails: c((r) => real(r) && r.email), toNotify: c((r) => real(r) && r.email && !r.notified),
      },
      entries: rows.map((r) => ({ id: r.id, status: r.status, gender: r.gender, birth: r.birth, mbti: r.mbti, wants: r.wants, ageUp: r.age_up, ageDown: r.age_down,
        region: r.region, regions: r.regions, flex: !!r.flex, near: !!r.near, intro: r.intro, ideal: r.ideal || "", insta: r.insta, kakaoId: r.kakao_id || "", phone: r.phone || "", height: r.height || null, face: r.face || "", noSame: !!r.no_same, soldier: !!r.soldier, noSoldier: !!r.no_soldier, wantFaces: r.want_faces || [], email: !!r.email, match: r.match_id, liked: !!r.liked, likedAt: r.liked_at || null, rejected: !!r.rejected, seenAt: r.seen_at || null,
        fit: fit.get(r.id) || null,
        amount: r.amount || XM.price, at: r.created_at, paidAt: r.paid_at, expiresAt: r.expires_at, depositor: r.depositor, claimedAt: r.claimed_at || null, method: r.method || null, igOk: !!r.ig_ok, contact: !!r.contact, contactMemo: r.contact_memo || "", noRefund: !!r.no_refund, plan: r.plan || "basic",
        refund: r.refund_bank || r.refund_number ? { bank: r.refund_bank, number: r.refund_number, holder: r.refund_holder } : null, note: r.note })),
      reports,
    });
  }
  // 남성 '환불 없음' 시작/끄기 — 켠 시각 이후 신청한 남성만 적용 (2026-12-10)
  if (path === "admin/last/men-norefund" && method === "POST") {
    await setState(db, "menNoRefund", body.on ? String(now) : "");
    return json({ ok: true });
  }
  if (path === "admin/last/open" && method === "POST") {
    await setState(db, "open", body.open ? "1" : "0");
    return json({ ok: true });
  }
  // 입금 확인 / 입금 대기로 되돌리기 / 신청서 지우기
  if (path === "admin/last/deposit" && method === "POST") {
    if (st.matched) return err("매칭을 확정한 뒤라 바꿀 수 없어요");
    const e = await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(String(body.id || "")).first();
    if (!e) return err("신청서를 찾을 수 없어요", 404);
    const dup = await db.prepare("SELECT 1 x FROM xl_entries WHERE uid=? AND status='paid' AND id<>?").bind(e.uid, e.id).first();
    if (body.undo) await db.prepare("UPDATE xl_entries SET status='expired', paid_at=NULL WHERE id=? AND status='paid'").bind(e.id).run();
    else {
      if (dup) return err("같은 계정으로 이미 입금 확인된 신청이 있어요");
      if (!["waiting", "expired"].includes(e.status)) return err("입금 대기 중인 신청이 아니에요");
      await markPaid(e, "계좌이체");
    }
    return json({ ok: true });
  }
  // 폰에서 보내는 은행 입금 알림 → 자동 입금 확인 (주소: /api/xmas/bank?k=열쇠)
  if (path === "last/bank" && method === "POST") {
    if ((url.searchParams.get("k") || "") !== await bankHookKey(env)) return err("열쇠가 틀렸어요", 403);
    const text = String(body.text ?? body._raw ?? "").slice(0, 500).trim();
    if (!text) return err("알림 내용이 비었어요");
    // 같은 알림이 2분 안에 또 오면 무시 (MacroDroid가 두 번 보내는 경우)
    if (await db.prepare("SELECT 1 x FROM xl_bank WHERE text=? AND at>?").bind(text, now - 120e3).first()) return json({ ok: true, result: "dup" });
    const log = (result, entry, why) => db.prepare("INSERT INTO xl_bank (text, at, result, entry_id, why) VALUES (?,?,?,?,?)").bind(text, now, result, entry || null, why || null).run();
    if (!looksDeposit(text)) { await log("skip", null, "입금 알림이 아님"); return json({ ok: true, result: "skip" }); }
    if (st.matched) { await log("manual", null, "매칭 확정 뒤라 자동 확인 안 함"); return json({ ok: true, result: "manual" }); }
    const cand = (await db.prepare("SELECT * FROM xl_entries WHERE status='waiting' OR (status='expired' AND created_at>?)").bind(now - 3 * 86400e3).all()).results;
    const p = pickDeposit(text, cand);
    if (!p.entry) {
      // 이미 입금 확인된 사람 이름이면 두 번 입금일 수 있음 → 환불 챙기라고 표시
      if (p.why === "맞는 입금자명이 없음") {
        const paid = (await db.prepare("SELECT depositor FROM xl_entries WHERE status='paid' AND depositor IS NOT NULL").all()).results;
        const hit = paid.map((x) => x.depositor).filter((n) => squash(n).length >= 2 && squash(text).includes(squash(n))).sort((a, b) => b.length - a.length)[0];
        if (hit) p.why = `${hit}: 이미 입금 확인된 사람 — 두 번 입금했을 수 있어요 (환불 확인)`;
      }
      await log("manual", null, p.why); return json({ ok: true, result: "manual", why: p.why });
    }
    const e = p.entry;
    if (await db.prepare("SELECT 1 x FROM xl_entries WHERE uid=? AND status='paid' AND id<>?").bind(e.uid, e.id).first()) {
      await log("manual", e.id, `${e.depositor}: 같은 계정으로 이미 입금 확인된 신청이 있음 (두 번 입금?)`); return json({ ok: true, result: "manual" });
    }
    await markPaid(e, "계좌이체(자동)");
    await log("auto", e.id, `${e.depositor} ${e.amount.toLocaleString()}원`);
    return json({ ok: true, result: "auto", id: e.id });
  }
  // 입금한 사람 취소·환불 (본인 요청, 늦은 입금 등) → 환불 목록으로 보냄
  // 클로드가 입금 확인한 사람 → 지웅이 인스타(본계정) 확인 후 'OK' (2026-12-20)
  if (path === "admin/last/contact" && method === "POST") {   // 지웅이 나중에 연락할 사람 표시 (2026-12-21)
    await db.prepare("UPDATE xl_entries SET contact=?, contact_memo=? WHERE id=?").bind(body.undo ? 0 : 1, body.undo ? null : String(body.memo || "").slice(0, 200), String(body.id || "")).run();
    return json({ ok: true });
  }
  if (path === "admin/last/igok" && method === "POST") {
    await db.prepare("UPDATE xl_entries SET ig_ok=? WHERE id=?").bind(body.undo ? 0 : 1, String(body.id || "")).run();
    return json({ ok: true });
  }
  if (path === "admin/last/cancel" && method === "POST") {
    const e = await db.prepare("SELECT * FROM xl_entries WHERE id=?").bind(String(body.id || "")).first();
    if (!e) return err("신청서를 찾을 수 없어요", 404);
    if (e.match_id) return err("이미 매칭된 신청이라 취소할 수 없어요");
    if (!["paid", "waiting", "expired"].includes(e.status)) return err("취소할 수 있는 상태가 아니에요");
    await db.prepare("UPDATE xl_entries SET status='refund_due', amount=COALESCE(amount, ?), note=?, updated_at=? WHERE id=?").bind(XM.price, String(body.note || "취소 요청").slice(0, 40), now, e.id).run();
    return json({ ok: true });
  }
  // 지워진 신청 되살리기 = 입금 확인 처리 (본인 실수·관리자 실수로 지워졌는데 입금은 들어온 경우, 2026-12-08)
  if (path === "admin/last/restore" && method === "POST") {
    if (st.matched) return err("매칭을 확정한 뒤에는 되살릴 수 없어요");
    const e = await db.prepare("SELECT * FROM xl_entries WHERE id=? AND status='dropped'").bind(String(body.id || "")).first();
    if (!e) return err("지워진 신청을 찾을 수 없어요");
    const other = await db.prepare("SELECT id FROM xl_entries WHERE uid=? AND id<>? AND status IN ('waiting','paid')").bind(e.uid, e.id).first();
    if (other) return err(`이 사람은 다른 신청(${other.id})이 있어요. 그쪽에서 입금 확인해 주세요`);
    await db.prepare("UPDATE xl_entries SET status='paid', paid_at=?, note=TRIM(COALESCE(note,'') || ' / 지워진 신청 되살림(입금 확인)'), updated_at=? WHERE id=?").bind(now, now, e.id).run();
    return json({ ok: true });
  }
  if (path === "admin/last/remove" && method === "POST") {
    await db.prepare("UPDATE xl_entries SET status='dropped', note='관리자 삭제' WHERE id=? AND status IN ('waiting','expired')").bind(String(body.id || "")).run();
    return json({ ok: true });
  }
  if ((path === "admin/last/preview" && method === "GET") || (path === "admin/last/confirm" && method === "POST")) {
    const all = (await db.prepare("SELECT * FROM xl_entries WHERE status='paid' ORDER BY created_at, id").all()).results.map(parse);   // 순서 고정: 미리보기와 확정 결과가 똑같이 나오게
    const pairs = runMatch(all, await pastPairs(db));
    const used = new Set(pairs.flatMap((p) => [p.m.id, p.f.id]));
    const alone = all.filter((e) => !used.has(e.id));
    const row = (e) => ({ id: e.id, gender: e.gender, mbti: e.mbti, birth: e.birth, region: e.region, intro: e.intro, noRefund: !!e.no_refund, priority: e.plan === "priority" });
    if (method === "GET") return json({ pairs: pairs.map((p) => ({ m: row(p.m), f: row(p.f), score: p.score, loose: p.loose, level: p.level })), alone: alone.map(row), revenue: pairs.reduce((a, p) => a + (p.m.amount || XM.price) + (p.f.amount || XM.price), 0) });
    if (now < XM.deadline && !body.force) return err("12월 23일 낮 12시 마감 뒤에 확정할 수 있어요");
    if (st.matched) return err("이미 확정했어요");
    // 신청자가 몇 명이든 쿼리 4개로 끝냄 (무료 플랜은 요청당 쿼리 50개 제한) + 한 트랜잭션이라 중간에 실패하면 전부 취소됨 (2026-12-08)
    const links = JSON.stringify(pairs.flatMap((p) => [{ id: p.m.id, to: p.f.id }, { id: p.f.id, to: p.m.id }]));
    const aloneIds = JSON.stringify(alone.filter((e) => !e.no_refund).map((e) => e.id));
    const keepIds = JSON.stringify(alone.filter((e) => e.no_refund).map((e) => e.id));   // 환불 없음에 동의한 남성 (2026-12-10)
    await db.batch([
      // 짝이 된 사람은 환불할 일이 없으니 환불 계좌를 바로 지움
      db.prepare(`UPDATE xl_entries SET match_id=(SELECT json_extract(value,'$.to') FROM json_each(?) WHERE json_extract(value,'$.id')=xl_entries.id),
        refund_bank=NULL, refund_number=NULL WHERE status='paid' AND id IN (SELECT json_extract(value,'$.id') FROM json_each(?))`).bind(links, links),
      db.prepare("UPDATE xl_entries SET status='refund_due', note='미매칭' WHERE status='paid' AND id IN (SELECT value FROM json_each(?))").bind(aloneIds),
      db.prepare("UPDATE xl_entries SET status='unmatched', note='미매칭 (환불 없음 동의)', refund_bank=NULL, refund_number=NULL WHERE status='paid' AND id IN (SELECT value FROM json_each(?))").bind(keepIds),
      db.prepare("UPDATE xl_entries SET status='expired' WHERE status='waiting'"),   // 확정 때까지 입금 확인 안 된 신청은 정리
      db.prepare("INSERT INTO xl_state (k, v) VALUES ('matched','1') ON CONFLICT(k) DO UPDATE SET v=excluded.v"),
    ]);
    // 확정 뒤 검산: 짝 수·혼자 수가 미리보기와 같은지
    const chk = await db.prepare("SELECT SUM(match_id IS NOT NULL AND status='paid') m, SUM(status IN ('refund_due','unmatched')) a, SUM(status='refund_due') r FROM xl_entries").first();
    return json({ pairs: pairs.length, alone: alone.length, check: { linked: chk.m, refundDue: chk.r, alone: chk.a, ok: chk.m === pairs.length * 2 && chk.a === alone.length } });
  }
  // 환불 송금 끝냈다고 표시 (지웅이 직접 계좌이체한 뒤)
  // 폰에서 한 명씩 환불 보낼 때 쓰는 가벼운 목록 (refund.html, 2026-12-18)
  if (path === "admin/last/refunds" && method === "GET") {
    const due = (await db.prepare("SELECT id, refund_bank bank, refund_number number, refund_holder holder, amount FROM xl_entries WHERE status='refund_due' ORDER BY refund_bank, id").all()).results;
    const done = await db.prepare("SELECT COUNT(*) n, COALESCE(SUM(amount),0) won FROM xl_entries WHERE status='refunded' AND note LIKE '미매칭%'").first();
    return json({ due: due.map((r) => ({ ...r, amount: r.amount || XM.price })), done });
  }
  if (path === "admin/last/refunded" && method === "POST") {
    // 환불 완료하면 계좌번호는 지우고 '은행 ****1234'만 남김 (되돌리기 대비)
    const id = String(body.id || "");
    if (body.undo) await db.prepare("UPDATE xl_entries SET status='refund_due', refunded_at=NULL WHERE id=? AND status='refunded'").bind(id).run();
    else await db.prepare("UPDATE xl_entries SET status='refunded', refunded_at=?, refund_number='****'||substr(replace(refund_number,'-',''),-4) WHERE id=? AND status='refund_due'").bind(now, id).run();
    return json({ ok: true });
  }
  // 결과 알림 메일 (공개 뒤, 한 번에 XM.batch명씩)
  if (path === "admin/last/notify" && method === "POST") {
    if (ph !== "reveal") return err("공개 시간(12월 23일 저녁 6시) 뒤에 보낼 수 있어요");
    if (!env.RESEND_API_KEY) return err("RESEND_API_KEY가 없어서 메일을 못 보내요");
    // 매칭 전에 취소한 사람(note가 '미매칭'이 아님)에겐 결과 메일을 보내지 않음 (2026-12-13)
    const list = (await db.prepare("SELECT id, email, status, amount FROM xl_entries WHERE email IS NOT NULL AND notified=0 AND (status IN ('paid','unmatched') OR (status IN ('refund_due','refunded') AND note LIKE '미매칭%')) LIMIT ?").bind(XM.batch).all()).results;
    let sent = 0;
    for (const e of list) {
      const ok = await mail(env, e.email, "크리스마스 막차 소개팅 결과가 나왔어요", mailBox("크리스마스 막차 소개팅 결과가 나왔어요", e.status === "paid" ? "당신의 크리스마스 매칭 상대가 공개됐어요. 12월 24일까지 서로 좋아요를 누르면 인스타 아이디가 열려요." : e.status === "unmatched" ? "이번엔 조건 맞는 상대를 찾지 못했어요. 신청할 때 동의하신 대로 참가비는 환불되지 않아요. 대신 웅이프 궁합 카드를 준비했어요." : `이번엔 조건 맞는 상대가 없어서 참가비 ${(e.amount || XM.price).toLocaleString()}원은 신청할 때 적은 계좌로 12월 26일까지 전액 돌려드려요. 대신 웅이프 궁합 카드를 준비했어요.`, url.origin));
      if (ok) { await db.prepare("UPDATE xl_entries SET notified=1 WHERE id=?").bind(e.id).run(); sent++; }
    }
    const left = await db.prepare("SELECT COUNT(*) n FROM xl_entries WHERE email IS NOT NULL AND notified=0 AND (status IN ('paid','unmatched') OR (status IN ('refund_due','refunded') AND note LIKE '미매칭%'))").first();
    return json({ sent, left: left.n });
  }
  if (path === "admin/last/report" && method === "POST") {
    await db.prepare("UPDATE xl_reports SET done=1 WHERE id=?").bind(Number(body.id) || 0).run();
    return json({ ok: true });
  }
  return null;
}
