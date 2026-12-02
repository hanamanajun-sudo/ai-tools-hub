# ktoolu.com 프로젝트 지시어

> 2026-12-02 전면 갱신. 예전 내용(ai.ktoolu.com 도구 디렉터리, Supabase, AI 뉴스 파이프라인)은
> 전부 폐기돼 git 이력에만 남아 있다. 연혁은 루트 `PROGRESS.md` 참고.

## 개요
ktoolu.com 본체. 콘셉트는 "직접 만든 것과, 그걸 만들며 써본 것의 기록" — 작품이 주인공, AI 도구는 써본 것만.
- 홈: 작품(`lib/works.ts`의 `LIVE_WORKS`·`MAKING_WORKS`) → 글. `/made`, `/posts`, `/about` 등.
- 도구 상세(`/tools/*`)·카테고리는 코드가 남아 있지만 robots.txt로 막고 sitemap에서 뺐다. 새로 늘리지 말 것.
- 폐기 섹션 `/news`, `/glossary`, `/prompts`는 catch-all 라우트 핸들러가 410으로 응답한다.

## 기술 스택·배포
- Next.js 16 App Router + OpenNext → Cloudflare Workers. 호스팅은 Vercel이 아니다.
- `master` push → `.github/workflows/deploy.yml`이 자동 배포. **merge = 배포**이므로 브랜치에서 시험하고 합칠 것.
- 증분 캐시는 `open-next.config.ts`의 정적 에셋 캐시. R2는 지출 상한이 없어 의도적으로 쓰지 않는다.
- ISR/revalidate는 쓰지 말 것(큐가 없어 동시 요청 시 Error 1102 재현됨). 지금 방식(force-dynamic 등) 유지.
- `wrangler.jsonc`의 `keep_names:false`는 next-themes 다크모드 수정이므로 건드리지 말 것.
- Windows에선 `opennextjs-cloudflare` 로컬 미리보기가 안 된다. 검증은 Docker(node:22-bookworm) Linux에서.
  lock 파일 변경도 Linux에서 (`npm … --package-lock-only`).

## 글(블로그)
- 글은 **저장소 파일**: `content/posts/<slug>.html`. 맨 위 `---` 메타 블록(title, description, category,
  tags[JSON 배열], publishedAt YYYY-MM-DD, cover, noIndex) + 아래 HTML 본문.
- 이미지는 `public/post-images/<slug>/`에 두고 본문·cover에서 `/post-images/<slug>/파일`로 참조.
- `scripts/build-posts.mjs`가 빌드 전에 `lib/generated/`(gitignore)를 만든다. `npm run dev`/`build`/`build:worker`가 자동 호출.
- 읽기는 `lib/posts.ts`(`getPosts`, `getPost`). 카테고리 정규화는 `lib/post-categories.ts`.
- 새 글 = 파일 추가 + push. 글 주소(slug)는 바꾸지 말 것(검색 노출).
- 2026-12-02 이전엔 Notion DB 2개를 요청마다 읽었다. 그 DB는 백업으로 남아 있을 뿐 사이트는 읽지 않는다.

## 프롬프트 도감(/atlas) — 2026-12-03 기반 구축
- 데이터: `content/atlas/YYYY-MM-DD-<slug>.json` + `public/images/atlas/<slug>/`. **작성 규격·검증 기준은 `content/atlas/README.md`가 정본.**
- 흐름: `scripts/lib/atlas-core.mjs`(검증) → `scripts/build-atlas.mjs`(검증 실패 시 빌드 중단, `lib/generated/atlas-*.ts` 생성) → `lib/atlas.ts`.
  PR·배포 검증은 `node scripts/validate-atlas.mjs`(`npm run validate:atlas`). deploy.yml의 validate 잡이 배포를 막는다.
- 라우트: `/atlas`(허브), `/atlas/[volume]`, `/atlas/c/[category]`. 카드 단독 URL 없음(앵커 `#c-01`).
- **볼륨이 0개면 라우트는 404, 메뉴·푸터·사이트맵에도 안 나온다.** 첫 볼륨이 머지되면 자동으로 나타난다.
- 이미지는 `<img>` 직접(이 배포에서 `/_next/image`는 404). WebP·350KB 이하·width/height 고정.
- 제휴 링크는 `lib/affiliate.ts`에서만. 승인·조건 확정 전에는 `affiliateUrl`을 비워 둔다(추측 금지).
- 영어판(aishotatlas.blogspot.com) 짝은 볼륨의 `enUrl` → hreflang. 영어판 쪽에도 ko 링크가 있어야 유효.
- 자동 생성 담당(다른 AI)은 `content/atlas/**`, `public/images/atlas/**`만 쓴다. 머지는 사람(첫 3~5볼륨은 눈으로 확인).

## 남은 외부 서비스
- **Notion은 대기명단 쓰기(`/api/waitlist`)에만** 쓴다. 시크릿 `NOTION_API_KEY_KTOOLU`(Worker 런타임),
  `NOTION_WAITLIST_DB_ID_KTOOLU`(wrangler vars). 대체하려면 D1/폼 서비스 필요.
- Supabase는 폐기(프로젝트 삭제됨). 코드·패키지·환경변수 모두 제거됨. 다시 쓰지 말 것.
- 프롬프트 30개 원본은 `scripts/seed-prompts-data.ts`에 보존(도감 등에 재활용 가능).

## 배포 후 확인(CLAUDE.md 전역 규칙 + 이 사이트 전용)
라이브 URL에 curl: 임의 경로 404 / robots.txt text/plain / sitemap.xml application/xml(URL 21개) /
홈 canonical / 글 13편 200 / 글 이미지 200 / 폐기 섹션 410 / `/api/waitlist` 잘못된 이메일 400.
부하 시험은 로컬 Docker에서만(라이브에 하지 말 것).

## 애드센스
- 2026-10-11 "가치가 별로 없는 콘텐츠"로 반려. 재신청 전 계획은 `PROGRESS.md` 10/17~18 섹션.
- React 사이트이므로 `next/script` + `afterInteractive`, head에 `<script async>` 금지.

## 작업 방식
- 한국어로 답한다. 작은 단계로 나눠 진행하고, 합치기·배포는 사용자 확인 후.
