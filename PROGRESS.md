# ktoolu.com 진행 현황

> 2026-09-12부로 이 저장소가 **ktoolu.com 본체**가 되었다. 구 ktoolu.com 코드베이스
> (`클로드cowork/ktoolu.com`, Vercel)는 더 이상 도메인을 서빙하지 않는다.

## 2027-01-02 — 다른 사이트 작업

- year.ktoolu: 원본 시트에서 1909년 인물 항목 1건 삭제, 2025·2026 화제 3칸 수정 후 배포, 라이브 확인.
- 새 블로그 1곳 서치콘솔 소유권 확인·sitemap 제출·1호 글 색인 요청.
- 그 밖의 사이트 작업은 해당 저장소의 PROGRESS.md에 기록.

## 2027-01-01 — llms.txt 6개 사이트 배포

### llms.txt (12/22 #사이트관리 지시, 12/25에 열린 PR 6건)
- lalalakorea #32 · trip-blog #7 · infoepic #2 · gift-infoepic #2 · ai-tools-hub #37 · year-ktoolu #3 모두 머지·배포.
- 머지 전 수정: lalalakorea 거주지 표기("한국 10년" → "일본 이주 10년")와 제목 일본어화, gift 가이드 개수 표기 제거,
  ktoolu에 `/made/walkworld` 추가(대표 페이지 11개).
- 라이브 확인(6곳): `/llms.txt` 200 text/plain, 없는 주소 404, robots.txt·sitemap·홈 canonical 정상.
- 결과는 지시 스레드에 답글로 보고.
- ktoolu 주요 페이지가 바뀌면 `public/llms.txt`도 함께 고칠 것(빌드가 자동으로 갱신하지 않음).

### lalalakorea 작업 (이 세션에서 진행, 상세는 lalalakorea 저장소의 PROGRESS.md)
- PR #33(카드 결제·키오스크 글 + 단어팩) 1차 검수·수정 후 주논 승인으로 머지·배포, 라이브 200 확인.
- 카타카나 표기 규칙 예외를 그 저장소의 REVIEW-PROCESS.md에 추가하고, 슬랙 #lalalakorea 스레드에 결과 보고.

### 쇼핑컵(상품 이상형 월드컵) 접기
- 주논 확정 후 목록·용량 확인을 받고 정리: 로컬 폴더 2개(휴지통, 소스 zip은 PC에 백업), Cloudflare Pages·D1 삭제, GitHub `shoppingcup` 저장소 아카이브.
- 확인: 사이트 접속 안 됨, D1 목록에서 사라짐. R2 버킷은 원래 없었음.
- 남은 일(주논): 쇼핑컵 전용으로 만든 외부 API 키가 있으면 발급처에서 폐기.

### 그 밖
- PR #50(12/30 작업 기록) 머지.
- 도감 Vol.07 카드 2장 추가(#51·#52, 이 세션 작업 아님).

### 확인 필요
- [ ] AI 학습 봇 차단 규칙이 lalalakorea.com·trip에만 있고 infoepic·gift·ktoolu·year의 robots.txt에는 없음.
  차단할 의도였다면 Cloudflare 설정 확인.

## 2026-12-30 — 제품 페이지 1단계 배포, 카드 버튼 구분

### 제품 페이지 (PR #48, 배포·라이브 확인)
- `/made/walkworld`: 소개·특징·화면·업데이트 소식 15건(1.0.103~1.1.169)·만든 이야기·의견 보내기.
- 내용 파일 `content/works/<id>.json` → `scripts/build-works.mjs`가 검증. 파일이 있는 제품만 페이지가 생긴다.
- 새 버전이 스토어에 나가면 `content/works/walkworld.json`의 `updates` 맨 위에 추가해 PR.
- 라이브 확인: 페이지 200·canonical, 페이지 없는 제품 404, sitemap 반영. 배포 직후 1분쯤은 404였음.

### 카드 버튼 (PR #49, 배포·라이브 확인)
- "Google Play" 링크와 "업데이트 소식"이 한눈에 구분되지 않는다는 주논 의견 → 버튼 두 개(채움/테두리)로 분리.
- 비교한 안 중 B(버튼 두 개) 선택. C(최신 소식 띠)는 채택하지 않음.

### 번역 연재 보류
- 「게임 밸런스 강의 번역 연재」(#사이트관리 요청)는 애드센스 때문에 ktoolu.com에 올리지 않음. 별도 블로그·사이트에서 할 예정.

### 다음에 할 일
- [ ] 제품 페이지 2단계: 루티모, SNS 극락/나락 (`docs/plan-product-pages.md`)
- [ ] 1·2단계가 끝난 뒤 2~4주 대기 후 애드센스 재신청

## 2026-12-30 — 제품 페이지·업데이트 소식 기획 (구현 전)

- 기획서: `docs/plan-product-pages.md` (목표·원칙·구조·단계·검증). **다음 작업은 이 문서의 1단계.**
- 결정: 패치노트는 ktoolu.com 안 제품 페이지(`/made/<id>`)에 "업데이트 소식"으로 쌓는다. 카드 동작은 기존 유지.
- 1단계 세계일주 → 2단계 루티모·SNS 극락/나락 → 3단계 나머지(기록이 모인 제품부터).
- 주논 확인: 1.1.169 출시됨 / 오래된 2개 버전 날짜는 모름(월까지만 표시) / 저장소는 공개 유지.
- 애드센스 재신청 전 2~4주 대기는 1·2단계가 끝난 뒤 시작.

## 2026-12-30 — 세계일주 제작기 정리(구현 비공개·수정 3가지), 슬랙 공유

### 글 (PR #44·#45, 배포·라이브 확인) — `walkworld-making-story`
- **#44 비공개 정리:** 지도·길찾기 구현 방식 섹션 전체 삭제, 소개 문구의 "길찾기 비용 계산"도 삭제.
  주논 판단: 따라 하기 쉬운 정보라 영업비밀로 보고 공개하지 않기로 함. Kenney 소재 설명은 유지(주논 결정).
- **#45 게임 저장소 쪽 요청 반영** (주논이 #ktoolu에 "[전달]"로 올린 3가지):
  1. 여권 그림 도장 "명소 12곳" → 56가지(적도 통과·1만 km·우루과이 국기 등 명소 아닌 것 포함). 1.1.169 Play 배포는 주논이 확인.
  2. "359편 → 500편, 1.1.127" 나열 삭제 → 일기 톤, 개수는 "500가지가 넘는 이야기 중에서" 한 번만.
  3. 글 하단에 Play 리뷰 링크 + `/contact` 안내(보상 표현 없음).
- 라이브 확인: 56가지·독일/폴란드 한 줄·리뷰 안내 있음, 12곳·359편·1.1.127·OpenStreetMap 없음, 글·/contact 200.

### 슬랙 (#ktoolu, 주논 혼자 쓰는 채널)
- 글 수정 공유(12-30 12:22), 12-16~17 작업 전체 공유(12:24), 남은 수정 3가지 완료 보고(배포 후).
- 12-16~17 공유에 AFTERLIST GitHub 저장소 삭제는 "이미 하셨으면 무시"로 적음 — 실제 삭제 여부는 확인 안 됨.

### 규칙·메모리
- 신규 피드백 메모리 `ktoolu-posts-no-trade-secrets`: 작품 글에 핵심 구현·서비스 선택 쓰지 않기, 애매하면 먼저 질문.
- 소감 보충 목록 `ktoolu-post-followups`: Vercel 글 항목 완료 처리. 나머지 항목 유지.

### 다음에 할 일
- [ ] 글 보충 질문(메모리 목록): 작품 제작기 6편, 세계일주 실제 사용자 반응·첫 여행 등
- [ ] Claude Code 글 4편 → 1편 합치기, 얇은 페이지(`/made`, `/about`, 도감 카테고리) 보강
- [ ] 애드센스 재신청 전 2~4주 큰 변경 없이 대기 (ktoolu.com 행 "검토 요청", 사이트 삭제 후 재추가 금지)
- [ ] AFTERLIST GitHub 저장소 삭제 확인 (주논 직접)

## 2026-12-16 — 작품 순서·X 링크, AFTERLIST 폐기, www 정리, 글 5편

> 새 세션은 "다음에 할 일"부터. 글에 넣을 주논 소감 목록은 메모리 `project_ktoolu_post_followups`.

### 사이트 (PR #22, 배포·라이브 확인)
- 작품 순서(주논 지정): 나 대신 세계일주 → SNS 극락/나락 → 루티모 → snsno → 찍고보카 → crop → 축티어. 순서는 `lib/works.ts`.
- 나 대신 세계일주 카드 이미지를 비공개 저장소 `travel-idle`의 최신 스토어 그래픽으로 교체, 문구 "여행 일기를 보내와요".
- 푸터에 X 링크(https://x.com/ktoolu_dev, `rel="me"`).
- 같은 날 PR #23(세션 밖): "내 인생 연표"(year.ktoolu.com) 작품 카드 추가.

### AFTERLIST 폐기 (중단 결정)
- 삭제: Cloudflare Pages `afterlist`, D1 `afterlist-db`(등록 0건), DNS `afterlist.ktoolu.com`, 로컬 폴더(휴지통).
- **남음(주논 직접):** GitHub 저장소 `hanamanajun-sudo/afterlist` 삭제(터미널에 삭제 권한 없음).

### www.ktoolu.com 404 수정 (Cloudflare 대시보드, 저장소 밖 설정)
- 원인: `www` CNAME이 배포가 없어진 Vercel을 계속 가리킴.
- `www` CNAME → `ktoolu.com`(프록시 켬) + 리디렉션 규칙 `www → apex`(301, 경로·쿼리 유지). 라이브 확인.
- 규칙을 먼저 배포하려 하면 "프록시 안 된 DNS" 경고가 뜬다. `_vercel` TXT 2개는 남겨 둠.

### 글 (PR #24·#25, 배포·라이브 확인) — 애드센스 재신청 준비
- 새 글 5편: `walkworld-making-story`(제작기), `soft-404-catch-all-search-drop`, `nextjs-adsense-hydration-half-ads`,
  `cloudflare-workers-error-1102-opennext`, `vercel-to-cloudflare-migration-notes`. 글 13 → 18편, sitemap 33개.
- 카테고리 "사이트 운영 기록" 추가(`lib/post-categories.ts`).
- Vercel 이전 글에 주논 소감 추가(Vercel이 좋았던 점, 결국 돈, 어디서 시작할까).
- **글 규칙:** 본인만 아는 감정·반응·경험은 지어 쓰지 말고 주논에게 받는다.

### 다음에 할 일
- [ ] 글 보충(메모리 목록) — 세션마다 1~2개씩 질문. 작품 제작기 6편(SNS 극락/나락, 루티모, snsno, 찍고보카, crop, 축티어)
- [ ] Claude Code 글 4편 → 1편 합치기(10월 계획, 아직 안 함)
- [ ] 얇은 페이지 보강: `/made`, `/about`, 도감 카테고리(`/atlas/c/*`)
- [ ] 위 작업 뒤 2~4주 큰 변경 없이 대기 → 애드센스 "검토 요청"(사이트 삭제 후 재추가 금지)

## 2026-12-10 — 작품 카드에 대표 이미지 추가 (PR #11, 배포·라이브 확인)

- 홈과 `/made`의 운영 중 작품 카드(8개) 위쪽에 가로 이미지를 넣음. 주논 확인: "지금도 괜찮아. 이대로".
- 이미지: `public/work-images/<id>.webp`(768x375). SNS 시뮬레이터·찍고보카·루티모는 각 프로젝트의 스토어 대표 그래픽,
  나 대신 세계일주는 자기 Play 스토어 페이지의 대표 그래픽, crop·축티어·snsno·AFTERLIST는 라이브 화면 캡처(headless Edge).
- `lib/works.ts`의 `Work.image`는 필수 — **새 작품을 추가할 땐 이미지도 함께 넣을 것.**
- `/_next/image`가 이 배포에서 404라 카드도 `<img>`를 직접 씀.
- 검증: Docker `npm run build` 통과 → 머지 → 라이브에서 이미지 8장 200·화면 캡처 확인. 모바일 실기 확인은 안 함.
  배포 직후 첫 캡처는 이전 화면이 찍혔으니 잠시 뒤 다시 확인할 것.
- 참고: 축티어(maker.ktoolu.com)는 PR #10에서 "만드는 중" → "운영 중"으로 이동(이 세션 밖 작업).

## 2026-12-06 — 메인 작품 카드 개편(스토어 직행·신작), 홈 도감 섹션, 안 쓰는 프로젝트 정리

### 사이트 변경 (PR #4, 배포 성공·라이브 확인)
- **SNS 극락/나락 시뮬레이터**: 카드 링크를 Play 스토어(`com.ktoolu.simsns`)로 직행, 종류 "게임"(배지 "Android 게임").
  웹판(simsns.ktoolu.com)은 살아 있지만 메인에서는 링크하지 않기로 함(주논 결정 — 웹 보조 링크 안도 만들었다 뺐다).
- **루티모**(구 스터디 루틴 메이트): Play 스토어 출시(`com.hanamanajun.studyroutinemate`) → "만드는 중"에서 "운영 중"으로 이동.
- **나 대신 세계일주** 신규: 힐링 방치형 게임(`com.hanamanajun.walkworld`), 종류 "게임". 이름·설명은 스토어 페이지에서 확인해 작성.
- `lib/works.ts`의 `Work`에 `kind?: "game"` 추가, `components/work-card.tsx`가 종류 배지 표시.
- **홈에 "프롬프트 도감" 섹션** 추가(볼륨 카드 최대 3개 + "도감 전체 보기"). 볼륨 0개면 숨김.
  상단 메뉴의 도감 항목은 원래 있었다(모바일은 아이콘만 보임 — 글자 넣을지는 미정).
- 검증: Docker(node:22) `npm ci` + `npm run build` 통과(타입체크 포함) → PR 머지 → 배포 후 라이브 홈 HTML에서 확인.
  이 PC엔 `node_modules`가 없으므로 로컬 타입체크는 Docker로.

### 안 쓰는 프로젝트 정리 (사이트 밖, 2026-12-05~06)
- 방식: 주논이 하나씩 지목 → 확인·경고 → 로컬은 휴지통, Cloudflare는 wrangler 삭제, GitHub는 아카이브(삭제 권한 없음).
- 끝낸 것: ai·life·money·japan·korea·world.infoepic, ai.ktoolu, art.ktoolu, aidate, 여운, eBay 쇼핑 에이전트, 네이버 블로그 공장류, 논리공방,
  paperclip, promft, crop.ktoolu 옛 백업, dev/lalalakorea 외. Search Console의 infoepic 하위 속성 4개 제거.
- **남김**: dev/bigiobigio·bigiobigio-astro(쇼핑컵) — 미커밋 변경과 git 없는 유일한 사본, shoppingcup.pages.dev 라이브라 지우지 않음.
- 상세 목록·"절대 지우지 말 것"(서명 키, DB 백업, audio-studio-mcp 등)은 Claude 메모리 `project-local-cleanup-2026-12`.

### 다음에 할 일
- [ ] 쇼핑컵(bigiobigio) 접을지 결정 → 접으면 소스 zip 보관 → 폴더 삭제 → shoppingcup.pages.dev·D1 폐기(그때 따로 확인).
- [ ] 모바일에서 상단 메뉴 "도감"에 글자를 넣을지 결정.
- [ ] 주논 직접: 안 쓰는 API 키 폐기, 네이버·promft 계정 비밀번호 변경, Clerk 여운 앱·aidate OAuth 클라이언트 정리.
- 도감·애드센스 관련 할 일은 아래 12-03 섹션 목록 그대로.

## 2026-12-03 — 프롬프트 도감(/atlas) 구축·첫 공개, 그리드 개편

> **새 세션은 여기부터 읽을 것.** 도감 규격 정본은 `content/atlas/README.md`, 코드 구조는 `.claude/CLAUDE.md`.
> 리뉴얼 논의·결정은 슬랙 #ktoolu 스레드(https://junonworld.slack.com/archives/C0CNGJD38C9/p1796138547455089).

### 현재 상태
- **라이브**: `/atlas`(카드 그리드 + 테마별 가이드), `/atlas/camera-angles`(Vol.01 구도·앵글, 카드 8장), `/atlas/c/angle`.
  상단 메뉴 "도감", 사이트맵 24개(정적 8 + 도감 3 + 글 13). 기존 페이지 변화 없음.
- **역할 분담**: 대박(다른 AI)이 볼륨 JSON·이미지를 `content/atlas/**`, `public/images/atlas/**`에만 PR로 올림.
  PC 쪽(Claude Code)은 코드·설정·검증. **머지는 주논 확인 후**(첫 3~5볼륨은 눈으로 확인). master 머지 = 자동 배포.
- **PR #2(Vol.01)** 대박이 주논 승인으로 머지(`fbdc4d1`).

### 한 일 (커밋)
1. `310e832` 도감 기반 — 라우트 3개(`/atlas`, `/atlas/[volume]`, `/atlas/c/[category]`), `scripts/validate-atlas.mjs`
   (스키마·카드 6~30장·볼륨 4,000자·카드 300자·이미지 존재/350KB/실제 크기 일치·alt·프롬프트 한 줄·볼륨 간 3문장 연속 중복·금지 상투구),
   `build-atlas.mjs`(검증 실패 시 빌드 중단), deploy.yml에 validate 잡 + `concurrency`, 도감 PR 전용 검증 워크플로.
   볼륨 0개면 경로 404·메뉴/사이트맵 미노출.
2. `e02accb` `lastVerified` 선택 필드화 — "마지막 검증일"은 **실제 모델에 다시 돌려 확인한 날만** 표시(없으면 숨김).
   검증기의 "오늘"을 한국 시간(KST) 기준으로.
3. PR #2에 직접 수정 `5712eeb` — 삭제된 영어판 `enUrl` 제거, 독자용 본문에서 art.ktoolu 내부 이력 삭제.
4. `cef34d9` 주논 라이브 피드백 반영 — 볼륨 페이지 카드를 독립 박스로(사진은 박스 위쪽 끝까지),
   `/atlas`를 전체 카드 그리드로(카테고리 탭·총 장수·최신순/볼륨순·랜덤 하나·♡즐겨찾기(localStorage)·바로 복사).
   `build-atlas`가 카드 인덱스(`lib/generated/atlas-cards.ts`) 생성. 카드 선택 필드 `thumb`(그리드용 640px WebP, 100KB 이하) 추가.

### 주논 확정 사항
- 경로 `/atlas`, 메뉴명 "도감". 카드 단독 URL 없음(앵커 `#c-01`).
- **도감 톤 = 사진·촬영 프롬프트 대백과.** 주논이 모든 모델을 직접 써볼 필요 없음. 이미지는 AI 생성이라고 밝히고,
  모델별 팁은 "알려진 경향·작성 주의점"으로. 실제로 돌려본 것만 경험으로 쓴다(Vol.01 팁 24개는 실사용 확인 0건 → 표현 수정함).
- 모델 비교 이미지는 넣지 않음. 이미지 생성은 대박 담당.
- 영어판 aishotatlas(Blogspot)는 삭제. hreflang 없음. 영어가 필요해지면 ktoolu 안(`/en/atlas` 등)에서.
- 매일 = 기존 볼륨에 카드 추가, 새 볼륨(새 URL)은 주 2개 이하. 제휴는 볼륨 하단 "관련 도구"만,
  제휴 URL은 조건 확정 전까지 `lib/affiliate.ts`에서 비워 둠(지금은 블록이 화면에 안 나옴).

### 다음에 할 일
- [ ] 대박의 **Vol.02 「의상·스타일 — 고스트 룩북」 PR** 확인(검증 결과 + 내용 품질 + `thumb` 포함 여부) → 주논 머지.
- [ ] Vol.01에 `thumb` 추가(대박, 여유 될 때).
- [ ] "포즈" 카테고리가 필요하면 `lib/atlas.ts`의 `ATLAS_CATEGORIES`와 `scripts/lib/atlas-core.mjs`의 `CATEGORIES`, 타입에 추가.
- [ ] 화면 확인: 브라우저 확장이 연결되지 않아 그리드·카드 박스·♡·랜덤은 HTML로만 검증했다. 모바일 실기 확인 필요.
- [x] art.ktoolu.com 정리(2026-12-06): 트래픽이 없어 301 없이 Pages 프로젝트 삭제. 남은 일은 주논이 직접 — Cloudflare DNS `art` 레코드 삭제, GitHub `art-ktoolu` 저장소 삭제.
- [x] 여운 접음(2026-12-06): 홈·/made "만드는 중"에서 제거, Worker·D1 삭제, 저장소 아카이브.
- [ ] 애드센스 재심사: 도감 3볼륨 공개 + 2~4주 안정화 뒤 1회 요청.
- [ ] 미사용 GitHub 시크릿 삭제(주논 직접): `NOTION_API_KEY`, `NOTION_BLOG_DATABASE_ID`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### 작업 요령(이번에 확인된 것)
- Windows에선 OpenNext 미리보기가 안 됨 → Docker `node:22-bookworm`에서 `git archive` → `npm ci` → `npm run build:worker`
  → `wrangler dev`로 시험. 실데이터 없이 빌드하면 안 보이는 오류가 있었음(생성 모듈 타입) — 가짜/실제 볼륨을 넣고 시험할 것.
- 같은 셸에서 `wrangler dev &`를 띄운 뒤 `wait`를 쓰면 영원히 대기 — 동시요청 시험은 `wait $pids`로.
- 라이브 확인은 주소마다 한 번씩만(부하 시험은 로컬에서만).

## 2026-12-02 — Next.js 보안 업그레이드, Supabase 폐기, 글 저장소를 Notion에서 파일로

- **art 19+ 페이지 삭제**(art-ktoolu 저장소 `90ba6d2`): `/p/selfie-beauty-filter`와 이미지·영상은 Pages 미들웨어에서 410.

- **업그레이드(`144aad9`)**: next 16.2.6→16.4.6, @opennextjs/cloudflare 1.19.11→1.20.19, wrangler 4.94→4.170. 운영 의존성 취약점 7→2건.
- **Supabase 제거(`c8eb8b9`)**: 프로젝트가 사라져(DNS 조회 불가) `/prompts`가 비어 있었음. 코드·패키지·환경변수·방침 문구 제거, `/prompts/*`는 410.
- **글 저장소 전환(`c8d8d11`)**: Notion API를 요청마다 호출하던 구조라 요청이 몰리면 글이 404가 됐고(검색 로봇 위험),
  Notion 호스팅 이미지는 URL이 1시간 만료됐다. 라이브 13편을 `content/posts/*.html` + `public/post-images/`로 이전. 글 주소 불변.
  라이브 확인: 글 13편 200·바이트 수 동일, 이미지 8장 200, 사이트맵 21개.
- **Notion은 대기명단 쓰기에만 남김.** 미사용 GitHub 시크릿(`NOTION_API_KEY`, `NOTION_BLOG_DATABASE_ID`, `NEXT_PUBLIC_SUPABASE_*`)은 삭제 가능.
- 교훈: 로컬 부하 시험이 라이브와 같은 Notion 키를 써서 라이브 글이 한 번 404가 됐다(추정). 외부 API를 부르는 시험은 키를 분리할 것.
- 이 문서의 이전 섹션(Supabase·Notion·ai.ktoolu 언급)은 당시 기록이며 현재와 다를 수 있음. 현재 구조는 `.claude/CLAUDE.md`.

## 2026-10-17~18 — 애드센스 반려 대응: 콘셉트 재정의, 글 정리, 메인 리뉴얼

> 새 세션은 이 섹션의 "현재 상태"와 "다음에 할 일"부터 읽을 것.
> 관련 메모리: `project_ktoolu_content_direction`(콘셉트), `project_ktoolu_works`(작품 목록).

### 한 일

**1. 반려 원인 진단 (10/17)**
- 애드센스: ktoolu.com **"주의 필요 — 가치가 별로 없는 콘텐츠"**(10/11 갱신, ads.txt는 "승인됨").
  lalalakorea.com·infoepic.com은 "준비됨"
- 원인: 9월에 noindex로 검색 색인만 뺀 페이지(핵심 아닌 도구 36개 설명 1~2문장, 프롬프트 30개
  전부 800자 미만)가 **noindex를 무시하는 애드센스 크롤러엔 그대로 보였다.** 홈도 링크 85개 중 외부
  도구 사이트 링크가 58개, 내부 도구·글 링크는 거의 없는 "도구 목록" 모양이었음
- Search Console: 색인 11 / 미색인 64(발견됨-색인 안 됨 54). 9/26 색인 요청 9개는 대부분 안 먹힘.
  기술 원인은 배제(9개 URL 모두 Googlebot 200, canonical 정상, noindex 없음, 내부 깨진 링크 0)
- 도메인 유지 결정: 직접 조치 없음(사용자 확인). 애드센스는 서브도메인을 따로 승인하지 않고 도메인
  단위로 다룸(AdSense 도움말 answer/12170421, site-kit-wp #8935) → ktoolu.com 하나가 서브도메인 앱
  전부의 광고 조건. lalalakorea.com이 같은 반려 후 승인된 선례

**2. 콘셉트 재정의 (사용자 동의)**: "직접 만든 것과, 그걸 만들며 써본 것의 기록". 작품이 주인공,
AI 툴은 써본 것만, 디렉터리는 접음. "포트폴리오+작업일지만"은 텍스트가 얇아져 피함

**3. robots.txt 차단**: `/prompts`(`6511b55`), 이어서 `/tools` 전체(핵심 18개 포함, `f8243b9`).
sitemap에서 도구 18개 제거(21개: 글 13 + 정적 8). URL은 안 바꿨고 noindex도 유지

**4. 글 34편 분류 → 21편 비공개**(Notion Published 해제, 되돌릴 수 있음): 유튜브 & 숏폼 6, AI 트렌드
뉴스 4, 써보지 않은 도구 비교·정리 8, 애매 중 3(코딩 도구 TOP5·Claude Cowork 정리·ChatGPT 이미지 활용법).
**남은 13편**: 체험형 9(Ollama vs LM Studio, 헤르메스 2, GitHub 한국어 검색, 블로그 자동화 2, Claude
노코드 웹앱, 바이브 코더 프레임워크, AI 구독료 비교) + Claude Code 설명서 4

**5. 메인 리뉴얼 (`7b282ad`)**
- 홈 = 작품 5개 → 만드는 중 → 글 13편 전부. AI 도구 디렉터리·AI 모델 랭킹 표 제거
- 측정(전→후): 홈 링크 85→30, 외부 도구 사이트 링크 58→1(Play 스토어), 글 내부 링크 3→13, 본문 828→2,775자
- `lib/works.ts`(작품 `LIVE_WORKS`·만드는 중 `MAKING_WORKS`, 소개 문구는 각 작품 사이트의 meta description·
  Play 스토어 설명) + `components/work-card.tsx`. 도구 데이터와 분리해 `/tools` 얇은 페이지가 안 늘게 함
- 헤더 작품/글/소개, 푸터·사이트 제목·설명·OG 이미지 문구 교체, `/posts`는 "글"+글 있는 카테고리만 탭,
  `/about`은 사실과 안 맞게 된 디렉터리·모델 랭킹 원칙 제거 후 글 세 종류(작품 이야기·만들면서 알게 된
  것·써본 AI 도구)로 교체. 라이브 확인 완료

**6. 모델 랭킹 크론의 정체**: 사용자 PC의 Hermes 크론 `b3403380eba4`(매일 09:05, `aa_rank.py` →
Supabase `ai_model_rank`). **9/26부터 매일 "Artificial Analysis 데이터 수집 실패"**, 최신 데이터 9/25였음
(홈 표가 3주 넘게 낡은 데이터를 보여줌). 이제 홈에서 안 쓰므로 중지 대상

**7. 만드는 중에 "스터디 루틴 메이트" 추가**(링크 없음). 지금 vercel.app 주소라 ktoolu 서브도메인이
아님 — 나중에 옮길 수 있음(`de095c0` 기록)

**8. 애드센스 재신청 계획 수립**: ①작품 소개 글 + Claude Code 합치기 ②대기 2~4주(큰 변경 금지, 색인 수
관찰) ③점검표 통과 후 애드센스 사이트 목록의 ktoolu.com 행에서 "검토 요청"(**사이트 삭제 후 재추가 금지**).
점검표: 홈→작품 글 연결 / 유지 글 전부 1,500자 이상 체험형 / 내부 깨진 링크 0 / Search Console 색인 수
눈에 띄게 증가(지금 11) / 방침의 광고 고지 유지. 리스크: 사이트 나이(현 구조 6주)로 "신뢰 부족" 계열
반려 가능 → 사유가 바뀌는지 보며 대응. 승인이 늦으면 서브도메인 앱은 AdMob 등 병행(찍고보카는 이미 사용)

### 완료된 항목
- [x] 반려 원인 진단, 도메인 유지·콘셉트 재정의 합의
- [x] robots.txt로 `/prompts`·`/tools` 차단, sitemap에서 도구 제거(배포·라이브 확인)
- [x] 글 21편 비공개(13편 유지)
- [x] 메인 리뉴얼(홈·/made·헤더·푸터·/posts·/about·메타·OG), 배포·라이브 확인
- [x] 작품 목록 확정(운영 중 5·만드는 중 4) 및 메모리 저장
- [x] 재신청 계획 수립

### 현재 상태 (세션 종료 시점)
- master·작업 트리 clean, 전부 push·배포됨. 마지막 코드 커밋 `f8243b9`
- 애드센스: 반려 상태. 재검토 요청은 아직 안 함
- 운영 중 작품 5: crop·simsns·snsno·afterlist(서브도메인 4) + 찍고보카(Play 스토어).
  만드는 중 4(링크 없음): 축티어·여운·소설 도우미·스터디 루틴 메이트

### 다음에 할 일
**우선 (재신청의 핵심)**
- [ ] **작품 소개 글 5편**(crop·simsns·snsno·afterlist·찍고보카) — 사용자가 "다음에"라고 함. 홈 작품 카드에
      글 링크가 생겨야 리뉴얼이 완성됨. 첫 글 후보는 crop(`/guides/line-sticker-size`와 연결).
      작품마다 **만든 이유·써본 반응 같은 본인만 아는 이야기 한두 줄**이 필요(초안은 Claude가 작성)
- [ ] **Claude Code 4편 → 1편 합치기**("내가 실제로 쓰는 Claude Code 설정") 후 4편 비공개
- [ ] 재검토 요청 전 점검표 확인 → 마지막 변경 후 2~4주 대기 → 요청

**사용자 직접**
- [ ] **Hermes 크론 중지**: `hermes cron pause b3403380eba4` (데이터는 안 지워짐)
- [ ] Search Console에서 robots 차단 반영 확인(URL 검사에 `/prompts`·`/tools/chatgpt` → "robots.txt에 의해 차단됨")
      및 색인 수 추이 관찰(10/17 기준 11)

**결정 대기**
- [ ] `/category/*` 처리(차단 or 유지): 홈·메뉴에서 안 걸리지만 크롤 가능하고 "← 전체 AI 도구" 링크가 어색함
- [ ] 쓰지 않게 된 코드 정리 여부: `components/tools-section.tsx`·`model-rank-table.tsx`·`sticky-bottom-panel.tsx`,
      `ai-tools-data.ts`의 `DIRECTORY_TOOLS`, `/tools/*`·`/prompts` 라우트 자체
- [ ] 스터디 루틴 메이트를 ktoolu 서브도메인으로 옮길지(옮기면 `works.ts`에서 주소 교체 후 `LIVE_WORKS`로)

**관찰·이월**
- [ ] simsns.ktoolu.com 홈 `<title>`이 비어 있음(meta description·og:title은 있음) — 서브도메인 저장소
      (`C:\dev\pingping`) 쪽 문제
- [ ] simsns 도구 데이터(`ai-tools-data.ts`)의 기능·장단점 비어 있음 — 이제 `/tools`가 차단돼 우선순위 낮음

## 2026-10-01 — 애드센스 신청 완료, snsno 반영은 다음으로

### 오늘 한 일
- 사용자가 애드센스 신청 완료(9/29~30에 준비한 ads.txt·스크립트·소유 확인 메타·
  개인정보처리방침 고지 위에서 진행). 이 세션에서 코드 변경은 없음
- 사용자가 snsno(취향 교집합 SNS, `C:\dev\snsno`) 개발·배포를 완료했다고 알려줌.
  이번 세션에서는 반영하지 않기로 하고 다음 작업으로만 남김 — crop·simsns처럼
  `lib/ai-tools-data.ts` 등재, `/made`·홈 "ktoolu가 만든 도구" 섹션 노출 여부를
  다음에 판단할 것

### 완료된 항목
- [x] 애드센스 신청 — 기술 준비 + 실제 신청까지 끝남. 심사 결과 대기 상태

### 다음에 할 일
- [ ] **애드센스 심사 결과 확인.** 승인되면 광고 단위 배치를 논의하고, 그때
      `/prompts` noindex(9/29~30에 임시로 건 것, 30개 전부 800자 미만이라)를
      유지할지 되돌릴지 같이 정할 것
- [ ] **snsno 반영** — 지난 조사(9/29) 때는 `wrangler.jsonc`에 커스텀 도메인
      설정이 없어 실제 서비스 URL을 저장소만으로 확인 못 했음. "완료"라고 하셨으니
      먼저 실제 도메인부터 재확인하고, crop·simsns와 같은 패턴으로
      `lib/ai-tools-data.ts`에 항목 추가 → `LIVE_MADE_TOOLS`·`/made`·홈 섹션에
      자동 반영되는지 확인 → `/tools/snsno` noindex 통일까지 같이 처리
- [ ] simsns 도구 데이터(`lib/ai-tools-data.ts`)의 기능·장단점은 여전히 비워 둔 채 —
      앱을 직접 써본 뒤 채울 것 (9/29~30 기록 참고)
- [ ] 9/26에 요청한 Search Console 색인 9개 URL 결과 아직 미확인

## 2026-09-30 — 정체성 정리: ktoolu 자체 제작 도구를 서드파티 디렉터리에서 분리

crop·story·simsns(madeByKtoolu)가 도구 랭킹·카테고리 페이지·"대안 도구" 추천에
서드파티 도구와 섞여 있었다. `671331a`에서 분리하고 `34c7731`에서 문구·헤더까지 확정.

- 자체 제작 도구는 이제 홈 "ktoolu가 만든 도구" 섹션 + `/made`에서만 노출.
  카드는 서브도메인(crop.ktoolu.com·simsns.ktoolu.com)으로 직접 연결
- `lib/ai-tools-data.ts`에 `LIVE_MADE_TOOLS`(운영 중인 자체 제작), `DIRECTORY_TOOLS`
  (자체 제작 제외한 서드파티 디렉터리) 추가 — 홈·`/made`·`/about`·`tools-section.tsx`가
  전부 이 두 상수를 공유. 총 도구 56개 중 자체 제작 3개를 뺀 53개가 "디렉터리" 개수
- `/tools/crop`·`/tools/story`도 robots noindex로 통일(지금까지 core라 색인 대상이었음).
  라우트·전체 콘텐츠는 그대로 두고 색인만 `/made` 하나로 모음. sitemap에서도 제외
  (60개, 이전 62개에서 -2). `/tools/simsns`는 계속 noindex
- 홈 히어로 부제, `/about` 히어로·PILLARS[0] 문구를 "자체 제작은 따로 소개" 방향으로 교체
  (about 페이지의 낡은 "그중 저희가 직접 만든 도구도 함께 소개합니다" 문구도 같이 정리)
- 헤더 내비 "프롬프트" 뒤에 "만든 것"(Wrench 아이콘, `/made`) 추가,
  `SiteHeaderProps.activePage`에 `"made"` 추가해 활성 표시 연결

라이브에서 전부 확인: 홈/about 문구, 헤더 링크, `/made` 200, sitemap 60개
(tools/crop·story·simsns 없음).

### 다음에 할 일
- [ ] 위 작업으로 도구 총 개수(56개)·디렉터리 개수(53개) 문구가 여러 곳에 흩어져 있음
      (`app/page.tsx`의 히어로 배지는 여전히 `aiTools.length`=56 사용, `/about`은
      `DIRECTORY_TOOLS.length`=53 사용) — 의도한 차이(전체 보유 수 vs 디렉터리 노출 수)지만
      나중에 헷갈리면 이 기록을 참고
- [ ] 이전 세션에서 넘어온 항목들(9/26·9/29~30 기록 참고): 애드센스 신청 시점,
      `/prompts` noindex 임시 조치, simsns 데이터 보강, 색인 요청 결과 확인

## 2026-09-29~30 — 애드센스 배포 전 준비: /made 신설, ads.txt, 프롬프트 noindex

### 한 일 (2026-09-29, `2f033bd` 이전 커밋들)
- 다른 세션(claude.ai)과 상의하기 위한 ktoolu.com 현황 보고서 작성(읽기 전용) — 애드센스 준비
  상태, 서브도메인 소개 방식을 코드 기준으로 조사. `C:\dev\pingping`이 simsns.ktoolu.com
  (SNS 극락/나락 시뮬레이터, 2026-09-27 라이브)이라는 사실을 이때 확인
- `/made` 페이지 신설, `lib/ai-tools-data.ts`에 `tagline` 필드 추가 후 simsns를
  `CORE_TOOL_IDS`에 등록(이후 되돌림, 아래 참고), 푸터에 "직접 만든 것" 링크, sitemap에 `/made`
- `public/ads.txt`·애드센스 스크립트(`ca-pub-6443201130119317`, GA4와 같은 `next/script`
  `afterInteractive` 패턴) 추가 — 퍼블리셔 ID는 lalalakorea 저장소에서 확인한 같은 계정 값
- `/prompts` 30개 전체 본문 글자 수 확인 — **전부 800자 미만**(원문만 최소 271·중앙값 334·최대 428자)

### 한 일 (2026-09-30, `2f033bd`)
- 개인정보처리방침: "현재 광고를 게재하고 있지 않습니다" 문구 삭제, AdSense 쿠키·옵트아웃
  (Google 광고 설정 + aboutads.info) 고지 추가, 시행일 갱신 + 변경 이력 섹션 신설
- `/prompts`, `/prompts/[slug]`에 `robots: noindex, follow` — 30개 전부 800자 미만이라
  애드센스 심사 전까지 검색엔진에서 뺐다. 사이트 안 링크는 유지. sitemap엔 원래도 없었음
- simsns를 `CORE_TOOL_IDS`에서 제거 → `/tools/simsns`는 간략 모드(noindex)로,
  `/made` 카드는 그대로 유지 — 두 노출 경로(핵심 도구 페이지 vs 직접 만든 것 목록)는 별개 기준
- `<meta name="google-adsense-account" content="ca-pub-6443201130119317">` 추가(소유 확인)
- 배포 후 라이브에서 전부 확인: sitemap 62개(prompts·tools/simsns 없음), `/tools/simsns`·
  `/prompts`·`/prompts/[slug]` noindex, privacy 문구 교체, `google-adsense-account` 메타,
  `ads.txt` 200(text/plain), `/made` 200(카드 2개: crop·simsns)

### 다음에 할 일
- [ ] 애드센스 신청 — 위 기술 준비(ads.txt·스크립트·소유 확인 메타·방침 고지)는 끝났지만,
      **광고 단위는 아직 배치하지 않음**(이번 작업 범위 밖). 신청 전 색인 상태 재확인 필요
      (9/26에 요청한 9개 URL 결과 확인 — 아직 못 함)
- [ ] `/prompts` noindex는 임시 조치. 프롬프트에 실제 결과 예시를 채워 글자 수를 늘리거나,
      애드센스 승인 이후 다시 index로 되돌릴지 판단 필요
- [ ] simsns 도구 데이터(`lib/ai-tools-data.ts`)의 기능·장단점은 비워 둔 채임 — 앱을
      직접 써본 뒤 채울 것
- [ ] 남은 핵심 도구 검증(midjourney·seedance·grok·n8n·hermes는 이미 갱신됨, crop·story는
      자체 제작이라 항상 최신) — 이 항목은 9/26 기록 참고

## 2026-09-26 — 콘텐츠 방향 전환, 도구 페이지 정리(핵심 20개 검증), Notion 렌더러 버그

> 새 세션은 이 섹션의 "현재 상태"와 "다음에 할 일"부터 읽을 것.

### 방향 결정 (사용자 합의)

AI 모델명·가격은 몇 달이면 틀려져서 혼자 따라갈 수 없다(오늘 점검에서 도구 16개 중 8개가 몇 세대 전
모델을 현재형으로 적고 있었음). 그래서 콘텐츠의 **단위를 바꿨다**:

- **썩는 정보(가격·모델명)는 한 곳에 몬다** — 가격은 `ai-subscription-price-comparison-2026` 글 하나에만
  적고 분기마다 갱신. 다른 글은 가격을 적지 말고 그 글로 링크. 구체 모델명 대신 "상위 모델"처럼 쓴다
- **새 글은 날짜 박힌 "해봤다"형** — 모델이 바뀌어도 틀린 글이 아니라 기록으로 남는다
- **자체 도구·결과물·AI 무관 목적형 가이드**(예: LINE 스티커 규격)가 해자
- **도구 페이지는 늘리지 않고 줄인다** — 사용자가 직접 써봤거나 글로 다루는 20개만 관리
- 메모리에 저장됨(`project_ktoolu_content_direction.md`)

### 한 일

1. **도구 페이지 정리**(`508735a`): `lib/ai-tools-data.ts`의 `CORE_TOOL_IDS`(20개) — crop·story(자체 제작),
   chatgpt·claude·gemini·grok·perplexity·deepseek·n8n·hermes·manus·muse·cursor·midjourney·seedance·kling·
   veo·capcut·suno·eleven-labs. 나머지 35개는 **간략 모드**(설명 + 공식 링크 + 핵심 도구 안내,
   가격·모델명·평점 없음) + `robots: noindex, follow`. 주소는 그대로라 링크는 안 깨진다.
   짧은 설명의 틀린 사실 11건 수정, Sora 서비스 종료 반영(앱·웹 4/26, API 9/24),
   Image Nanobana → Nano Banana + 가짜 URL(`image-nanobana.example.com`) 교체
2. **핵심 20개 전부 검증·갱신**(`a76e943`, `6813ef1`, `f85caca`): 모델·요금제·가격·기능·옛 URL 교체,
   각 페이지에 "2026년 9월 26일 기준"과 확인 방식 명시. 후기 출처 인용문은 원문 유지하고 overall에 시점 표기
   - **공식 페이지 직접 확인**: chatgpt·claude·gemini(한국 요금제)·cursor·perplexity·suno·eleven-labs·n8n·hermes·muse(Meta 발표)
   - **복수 보도 교차 확인**(페이지에 "복수 보도 기준" 명시): capcut·manus·kling·veo·midjourney·grok·seedance,
     cursor Pro+/Ultra, Gemini AI Pro 29,000원
   - 오류 발견: Suno Pro $10→$8·Premier $30→$24, n8n 클라우드 "$20·5천 실행"→€20·2,500회(연 결제),
     ElevenLabs Creator $22(첫 달 50% 할인 — 요약본이 거꾸로 읽혀 원문 HTML로 재확인),
     **Seedance**: 존재하지 않던 `seedance.com`·근거 없던 $15/$39 제거, 실제 경로는 ByteDance Dreamina, 2.5 세대 출시라 "Seedance 2.0"→"Seedance",
     **Hermes**: Hermes와 무관한 "OpenNext Windows 이슈" 단점 삭제
3. **Muse(Meta 개인 AI 에이전트) 추가**: muse.ai, 2026-09-08 출시, **미국에서만 이용 가능·한국 출시 미정**을 페이지에 명시
4. **Notion 글 "AI 구독료 비교" 가격 갱신**: 표 5개와 사실 문장만 수정, 본인 소감은 그대로. 상단에 갱신일 명시.
   Go·Google AI Plus/Pro/Ultra·SuperGrok Lite 등 새 요금제 반영
5. **렌더러 버그 수정**(`ec83a27`, `lib/notion.ts`): 최상위 블록만 가져오고 `table` 케이스가 없어서
   **표·들여쓴 블록이 사라지고, 100블록 넘는 글은 뒷부분이 잘리고 있었다.** 영향받던 글 12개(hub 8 · ktoolu 4),
   그중 `hermes-desktop-10-settings`는 결말까지 잘림. `fetchBlockTree`(페이지 넘김 + 2단계 재귀) + 표 렌더링
   + `.table-wrap` 스타일 추가, 라이브에서 확인
6. **sitemap 정리**: 낡은 도구 8개 제외(`9618a26`) → 갱신 후 복귀, bolt 제외, muse 추가. 현재 **61개**
   (정적 7 + 글 34 + 도구 20). `PRIORITY_TOOL_IDS`에 핵심 18개(crop·story 포함 20개)

### 현재 상태 (세션 종료 시점)

- 브랜치 master, 작업 트리 clean, 전부 push·배포됨(마지막 코드 커밋 `f85caca`)
- Search Console(ktoolu.com 속성)에 **9개 색인 요청 완료**(9/26): `/`, 글 4편(hermes-desktop-10-settings·
  가격 비교·hermes-agent-desktop-guide·github-korean-search-methods), `/guides/line-sticker-size`,
  `/tools/chatgpt·claude·gemini`. ai.ktoolu.com 옛 주소 4개 요청은 선택 사항(효과 낮음)이라 안 했거나 미확인
- 사용자가 `/model`로 Sonnet 5로 전환함(커밋 attribution도 Sonnet 5로 바뀜)

### 다음에 할 일

**우선**
- [ ] **3~4일 뒤(9/29~30) Search Console에서 요청한 9개를 URL 검사로 재확인** — "Google에 등록됨"으로
      바뀌었는지. 재요청은 하지 말 것(빨라지지 않음). 2주(10/10경) 지나도 "발견됨 - 색인 안 됨"이면
      요청 문제가 아니라 사이트 평가 문제 → 그때 원인 재검토
- [ ] 결과를 본 뒤 도구 페이지(cursor·perplexity·…)를 색인 요청에 추가 — 13개를 한꺼번에 넣지 말 것
- [ ] 새 콘텐츠: 날짜 박힌 체험 글, **Muse 한국 출시 대비 글**(한국에선 아직 못 쓰는 도구라
      "메타 뮤즈 한국에서 쓸 수 있나" 류 검색 수요가 도구 페이지보다 나을 수 있음)

**검증·유지보수**
- [ ] 복수 보도 기반 값은 공식 페이지를 브라우저로 직접 열어 대조: CapCut 미국 정가, Manus 크레딧,
      Kling·Seedance 요금, Cursor Pro+/Ultra, Midjourney·Grok 요금, **Seedance 한국 이용 가능 여부**
- [ ] **분기마다 재검증(다음: 2026-12)** — 확인 날짜가 오래되면 "N월 N일 기준" 문구가 오히려 신뢰를 깎는다.
      확인 날짜를 데이터 필드로 뽑아 오래되면 자동 경고하는 방안 고려
- [ ] Muse 한국 출시되면 description·cons·comparisonNotes 갱신
- [ ] Manus: 검색에 "Meta 인수가 중국 규제로 무산됐다"는 보도가 있었으나 출처끼리 엇갈려 페이지엔 넣지 않음.
      사이트에 쓰려면 별도 확인 필요
- [ ] 가격 비교 글 제목 "(2026년)"·PublishedAt은 그대로 — 사이트에 "수정일" 표시 기능이 없음

**사용자 직접(이전 세션부터 이월)**
- [ ] Hermes PAT(`SUPABASE_ACCESS_TOKEN`) 폐기
- [ ] `www.ktoolu.com` Redirect Rule 설정 후 Vercel 정리, `_vercel` TXT 제거
- [ ] crop.ktoolu를 git 저장소로(백업 `클로드cowork/crop.ktoolu.backup-20260925`), LINE ZIP 파일명 규칙 실제 제출 때 확인
- [ ] afterlist.ktoolu apex 백링크

### 작업 팁 (이 환경에서 겪은 것)

- **WebFetch 요약을 그대로 믿지 말 것**: ElevenLabs Creator 가격이 거꾸로 요약됐고, Cursor 요약에는 이상한 "Grok Bot"
  문구가 섞여 있었다. 가격은 `curl -A 브라우저UA`로 원문 HTML을 받아 확인
- 공식 요금제 페이지 다수(openai·Midjourney·Perplexity·grok.com·CapCut)는 403/챌린지/JS 로딩이라 직접 못 읽는다 →
  복수 출처 교차 확인 + 페이지에 확인 방식 명시
- `rtk git commit -F -`는 stdin을 못 넘겨 커밋이 빈 메시지로 중단됨 → 커밋은 `git commit -F -` 직접 사용
- Python은 git-bash `/tmp` 경로를 못 읽는다 → 스크래치패드 경로 사용
- 로컬 Windows에서 배포 불가, push하면 GitHub Actions가 배포 → `gh run watch <id>`로 확인
- 도구 데이터 일괄 수정은 `patch` 스크립트(문자열 인식 값 범위 탐색)로 했고 `tsc`·`npm run build`로 검증

## 2026-09-25 (계속) — sitemap 축소, crop 버그 수정, LINE 스티커 가이드

### 오늘 한 일

- **Search Console 진단**: 색인 8개(6월부터 정체) / 발견됨-색인 안 됨 145개 / 3개월 노출 19·클릭 1.
  색인된 8개는 전부 **옛 주소**(ai.ktoolu.com/blog·tools 7개 + 옛 홈)이고 마지막 크롤이 9/7 이전 —
  도메인 이전 후 구글이 아직 다시 오지 않음. 노출 검색어는 전부 "헤르메스 데스크톱",
  "제미나이 코드 어시스트 가격" 같은 도구 사용 쿼리. 기술적 차단(noindex 등)은 없음
- **sitemap 146 → 56개**(`d6389e9`): 정적 6 + 글 전체 + 도구 16개(랭킹 상위 + 색인된 bolt +
  crop·story). 프롬프트·카테고리·나머지 도구 제외. 정적 페이지 `lastModified: new Date()`
  (전 URL "오늘 수정됨" 가짜 신호)도 제거
- **crop.ktoolu 버그 수정 및 배포** — 대표로 지정한 스티커가 `main.png`(370x320)로만 나가서
  ① 대표 이미지 규격(240x240) 위반 ② 세트에서 1개가 빠져 개수(8/16/24/32/40) 위반 ③ 탭 이미지(96x74)
  없음. 수정 후 전 스티커 + `main.png` 240x240 + `tab.png` 96x74, 개수가 틀리면 경고.
  Playwright로 수정 전/후와 라이브 모두 ZIP 내용·크기 검증. 3개 언어 푸터에 apex 링크 추가
- **`/guides/line-sticker-size` 신설**(`eaaf0a3`): LINE 공식 가이드라인을 직접 확인한 수치만 사용.
  crop 도구 페이지를 실제 기능 기준으로 다시 쓰고 "함께 보면 좋은 가이드" 박스로 연결

### 다음에 할 일

- [ ] Search Console: sitemap 재제출, URL 검사로 옛 주소 7개 → 새 주소·가이드 색인 요청
- [ ] **crop.ktoolu는 git 저장소가 아님** — 되돌릴 수단이 Pages 배포 이력뿐. git 저장소로 만들 것.
      수정 전 백업: `클로드cowork/crop.ktoolu.backup-20260925` (git 전환 후 삭제 가능)
- [ ] LINE ZIP 파일명 규칙(stamp_01.png vs 01.png 등)은 공식 문서에서 확인 못 함 —
      실제 제출 때 업로드 화면에서 확인 필요
- [ ] 애드센스는 색인 30개+ & 노출이 꾸준히 붙은 뒤 신청

## 2026-09-25 — 순수 유튜브 글 8편 비공개

사이트 정체성(AI 도구 + 직접 만든 것)과 안 맞는 순수 유튜브 글 8편을 Notion에서
`Published` 해제(삭제 아님, 체크만 다시 켜면 복원). 라이브 `/posts` 42→34편, 해당 URL 404.
AI 각도를 붙였던 나머지 6편(`2026-youtube-*`)은 유지.

복원 대상 slug (ktoolu Notion DB): `youtube-video-title-formula-10`,
`before-1000-subscribers-do-dont`, `smartphone-youtube-recording-setup`,
`first-youtube-video-roadmap`, `youtube-channel-art-banner-guide`,
`thumbnail-ab-testing-click-rate`, `shorts-hook-20-techniques`, `youtube-channel-name-niche-50`

## 2026-09-13 — 장애: 동시 요청 시 사이트 전체 먹통 (Error 1102)

### 오늘 한 일

사용자 신고: ktoolu.com에서 블로그·프롬프트 클릭 시 "Worker exceeded resource
limits", 헤더/푸터 다른 버튼도 무반응.

**1차 진단(틀림 아닌 절반만 맞음): 시간 기반 revalidate.** `wrangler tail`로
동시 요청 10개를 보내 재현 → 실제 로그에서 `"Worker's code had hung"` 예외 확인.
`/`, `/posts`, `/prompts`, `/sitemap.xml`이 `export const revalidate = 3600`을
쓰는데 `open-next.config.ts`에 큐 override가 없어(OpenNext Cloudflare는 시간
기반 재검증에 큐가 필수) 동시 요청에서 재검증이 멈추는 것으로 보고 4곳의
revalidate를 제거·배포(`6ad3008`). `/`, `/sitemap.ts`는 dynamic API가 없어
revalidate만 빼면 빌드 시점에 얼어붙으므로 `force-dynamic` 명시.

**재현 테스트를 계속 밀어붙여서 진짜 원인을 찾음.** 배경 curl 여러 개(`&` + `wait`)로
재현을 시도했더니 간헐적으로만 실패해 "고쳐진 듯" 보였는데, 이 테스트 방식 자체가
신뢰할 수 없었다(Git Bash 백그라운드 프로세스가 클라이언트 쪽 `000` 실패를 서버
장애와 섞어 보고함). `xargs -P`/`curl -Z` 같은 **진짜 병렬 요청 도구**로 바꾸자
`/contact`(revalidate가 있지도 않은 순수 정적 페이지) 하나에 동시 요청 6개만 보내도
**5개가 정확히 클라이언트 타임아웃(10초)까지 매달리는 걸 100% 재현**함.

**진짜 원인: OpenNext Cloudflare의 기본 증분 캐시.** 캐시 override를 하나도
안 주면(이 프로젝트가 그랬음) 정적 페이지 캐시 조회에 single-flight 락이 걸리는데,
그 락이 정상적으로 안 풀려 같은 경로에 동시 요청이 들어오면 **첫 요청만 성공하고
나머지는 락 해제를 기다리다 Cloudflare의 hung-request 감지에 걸려 죽는다.**
revalidate 유무와 무관 — 순수 정적 페이지도 걸림.

**해결(`4c4ca81`):**
- R2 버킷 신규 생성 `ktoolu-cache` (`npx wrangler r2 bucket create`)
- `wrangler.jsonc`에 `NEXT_INC_CACHE_R2_BUCKET` 바인딩(캐시 전용, 이미지용
  `BLOG_ASSETS`와 별개) + `WORKER_SELF_REFERENCE` 서비스 바인딩(공식 요구사항) 추가
- `open-next.config.ts`에 `incrementalCache: r2IncrementalCache` 설정.
  **큐(Durable Object, 유료 플랜 필요)는 설정 안 함** — 시간 기반 재검증을 전부
  빼둬서 필요 없음
- 배포 후 동일 조건(`/contact` 동시 6개, 이어서 20-way 혼합 부하)으로 재검증 →
  전부 200. 사용자 브라우저 확인 완료

### 완료된 항목

- [x] Error 1102 근본 원인 규명 및 수정 — R2 incrementalCache override 추가
- [x] 시간 기반 revalidate 4곳 제거(부수적으로 필요했던 조치, 유지)
- [x] 배포 후 동시 요청 부하 테스트로 재현·수정 확인 (6-way, 15-way, 20-way)
- [x] 사용자 브라우저에서 정상 동작 확인

### 다음 세션에서 알아야 할 것 (추가)

- **`open-next.config.ts`가 더 이상 빈 기본값이 아니다.** `incrementalCache:
  r2IncrementalCache` 설정돼 있고, 이게 `NEXT_INC_CACHE_R2_BUCKET`(R2 버킷
  `ktoolu-cache`)과 `WORKER_SELF_REFERENCE` 서비스 바인딩에 의존한다. 이 두 바인딩을
  `wrangler.jsonc`에서 지우면 다시 이번 장애가 재현된다
- **동시성 버그는 부하 테스트 도구를 제대로 골라야 드러난다.** 백그라운드 curl(`&`)은
  신뢰할 수 없다 — `xargs -P` 또는 `curl -Z`(진짜 병렬)를 쓸 것
- Cloudflare Workers Free 플랜에서도 R2 incrementalCache는 쓸 수 있다(Durable
  Object 큐만 유료 플랜 필요). 시간 기반 재검증(`revalidate = N`)을 쓰지 않는 한
  큐 없이도 안전
- 새로 라우트에 `export const revalidate = N`(시간 기반)을 추가하고 싶어지면,
  큐를 같이 설정하지 않는 한 **하지 말 것** — 대신 `force-dynamic`이나 fetch 레벨
  캐싱을 고려

## 2026-09-12 작업 내용 — 도메인 통합 (ai.ktoolu.com → ktoolu.com)

### 오늘 한 일

**0. 방향 전환: "리뉴얼"에서 "통합"으로**

기존 ktoolu.com 리뉴얼을 계속 밀기보다 ai.ktoolu.com의 자산을 ktoolu.com으로 합치자는
제안에서 출발해, 실사 후 **합치는 방향을 반대로 뒤집었다.**

- 처음 판단은 "ai.ktoolu.com 콘텐츠를 ktoolu.com 코드베이스로 가져온다"였으나, 실제로
  열어보니 ai-tools-hub 쪽이 **모든 면에서 본체 자격**이었다 — Next 16/React 19/Tailwind 4,
  이미 Cloudflare Workers(OpenNext)에서 운영 중, OG 이미지·R2 이미지 캐싱·JSON-LD·공유
  버튼 등 인프라 완비. 반면 구 ktoolu.com은 Next 15/React 18/Tailwind 3 + Vercel
- **옮길 게 적은 쪽을 옮긴다**는 원칙으로, 구 ktoolu.com의 글 26편·페이지 6개만 이쪽으로
  이식하고 도메인만 apex로 바꾸는 계획으로 전환. 호스팅 이전 작업 자체가 사라졌다
- ai.ktoolu.com이 이미 이 Worker에서 서빙되고 있었으므로 "workers.dev에서 먼저 검증"
  같은 안전한 스테이징 단계는 존재하지 않았고, 배포 = 즉시 라이브임을 확인하고 진행

**1. 폐기 — AI 뉴스 189편 · 용어집 288개 · 리뷰 기능** (`299db84`, `aa6474f`, `cdf4bf0`)

- 뉴스를 샘플링해보니 **타 매체(The Verge 등) 기사를 요약·재작성한 900자짜리 자동 생성물**
  이었고, 구성도 완전히 템플릿화돼 있었다. 애드센스 "스크랩된 콘텐츠" 정책에 직접 걸리는
  성격이라, 통합 후 apex(애드센스 예정 도메인)에 얹는 건 자산 흡수가 아니라 부채 이전
- 용어집은 항목당 정의가 **100자**. 288개를 개별 상세 페이지로 색인시키면 뉴스보다 얇은
  페이지를 대량 생산하는 셈. 뉴스에 딸린 부속물이라 함께 폐기
- "공개하되 noindex" 안도 검토했으나 **애드센스 심사는 색인 여부와 무관하게 사이트를 본다**는
  점에서 해법이 못 됨을 확인. 개인 소비용이면 비공개가 정답이라는 결론
- 리뷰 기능은 트래픽이 없어 1건뿐이었고, RLS를 좁히면 작성 경로가 어차피 막혀 기능째 제거.
  `/admin`(리뷰 전용, 어디서도 링크 안 됨)과 **인증 없이 R2에 쓰기·삭제를 하던
  `/api/debug/r2`** 도 함께 제거
- 프롬프트 복사 카운터는 RLS 강화 후 401로 **조용히 실패**하고 있었다. `trackEvent`로 같은
  신호를 이미 GA에 보내고 있어 중복이라 카운터를 제거하고 정렬 기준을 `created_at`으로 교체

**2. 글 42편 병합 — 두 Notion DB를 하나의 `/posts`로** (`cd42a14`, `09d7aa1`)

- `/blog` → `/posts`로 경로 통일(구 ktoolu.com의 URL 규칙 승계)
- `lib/notion.ts`가 **서로 다른 두 integration**(같은 워크스페이스, 다른 토큰)을 병렬 조회해
  병합. hub DB(Description 속성 + 페이지 커버)와 ktoolu DB(Summary + CoverImage URL 속성
  + NoIndex 체크박스)의 스키마 차이를 각각 매핑
- `lib/post-categories.ts` 신설 — 원본 Notion 값은 건드리지 않고 노출 시점에만 6개 통합
  카테고리로 정규화. 실측 분포: 유튜브&숏폼 14 · **AI 개발·자동화 13(신설)** · AI 도구 비교 9 ·
  AI 콘텐츠 제작 6 · 글쓰기&소설 0 · 게임·앱 만들기 0
- **구 ktoolu.com 26편의 slug를 그대로 유지** — 2026-09-04에 canonical 버그를 고쳐 겨우
  색인시킨 URL이라 경로가 바뀌면 그 작업이 무효가 된다
- sitemap이 글 목록 페이지만 담고 개별 글은 빠져 있던 것도 함께 수정(noIndex 글 제외 로직 포함)

**3. 페이지 이식 — about·contact·privacy·story·자체 도구** (`b05ae72`, `5d29778`, `e3d99eb`)

- about: 구 ktoolu.com의 브랜드 서사(Cthulhu 유래, 로고, 모토)를 뼈대로 삼고 AI 도구
  디렉토리·AI 모델 랭킹 축을 추가. 로고 1.39MB→62KB 압축 이식
- privacy: 두 원본을 그대로 합치지 않고 **현재 코드 기준 사실관계로 재작성.** 양쪽 다 이미
  삭제된 기능을 고지하고 있었다(ai 쪽은 리뷰·별점, ktoolu 쪽은 2026-09-06에 없앤 뉴스레터).
  호스팅도 Vercel→Cloudflare로 정정
- `/story` 랜딩 + 대기명단 API 이식. 디자인 토큰 변환 중 **성공 메시지가 `bg-primary`(라이트
  모드에서 거의 검정) 위에 `text-foreground`(거의 검정)로 렌더될 뻔한 것**을 발견해 수정.
  실제 제출까지 종단 검증 후 테스트 데이터는 archive 처리
- crop·story를 `/made` 같은 별도 경로로 분리하지 않고 **외부 도구 52개와 같은 `/tools`
  디렉토리에 편입**("내 도구도 같이 소개한다"는 방향). "🐙 ktoolu 제작" 배지 + waitlist는
  "베타 대기중"으로 정직하게 표시. `expertRating`은 의도적으로 비움 — 남의 도구를 평가하는
  6축 점수를 자기 도구에 적용하면 자기 상찬이 된다
- **maker.ktoolu(티어메이커)는 제외** — `maker.ktoolu.com`이 NXDOMAIN(미배포)이라
  디렉토리에 올리면 죽은 링크가 된다

**4. 도메인 전환** (`f133179`)

- Cloudflare 대시보드에서 apex의 Vercel CNAME 삭제 → Worker 커스텀 도메인 추가
- BASE_URL 상수 9곳·metadataBase·robots sitemap URL·화면 브랜드 표기를 apex로 일괄 교체
- **네이버 소유 확인 토큰을 배열로 2개 유지** — 통합 기간에 한 코드베이스가 양쪽 호스트를
  서빙하는데 네이버는 메타 태그로 확인하므로, 한쪽만 남기면 다른 쪽 인증이 끊긴다
  (구글은 apex가 DNS TXT 기반이라 영향 없음)

**5. 리디렉션 — 세 번 시도해서 엣지로 안착** (`c86ad1e` → `5410a6c` → `0b6648c`)

같은 문제를 세 가지 방식으로 풀어본 기록. 다음에 같은 작업을 할 때 1·2번은 건너뛸 것:

1. **`proxy.ts`(미들웨어)** → CI 빌드 실패. OpenNext가 `Node.js middleware is not currently
   supported`로 거부하는데, Next.js 16의 proxy 규약은 기본이 Node 런타임이라 맞지 않음
2. **`next.config.ts` redirects + `has:host`** → 빌드는 통과했지만 **라이브에서만 500 발생.**
   `generateStaticParams`를 쓰는 라우트(`/tools/[slug]`, `/category/[category]`)에서만
   터져서 로컬 dev 서버로는 전혀 안 보였다. 색인된 59개 URL이 500을 내는 상태라 즉시 되돌림
3. **Cloudflare Redirect Rules(엣지)** → 정답. 워커에 닿기 전에 처리되므로 OpenNext 제약과
   무관해진다. 규칙 2개를 **조건이 서로 겹치지 않게** 구성해 순서 의존을 제거
   - `/blog/*` → `/posts/*` (경로가 바뀐 구간이라 단순 301이면 apex에서 404)
   - 나머지 → apex (단, `/news`·`/glossary` 제외)
- `/news`·`/glossary`는 리디렉션에서 빼고 **410**으로 응답(`app/` 아래 catch-all 라우트
  핸들러). apex에 없는 경로를 301로 보내면 "404로 가는 리디렉션"이 되어 그냥 404보다 나쁘고,
  전체를 301로 덮으면 폐기한 뉴스 189편이 apex로 되살아난다

**6. Supabase RLS 보안 강화 (Hermes 실행)**

- anon 키가 `wrangler.jsonc`(깃)와 브라우저 번들에 공개돼 있는데 **RLS가 anon에 INSERT/
  DELETE를 허용**하고 있었다. 사이트 방문자 누구나 `ai_model_rank` 360행 히스토리를 지우거나
  가짜 순위를 넣을 수 있는 상태
- 키 교체로는 해결 안 되는 문제(새 키도 똑같이 공개됨)라 **RLS를 anon=SELECT 전용으로 좁히고
  크론은 service_role 키를 쓰도록** 전환. 5개 테이블 전부 401 차단 실측 검증, 데이터 보존 확인
- Hermes가 작업 중 **`aa_rank.py`의 `.env` 경로 버그**(`LOCALAPPDATA` 뒤에 `.env`를 붙여
  `AppData\Local\.env`를 보고 있었음)를 발견해 수정 — Hermes `.env`를 한 번도 못 읽고 있었다

### 완료된 항목

- [x] AI 뉴스 189편·용어집 288개·리뷰 기능·`/admin`·`/api/debug/r2` 제거 (`299db84`, `aa6474f`, `cdf4bf0`)
- [x] 두 Notion DB 병합 → `/posts` 42편, 카테고리 6개 정규화, sitemap 개별 글 포함 (`cd42a14`, `09d7aa1`)
- [x] about·contact·privacy 재작성, `/story` + 대기명단 이식, 자체 도구 디렉토리 편입 (`b05ae72`, `5d29778`, `e3d99eb`)
- [x] ktoolu.com DNS를 Worker로 전환, BASE_URL·브랜드 표기 일괄 교체, 네이버 토큰 2개 유지 (`f133179`)
- [x] Cloudflare Redirect Rules 2개로 구 서브도메인 → apex 301, 폐기 섹션 410 (`0b6648c` + 엣지 규칙)
- [x] Supabase RLS anon=SELECT 전용으로 축소, 크론 service_role 전환 (Hermes)
- [x] 라이브 전수 검증 — apex 11개 경로 200 / 404 캐치올 / robots·sitemap Content-Type /
      OG 이미지 / 대기명단 종단 / 구 호스트 301 1홉 착지 / 폐기 섹션 410 / www 경유 정상

### 다음에 할 일

**지금 할 것**

- [ ] **Hermes PAT revoke** — `.env`의 `SUPABASE_ACCESS_TOKEN`. RLS 작업이 끝나 용도가
      없는데 계정 전체 관리자 권한을 가진 가장 높은 권한의 자격증명이다 (30일 자동 만료)
- [ ] Search Console 정리
  - `ktoolu.com/sitemap.xml` **재제출**(삭제 X) — 표시된 33개는 옛 Vercel 시절 값이고
    지금 같은 주소가 146개를 서빙 중
  - `ai.ktoolu.com/sitemap.xml` 항목 **삭제** — 현재 301로 apex sitemap을 가리키는 중복 항목
  - 색인생성 → 삭제 → 임시 삭제에 `ai.ktoolu.com/news`, `ai.ktoolu.com/glossary` 접두어 제출
    (⚠️ `ai.ktoolu.com/` 전체를 제출하면 나머지 경로의 301 이전 신호까지 차단된다)

**순서 의존 있음 — 반드시 이 순서로**

- [ ] `www.ktoolu.com` 자립: 현재 `www → Vercel → 301 → apex`로 동작 중. Cloudflare
      Redirect Rule로 대체해야 함
- [ ] 그다음 Vercel 프로젝트 정리 (롤백 경로라 2~4주 보존 권장) + `_vercel` TXT 2개 제거

**여유 있을 때**

- [ ] `afterlist.ktoolu.com`에 ktoolu.com으로 돌아오는 링크 추가 — 광고 없음·1페이지 경험물로
      조건은 잘 지켜져 있으나 **apex로 오는 도관이 없다.** 공유로 유입이 생길 수 있는 유일한
      비-SEO 자산이라 비용 대비 효과가 가장 좋은 항목
- [ ] 구 ktoolu.com 저장소 아카이브 또는 README에 이전 안내
- [ ] 홈 히어로 카피 개편 검토 — 이번엔 도메인/브랜드만 기계적으로 교체해서 여전히
      "최고의 AI 도구를 한곳에서 탐색하세요"(디렉토리 중심)다. 정리된 4개 축(도구 소개 /
      내가 만든 도구 / 트렌드(모델 랭킹) / 직접 만든 기록)을 반영할지는 별도 판단
- [ ] 색인 안정화 후 애드센스 신청 (급하지 않음). `next/script` + `afterInteractive` 필수
- [ ] 대기명단 신청자에게 실제로 소식을 보낼 발송 수단은 여전히 없음

### 다음 세션에서 알아야 할 것

- **배포는 GitHub Actions(Ubuntu)로만 된다.** 로컬 Windows에서 `npm run deploy`는
  OpenNext가 Windows를 지원하지 않아 `EXIT=127`로 실패한다. `master`에 푸시 → 자동 배포
- **`deploy.yml`이 런타임 시크릿을 덮어쓴다.** GitHub 시크릿이 비어 있으면 빈 문자열로
  `wrangler secret put`을 실행한다. 실제로 첫 배포에서 `NOTION_API_KEY_KTOOLU`가 빈 값으로
  덮여 `/posts`가 16편만 나왔다. 새 시크릿을 추가할 땐 **GitHub 시크릿과 Worker 시크릿 양쪽**을
  맞춰야 한다
- **로컬 빌드 성공은 검증이 아니다.** 리디렉션 500은 빌드도 로컬 dev도 통과하고 라이브에서만
  드러났다. 배포 후 실제 URL을 curl로 두드릴 것
- 한 Worker가 `ktoolu.com`과 `ai.ktoolu.com`을 함께 서빙한다. 구 호스트는 엣지 규칙이
  301로 보내고, `/news`·`/glossary`만 워커까지 도달해 410을 받는다

---

## 2026-09-02 작업 내용

### 오늘 한 일

**1. 뉴스 페이지에 "편집자 한마디" 기능 추가**
- `/news/admin`에서 기사별로 직접 코멘트를 입력할 수 있는 UI 추가(펼침 텍스트영역 + 저장/취소)
- 입력하면 뉴스 페이지의 "인사이트 & 시사점" 바로 아래 보라색 섹션으로 표시, 비워두면 섹션 자체가 안 나옴
- Supabase `ai_news` 테이블에 `editor_note` 컬럼 추가 필요 → 사용자가 직접 SQL 실행 완료
- 컬럼이 없을 때는 관리자 페이지가 에러 대신 실행할 SQL을 안내하도록 처리

**2. 뉴스 공유 버튼에 "본문 복사" + "카카오톡 공유" 추가**
- 본문 복사: 제목 + 3줄요약 + 쉬운설명 + 인사이트 + 편집자한마디(있으면) + 하단에 원문 출처와 ai.ktoolu 링크까지 포함한 전문을 클립보드에 복사
- 카카오톡 공유: 카카오 JS SDK를 페이지 진입 시 미리 로드해 초기화(클릭 시점 로드는 팝업 차단 위험) 후 feed 템플릿으로 공유
- `components/share-buttons.tsx`를 공용 컴포넌트로 확장해 블로그/글로서리/프롬프트/툴 페이지는 기존 버튼 그대로, 뉴스 페이지만 `copyText`/`description` prop으로 추가 버튼 노출
- 배포 직후 실제 클릭 시 "잘못된 요청으로 인증에 실패하였습니다"(카카오 에러 4011)로 실패. 디버깅 과정에서 카카오 디벨로퍼스에 도메인 등록 필드가 **3곳**으로 나뉘어 있다는 걸 확인함(헷갈리기 쉬워 기록):
  - `일반 > 앱 기본 정보 > 앱 대표 도메인` — 정보 표시용, 보안 검증에 안 쓰임
  - `앱 > 제품 링크 관리 > 웹 도메인` — 카카오톡 공유/메시지의 링크 버튼이 이동 가능한 도메인
  - `앱 > 플랫폼 키 > JavaScript 키 > JavaScript SDK 도메인` — **JS SDK가 API 호출마다 실제로 검사하는 도메인** (이게 등록 안 돼 있어도 `Kakao.init()`/`isInitialized()`는 정상 반환되므로 초기화 성공만으로는 도메인 등록 여부를 확인할 수 없음)
  - 위 3곳을 다 확인·등록했는데도 안 됐는데, 최종 원인은 **코드에 넣은 JavaScript 키 자체가 실제 콘솔 값과 다름** — 콘솔에서 정확한 값을 다시 확인해 교체하니 해결됨

**3. 버그 수정: 관리자 테이블 "한마디" 헤더가 이스케이프 원문(`한마디`)으로 표시**
- JSX 텍스트 노드에 유니코드 이스케이프를 직접 써서 해석이 안 되고 있었음 — 문자열 리터럴로 감싸 수정

**4. 버그 수정: 전 페이지 콘솔 에러 `ReferenceError: __name is not defined` (다크모드 깜빡임의 실제 원인)**
- 원인: wrangler의 esbuild가 `keepNames` 기본값 `true`라 함수 본문에 `__name(fn,"fn")` 계측 호출을 삽입. `next-themes`가 테마 적용 함수를 `script.toString()`으로 직렬화해 `<head>` 인라인 스크립트로 심는데, 브라우저엔 `__name` 헬퍼가 없어 첫 줄에서 죽음 → 그 아래 실제 테마 적용 코드가 하이드레이션 전까지 통째로 실행 안 됨
- 실제 피해: 다크모드 사용자가 페이지를 열 때마다 라이트 화면이 잠깐 보였다가 다크로 바뀌는 FOUC(깜빡임) 발생
- 해결: `wrangler.jsonc`에 wrangler 정식 지원 옵션 `"keep_names": false` 추가
- 검증: 프로덕션 HTML에서 `__name` 완전 제거 확인, React 청크를 강제 차단한 상태에서도 `<html class="dark/light">`가 하이드레이션 전에 정상 적용됨을 확인, 4개 페이지 콘솔 에러 없음, 테마 토글·랭킹 표·검색·공유 버튼·카카오 SDK·본문 복사 전부 회귀 없이 정상 동작

**5. 공유 버튼(링크복사·본문복사·카카오톡·퍼가기)에 마우스 오버 시 포인터 커서 추가**
- `<button>`은 브라우저 기본값이 `cursor:default`라 클릭 가능해 보이지 않았음 — `cursor-pointer` 클래스 추가

---

### 완료된 항목

- [x] 편집자 한마디 기능 배포 (`60d70f3`), Supabase 컬럼 추가 완료
- [x] 본문 복사 · 카카오톡 공유 배포 (`60d70f3`) → 실제로는 안 되던 것을 사용자와 함께 디버깅해서 해결 (`26690d5`, 원인: 코드의 JS 키가 실제 콘솔 값과 달랐음)
- [x] 관리자 헤더 이스케이프 버그 수정·배포 (`0d031a2`)
- [x] `__name` ReferenceError / 다크모드 FOUC 근본 원인 규명·수정·배포 (`e4e500e`)
- [x] 공유 버튼 커서 포인터 수정·배포 (`820228b`)

---

### 다음에 할 일

- [ ] `lib/notion.ts`의 `image` 블록 `alt` 속성 큰따옴표 이스케이프 누락 — 2026-08-31에 발견한 항목, 아직 미수정
- [ ] 프롬프트 도서관 2단계(비로그인 localStorage 스크랩) — `docs/prompt-library-plan.md` 참고

---

## 2026-08-31 작업 내용

### 오늘 한 일

**1. 블로그 글에 유튜브 영상 임베드 재생 기능 추가**
- 기존 `lib/notion.ts` 렌더러(`blockToHtml`)가 Notion의 video/embed 블록을 전혀 처리하지 못해 빈 문자열로 무시하던 문제 발견
- youtu.be / youtube.com 두 URL 형태 모두에서 video ID를 추출해 반응형 16:9 iframe(`.video-embed`)으로 렌더링하도록 추가, `app/globals.css`에 대응 스타일 추가

**2. 보안 수정: 유튜브 임베드 XSS 취약점**
- 배포 직후 자동 보안 리뷰가 `lib/notion.ts`에서 XSS 가능성을 잡아냄 — `extractYoutubeId`가 URL에서 뽑아낸 값을 검증 없이 그대로 `iframe src` 속성 문자열에 이어붙이고 있어서, 조작된 video 블록 URL로 속성을 탈출해 스크립트를 주입할 수 있는 경로가 있었음
- 유튜브 video ID는 항상 영숫자·`-`·`_` 11자리라는 정규식(`^[A-Za-z0-9_-]{11}$`)으로 검증 후 통과한 값만 렌더링하도록 수정, 재배포 후 영상 정상 재생 확인

**3. 블로그 신규 글 게시: "마이크로덕(MicroDuck) 완전 정리: 399달러에 사는 오픈소스 이족보행 로봇"**
- 사용자 제공 ktoolu 뉴스 기사 + MarkTechPost 기사를 기반으로, Pollen Robotics 공식 페이지·Engadget 기사까지 교차 검증해서 가격/사양/구매처/기능/한계 등 빠짐없이 정리
- 요청받은 유튜브 소개 영상을 페이지에서 바로 재생되는 임베드로 포함 (위 1번 기능 사용)
- Notion CMS에 Category="AI 트렌드 뉴스", Slug=`microduck-hugging-face-robot-guide`로 게시, 프로덕션 렌더링 확인 완료

**4. 사소한 문구 수정**
- `/news/[slug]` 페이지의 "초등학생도 이해하는 ktoolu 설명" 라벨을 "초등학생도 이해하는 NEWS 설명"으로 변경

---

### 완료된 항목

- [x] 블로그 유튜브 영상 임베드 기능 배포 (`20c0b9b`)
- [x] 유튜브 임베드 XSS 취약점 수정·배포 (`dbccc95`)
- [x] 마이크로덕 로봇 블로그 글 게시 완료
- [x] 뉴스 상세 페이지 라벨 문구 수정 배포 (`3c5a9b5`)

---

### 다음에 할 일

- [ ] `/blog` 목록 페이지는 revalidate=3600(1시간 캐시)라 새 글이 목록에 뜨는 데 최대 1시간 소요 — 반영 확인
- [ ] `lib/notion.ts`의 기존 `image` 블록도 `alt="${caption}"`에서 caption의 큰따옴표(")를 이스케이프하지 않고 있음 — video 블록과 같은 속성-탈출 XSS 패턴이라 다음에 점검·수정 필요
- [ ] 프롬프트 도서관 2단계(비로그인 localStorage 스크랩) — `docs/prompt-library-plan.md` 참고

---

## 2026-07-29 작업 내용

### 오늘 한 일

**1. 툴 상세페이지 "관련 뉴스 더보기" + 뉴스 페이지 키워드 필터**
- `/tools/claude` 등 관련 뉴스 위젯(5개로 제한)에 "{툴명} 관련 뉴스 더보기" 링크 추가
- `/news?q=키워드들&label=툴명` 형태로 뉴스 페이지에 툴별 필터 기능 추가 (기존 태그/날짜 필터와 동일한 방식)
- 위젯 미리보기와 "더보기" 전체 목록이 완전히 같은 키워드 기준으로 필터링되도록 로직 공유 (결과 불일치 방지)
- 실데이터로 검증: 최근 50건 중 Claude/Anthropic 매칭 12건 확인 (위젯엔 5건만 노출 — "더보기"가 실제로 더 보여줄 내용 있음을 확인)

**2. 프로덕션 장애 대응: Cloudflare Worker Error 1102 (리소스 한도 초과)**
- 증상: ai.ktoolu.com 접속 시 "Worker exceeded resource limits" 에러
- 원인 진단: `/opengraph-image` 엔드포인트가 `x-nextjs-cache: MISS`, `Cache-Control: max-age=0`로 **캐싱이 전혀 안 되고 매 요청마다 재생성**되고 있었음. 이미지 하나 만드는 데 Google Fonts 외부 fetch 4회 + Satori 렌더링을 매번 반복 — 카카오톡/X 등 링크 공유 시 미리보기 봇이 호출할 때마다 CPU 비용이 누적되어 한도 초과로 이어짐
- 해결: `ImageResponse`에 `Cache-Control: public, max-age=31536000, immutable` 헤더 추가(CDN 엣지 캐싱 유도) + 폰트 fetch 결과를 모듈 스코프에 캐싱(같은 Worker 인스턴스 재사용 시 재요청 방지)
- 배포 후 확인: 응답시간 0.9초 → 0.2초(캐시 히트), 사이트 전체 페이지 200 정상

**3. 블로그 신규 글 게시**: "키미 K3, 로컬로 돌아가나? 구축비용 현실적으로 따져봤다"
- 타겟 키워드: kimi k3, 구축비용, 로컬로 돌아가나?
- 게시 전 웹서치로 초안 수치 전수 검증 — **VRAM 요구량 오류 1건 발견·수정**: 초안엔 "500GB대 후반"으로 적혀 있었으나, K3 가중치 파일 자체가 1.56TB라 앞뒤가 안 맞는 수치였음(이전 모델 K2의 577~630GB 수치가 잘못 옮겨 붙은 것으로 추정) → "1.5TB 이상"으로 정정. 나머지 수치(896개 전문가 중 16개 활성화, 활성 파라미터 1,040억, 64개 가속기 권장 등)는 교차 확인 후 그대로 반영
- Notion CMS에 Category="AI 트렌드 뉴스", Slug=`kimi-k3-local-hosting-cost`로 게시, 프로덕션 렌더링 확인 완료
- 참고: 사이트 렌더러(`lib/notion.ts`)가 Notion 표(table) 블록을 지원하지 않아, 원래 표로 정리하려던 "필요 하드웨어 스펙"은 불릿 리스트로 변환해 정보 유실 방지

---

### 완료된 항목

- [x] 관련뉴스 더보기 + 뉴스 키워드 필터 배포 (`b133d6a`)
- [x] OG 이미지 캐싱 수정, Error 1102 해결 배포 (`23d54f1`)
- [x] 블로그 "키미 K3 로컬 구축비용" 게시 완료

---

### 다음에 할 일

- [ ] Error 1102 재발 여부 며칠 지켜보기 (같은 원인의 캐싱 누락이 다른 동적 라우트에도 있는지 여유될 때 점검)
- [ ] 프롬프트 도서관 2단계(비로그인 localStorage 스크랩) — `docs/prompt-library-plan.md` 참고
- [ ] 다국어(i18n), 뉴스레터 — 로드맵의 다음 분기 큰 베팅

---

## 2026-06-25 작업 내용

### 오늘 한 일

- 네이버 서치콘솔 등록: `app/layout.tsx`의 `metadata.other`에 `naver-site-verification` 태그를 기존 `google-site-verification`과 병기 추가
- `public/naver...html` 확인 파일 생성
- `npm run deploy`(opennextjs-cloudflare build+deploy) 시도했으나 Windows 환경 호환성 경고로 CLI 배포 중단
- GitHub Actions(`.github/workflows/deploy.yml`) 자동 배포 확인 후 `git push`로 배포 트리거

---

### 완료된 항목

- [x] 네이버 태그 + 확인 파일 코드 반영, GitHub push 완료

---

### 다음에 할 일

- [ ] GitHub Actions 배포 완료 확인
- [ ] 네이버 서치콘솔 소유 확인 진행
- [ ] sitemap 제출

---

## 2026-06-10 작업 내용

### AI 뉴스 페이지 UI 전면 개선

- 기존 영어 제목 기사 3개 Supabase에서 삭제
- 섹션 타이틀 추가: 📋 기사 3줄 요약 / 💡 ktoolu 설명 / ⚡ 인사이트 & 시사점
- 날짜 그루핑: 오늘 / 어제 / 이번 주 / 이전
- 소스별 + 태그별 필터 (동시 적용 가능)
- 3줄 요약: 번호 뱃지(1·2·3) 리스트 형식
- 섹션별 배경색 구분: gray(요약) / blue(설명) / amber(인사이트)
- ktoolu 설명, 인사이트 문장 단위 줄바꿈 처리
- 기사별 앵커 공유 링크: 링크 아이콘 클릭 → `/news#article-{id}` 복사, 해당 기사로 스크롤

### 용어해설(Glossary) 시스템 구축

- `/glossary` — 전체 용어 인덱스 (알파벳/한글 그룹별)
- `/glossary/[slug]` — 개별 용어 페이지 (정의 + 이 용어가 나온 기사 목록)
- 기사 하단 📖 용어해설 섹션 추가 (정의 미리보기 + 클릭 → 개별 페이지)
- 헤더에 용어해설 메뉴 추가
- Hermes 프롬프트에 terms 추출 추가 (작업지시서 작성 완료)

### n8n → Hermes 에이전트 전환 결정

- n8n 워크플로우 중단
- Hermes(hermes3:latest, Ollama 로컬) 기반 자동 수집 스크립트로 교체
- 기술 스펙 및 작업지시서 작성 완료 (아래 참고)

---

## ✅ 현재 완료 상태

| 기능 | 상태 |
|---|---|
| AI 툴 디렉토리 (40개) | ✅ |
| 커스텀 도메인 ai.ktoolu.com | ✅ |
| Cloudflare Workers 배포 | ✅ |
| 블로그 (Notion CMS) | ✅ |
| AI 뉴스 페이지 UI | ✅ |
| 날짜 그루핑 + 소스/태그 필터 | ✅ |
| 기사 공유 앵커 링크 | ✅ |
| 용어해설 페이지 구조 | ✅ (Supabase SQL 실행 필요) |

---

## 🔴 다음 세션에서 할 일 (우선순위 순)

### 1. Supabase SQL 실행 (아직 안 했으면 먼저 할 것)

Supabase SQL Editor에서 실행:

```sql
CREATE TABLE glossary (
  id bigint generated always as identity primary key,
  term text not null,
  slug text not null unique,
  definition text not null,
  url text,
  related_tool_slug text,
  created_at timestamptz default now()
);

ALTER TABLE ai_news ADD COLUMN IF NOT EXISTS terms text[] default '{}';
ALTER TABLE glossary DISABLE ROW LEVEL SECURITY;
```

### 2. Hermes 뉴스 수집 스크립트 구축

저장 위치: `C:\Users\hanam\OneDrive\바탕 화면\클로드cowork\ai.ktoolu\news-collector\collect.js`

Hermes에게 전달할 작업지시서 요약:
- RSS 6개 소스 수집 → 48시간 이내 + AI 키워드 필터 → 상위 5개
- Supabase 기존 URL 조회 → 신규만 처리
- Ollama hermes3:latest로 한국어 요약 + terms 추출
- Supabase ai_news 저장 + glossary 신규 용어 upsert
- `node collect.js` 실행으로 동작 확인

**Hermes 프롬프트 출력 형식:**
```json
{
  "title": "한국어 제목",
  "summary": "• 1줄\n• 2줄\n• 3줄",
  "explanation": "설명 2~3문장",
  "importance": "인사이트/시사점 2~3문장 (공식 표현 금지)",
  "tags": ["태그1", "태그2", "태그3"],
  "terms": [
    { "term": "용어명", "slug": "url-safe-slug", "definition": "설명 2~3문장", "url": "공식링크 or null" }
  ]
}
```

### 3. 스케줄링 설정

스크립트 완성 후 Windows Task Scheduler로 6시간마다 자동 실행 설정

### 4. 나중에 (트래픽 늘면)

- 이메일 구독 뉴스레터 (Resend 또는 Mailchimp)
- 로그인 기능 (Supabase Auth)
- AI 툴 비교 페이지
- 어필리에이트 링크 (툴별 상세 페이지에)

---

## 프로젝트 핵심 정보

```
로컬 경로: C:\Users\hanam\OneDrive\바탕 화면\클로드cowork\ai.ktoolu\ai-tools-hub
사이트:    https://ai.ktoolu.com
GitHub:    https://github.com/hanamanajun-sudo/ai-tools-hub
배포:      git push → GitHub Actions → Cloudflare Workers (자동)
DB:        Supabase (서울 리전) https://wgnlsmiicynpizkbzyvu.supabase.co
AI 요약:   Ollama hermes3:latest (로컬, http://127.0.0.1:11434)
```

**Supabase 테이블:**
- `ai_news`: id, title, url, source, content_preview, summary, explanation, importance, tags, terms, published_at, collected_at, is_visible
- `reviews`: 툴 별점/코멘트
- `glossary`: id, term, slug, definition, url, related_tool_slug, created_at
