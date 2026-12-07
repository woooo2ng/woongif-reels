# 웅이프 만약에 신청소 (주민센터)

인스타 프로필 링크에 거는 페이지. 하단 탭 4개: **투표**(MBTI·궁합·상황) · **우리 유형**(주민 등록·하루 1번 응원·주민 현황) · **한마디**(유형별 한마디 게시판) · **내 정보**(내가 하트 누른 것·내가 쓴 한마디).
디자인: Claude Design '웅이프 팔로워 커뮤니티 앱' A안(웅이프 영상 룩).

- 하트(투표·응원·공감)는 로그인 없이 기기 기준
- 주민 등록·한마디 쓰기: `KAKAO_REST_KEY`가 없으면 기기 기준, 있으면 카카오 로그인 필요 (로그인 전 기기로 등록한 건 로그인할 때 계정으로 옮겨짐)
- 카카오 설정: Kakao Developers 앱 → REST API 키를 Pages Secret `KAKAO_REST_KEY`로, (선택) Client Secret은 `KAKAO_CLIENT_SECRET`. Redirect URI = `https://woongif.pages.dev/api/auth/kakao/callback`
- 바로가기: `/#pair` `/#sit` `/#town` `/#board` `/#me`
- `/sogaeting/` 만약에 소개팅(MBTI 궁합 게임, 32명). 원본은 `sogaeting` 브랜치 `mbti-sogaeting/`(표정 PNG 도구 포함), 대본은 `public/sogaeting/data/*.json`. 신청소 입구 띠는 `index.html`의 `SOGAETING_OPEN` (false일 땐 `/?sg=1`로 미리 보기)

---

인스타 프로필 링크에 거는 페이지.

- 다음 편 고르기 3종 — ❤️ 좋아요 방식 (여러 개 OK, 같은 글은 기기당 하루 1번, 다시 누르면 오늘 것 취소, 다음 날 또 누르면 누적): 🌍 온 세상 MBTI / 💞 궁합편("온 세상 ○○이 전부 A × B라면?" — 커플·친구·직장 동료 또는 직접 입력, 예: 엄마와 아들) / 🎬 상황편(온 세상이 ○○인데 ___? — 직접 입력)
- 🔔 내가 ❤️ 누른 게 제작 중·오늘 공개·나옴이 되면 들어왔을 때 맨 위에 알림 (닫으면 다음 상태 바뀔 때까지 안 뜸)
- 🤫 장면 제보: 온 세상 탭에서 MBTI + 보고 싶은 장면을 보내면 관리 페이지에서만 보임 (비공개)
- 💡 '만약에' 아이디어 받기 + 하트 (같은 규칙)
- 바로가기 링크: `/#pair` 궁합편, `/#sit` 상황편, `/#idea` 아이디어

- `/` 공개 페이지 (MBTI 신청: 기기당 하루 1표 / 아이디어: 승인 후 공개, 하트)
- 공유 이미지: `public/og.png` (카톡·DM 미리보기). `functions/index.js`가 주소를 자동으로 채움
- `/admin.html` 관리 (📊 통계: 오늘 방문자·열람·하트·새 글, 최근 14일, 오늘 많이 눌린 것 / 궁합·상황 직접 넣기, 아이디어 승인·거절, 진행 상태, 릴스 링크, MBTI 상태, 상황 후보 추가, 궁합·상황편 제작 중/나옴 표시)
- Cloudflare Pages + Pages Functions + D1. 테이블은 첫 요청 때 자동 생성.

## 배포 (Cloudflare 대시보드, 한 번만)

1. **D1 만들기**: Workers & Pages → D1 SQL Database → Create → 이름 `woongif-vote`
2. **Pages 연결**: Workers & Pages → Create → Pages → Connect to Git → `woongif-reels` 선택
   - Framework preset: None
   - Build command: 비움
   - Build output directory: `public`
   - Root directory: `vote-page`
   - 프로젝트 이름이 주소가 됨 (예: `woongif` → `woongif.pages.dev`)
3. **설정**: 만든 Pages 프로젝트 → Settings
   - Bindings → Add → D1 database → 변수 이름 `DB`, 데이터베이스 `woongif-vote`
   - Variables and Secrets → Add → `ADMIN_PASSWORD` (Secret) = 관리자 비밀번호
4. **다시 배포**: Deployments → 최신 배포 ⋯ → Retry deployment (바인딩은 재배포 후 적용)
5. `/admin.html` 들어가서 MBTI 탭에 나온 편(1 ISFP, 2 ISTJ, 3 ISTP, 4 ESTP = 나옴, INTP = 오늘 공개 → 올린 뒤 나옴(5편)) 저장

이후엔 `main`에 push 하면 자동 배포.

## 로컬 실행

```
npm i -D wrangler
# wrangler.toml (커밋 안 함)
#   pages_build_output_dir = "./public"
#   [[d1_databases]] binding="DB" database_name="woongif-vote" database_id="local"
echo ADMIN_PASSWORD=test > .dev.vars
npx wrangler pages dev
```

## 스팸 대비

- 좋아요: 같은 글은 기기 ID당 하루 1번 + 같은 글은 같은 IP에서 하루 3번까지(시크릿 창·기록 삭제 중복 방지) + 같은 IP는 종류별 하루 150개까지
- 아이디어: 같은 IP 하루 5개, 40자, 링크·욕설 차단, 중복 문장 차단, 관리자 승인 후 공개
- IP는 해시로만 저장


## 맞춤 궁합 영상 주문 (/order)
- 주문 페이지 `public/order.html`, 정책 페이지 `terms.html`·`refund.html`·`privacy.html`, 관리 페이지 '🎬 주문' 탭.
- 가격은 `functions/api/[[path]].js`의 `PRODUCTS`에서만 바꿔요. 오픈 할인은 `sale: 9900`처럼 넣으면 화면에 '오픈 기념' 뱃지와 할인가가 떠요.
- 결제: 토스페이먼츠 결제위젯. Cloudflare 환경 변수 `TOSS_CLIENT_KEY`(결제위젯 연동 키 test_gck…/live_gck…)와 `TOSS_SECRET_KEY`(시크릿 키, **Secret**으로) 둘 다 넣으면 그 키로, 없으면 토스 문서용 테스트 키로 돌아가요(돈 안 나감).
- 흐름: 주문서 → `order/create`(결제 전 pending) → 토스 결제창 → `/order?pay=success` → `order/confirm`(서버에서 금액 확인 후 승인) → 접수.
- 상태: 접수(paid) → 제작 중(making) → 완성(done, 다운로드 링크). 접수 상태에서만 구매자가 직접 취소(자동 환불).

## 영어판 `/en/` (What If? Club · @woong.if.en, 2026-12-03)

woong.if.en 프로필 링크용. 한국판과 데이터·API가 완전히 분리돼 있음(같은 D1, 테이블은 모두 `en_`로 시작, API는 `functions/api/en/[[path]].js` → `/api/en/*`). 로그인 없음, 기기 기준.

- 하단 탭 2개(순서대로): 🎬 **Next Episode** 첫 화면. 다음 편 주제 게시판 — "What if everyone was [유형] and …?"를 쓰면 바로 올라가고 좋아요(기기당 1번), 유형별 필터, Top/New, 신고 3번이면 자동 숨김 · 💬 **Boards** 16유형 게시판(Messages · Ask(답글) · #OnlyA)
- 바로가기: `/en/#board/INTJ` · `/en/#ideas` · 개인정보처리방침 `/en/privacy.html`
- **Google 로그인**(2026-12-04): Cloudflare Pages 환경 변수 `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`(Secret)를 넣으면 켜짐 → 글·답글·주제 쓰기에 로그인 필요(보기·❤️·신고는 로그인 없이). 없으면 예전처럼 기기 기준. Google Cloud OAuth 클라이언트(웹)의 승인된 리디렉션 URI = `https://woongif.pages.dev/api/en/auth/google/callback`. 로그인하면 그 기기로 쓴 글·유형이 계정으로 옮겨짐. 닉네임 직접 설정·로그아웃·계정 삭제는 오른쪽 위 계정 메뉴. 인스타 앱 안 브라우저에선 Google이 로그인을 막아서 "외부 브라우저로 열기" 안내가 뜸. 관리 페이지 '로그인·유형' 탭에 날짜별 로그인 시도/성공/실패
- 관리: `/en/admin.html` (비밀번호 = 한국판 ADMIN_PASSWORD). 주제 숨기기·다시 보이기·제작 중/나옴+릴스 주소(나옴이면 카드에 ▶ Watch), 게시판 글·답글 숨기기, 기기 차단(한국판 blocks 테이블에 추가 → 양쪽 다 막힘)
- (2026-12-04) 소개팅 게임 영어판(/en/date/)은 지웅 결정으로 뺌. 한국판 /sogaeting/은 그대로.

## 크리스마스 MBTI 소개팅 매칭 `/xmas/` (2026-12)

- 4,900원 **계좌이체**(토스뱅크 1002-8918-2631 현지웅, `lib/xmas.js`의 `XM.bank`), 정원 없음, 카카오 계정당 1번. 토스페이먼츠는 만남주선 업종이라 자동 심사에서 거절돼서(2026-12-07) 계좌이체로 바꿈. 신청 → 입금 안내(입금자명 = 환불 예금주 + 신청번호 끝 4자리) → 관리 페이지에서 입금 확인하면 신청 완료, 5분 안에 입금 없으면 기한 지남(관리 페이지에 3일 동안 남아서 늦은 입금도 확인 가능). 12/17 밤 12시 마감 → 12/18 저녁 6시 공개. 서로 원하는 MBTI·나이·지역이 모두 맞을 때만 1:1 매칭, 상대가 없으면 결제 전액 자동 취소. 12/23까지 서로 좋아요면 인스타 아이디 공개.
- 서버 로직은 `lib/xmas.js` (날짜·가격은 맨 위 `XM`), 화면 `public/xmas/index.html`, 관리 `public/xmas/admin.html` (비밀번호 = ADMIN_PASSWORD).
- 신청 받기는 관리 페이지 '신청 열기'로 켬 (기본 꺼짐). 신청소 투표 탭 배너는 `public/index.html`의 `XMAS_OPEN`.
- 12/18 순서: 관리 페이지 → 매칭 미리보기 → 확정(입금 대기 남은 건 자동 취소) → 환불 목록 보고 직접 송금 후 '환불 완료'(계좌번호 지워짐) → 저녁 6시 뒤 결과 메일 보내기.
- 결과·좋아요 알림 메일은 `RESEND_API_KEY`가 있을 때만 가요. 로컬 테스트에서 시간을 바꾸려면 `.dev.vars`에 `XMAS_NOW=밀리초`.
- 디자인 원본: Claude Design '웅이프 크리스마스 MBTI 소개팅 화면'.
