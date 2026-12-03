# 도감(/atlas) 콘텐츠 작성 규격

볼륨 1개 = JSON 파일 1개 + 이미지 폴더 1개. 작성자는 이 두 경로만 건드린다.

- `content/atlas/YYYY-MM-DD-<slug>.json` (날짜는 `publishedAt`과 같아야 함)
- `public/images/atlas/<slug>/…` (카드 이미지 `c-01.webp` …, OG `og.jpg`)

검증: `node scripts/validate-atlas.mjs` (PR·배포 때 자동 실행, 실패하면 머지·배포 불가).
빌드는 `scripts/build-atlas.mjs`가 검증 후 `lib/generated/`(gitignore)에 인덱스를 만든다. 생성 파일은 커밋하지 않는다.

## URL

- `/atlas` 허브, `/atlas/c/<category>` 카테고리, `/atlas/<slug>` 볼륨. 카드 단독 URL은 없고 `#c-01` 앵커만 쓴다.
- slug는 영문 소문자·숫자·하이픈. `c`는 예약어.
- 볼륨이 0개일 때 이 경로들은 404이고 메뉴·사이트맵에도 안 나온다. 첫 볼륨이 머지되면 자동으로 나타난다.

## 볼륨 JSON

```jsonc
{
  "schemaVersion": 1,
  "slug": "camera-angles",            // 파일명 slug와 같아야 함
  "category": "angle",                // angle | outfit | lighting | move | look
  "volume": 1,                        // 전체에서 유일한 번호
  "title": "…", "subtitle": "…",
  "description": "…",                 // 155자 이하 (메타 설명)
  "lede": "…",                        // 도입부. 볼륨마다 새로 쓴다
  "howToUse": ["…", "…", "…"],        // 정확히 3줄
  "cards": [ /* 아래 */ ],            // 6~30장
  "publishedAt": "2026-12-04", "updatedAt": "2026-12-04",
  "lastVerified": "2026-12-04",        // 선택: 프롬프트를 실제 모델에 다시 넣어 확인한 날. 확인한 적 없으면 빼기(화면에 안 나옴)
  "author": "ktoolu",
  "ogImage": { "src": "/images/atlas/camera-angles/og.jpg", "width": 1200, "height": 630, "alt": "…" }, // 선택(없으면 첫 카드)
  "enUrl": "https://aishotatlas.blogspot.com/…",   // 선택: 영어판 URL → hreflang ko/en
  "next": { "title": "…", "teaser": "…" },         // 선택: 다음 볼륨 예고
  "relatedPostSlugs": ["claude-code-hooks-guide"], // 선택: 관련 글(최대 2개 노출)
  "toolIds": ["runway", "kling"]                   // 선택: 볼륨 하단 "관련 도구" (URL은 lib/affiliate.ts에서만)
}
```

## 카드

```jsonc
{
  "id": "c-01",                       // c-01 형식, 볼륨 안에서 유일
  "title": "로우 앵글", "titleEn": "Low-Angle Shot",
  "when": "언제 쓰나 2~4문장",
  "body": "선택. 추가 해설. 빈 줄로 문단 구분",
  "chips": ["히어로 등장", "권위", "악역 공개"],   // 정확히 3개
  "spec": "Camera at knee height · 24mm wide lens",
  "prompt": "영어 한 줄 …, 16:9 --ar 16:9",       // 줄바꿈 금지
  "tips": [ { "model": "Runway", "note": "…" } ],  // 1개 이상. 모델별 파라미터·실패 팁
  "image": { "src": "/images/atlas/camera-angles/c-01.webp", "width": 1672, "height": 941, "alt": "…" },
  "thumb": { "src": "/images/atlas/camera-angles/c-01-thumb.webp", "width": 640, "height": 360 }, // 선택: /atlas 그리드용 축소본(폭 640px WebP, 100KB 이하). 없으면 원본을 씀
  "toolIds": []                                     // 선택
}
```

## 검증 기준 (바꾸려면 `scripts/lib/atlas-core.mjs`의 `LIMITS`, 코드 담당만)

| 항목 | 기준 |
|---|---|
| 카드 수 | 6장 이상, 30장 이하 (매일 1~2장 추가 가능) |
| 볼륨 본문 | 4,000자 이상 (`lede` + `howToUse` + 카드 본문) |
| 카드 본문 | 300자 이상 (`when` + `body` + `tips[].note`) |
| 이미지 | WebP, 350KB 이하, `width`/`height`가 실제 크기와 일치, `alt` 필수, 파일 존재 |
| 그리드 썸네일(`thumb`, 선택) | WebP, 100KB 이하(권장 폭 640px·40~80KB), 실제 크기 일치 |
| OG | WebP 또는 JPG, 300KB 이하 |
| 날짜 | `YYYY-MM-DD`, **한국 시간(KST) 기준** 미래 날짜 금지, `updatedAt ≥ publishedAt`, `lastVerified`는 선택 |
| 볼륨 간 중복 | 다른 볼륨과 같은 문장이 3개 이상 연속이면 실패 |
| 금지 상투구 | `BANNED_PHRASES` 목록(예: "완벽 가이드", "놓치지 마세요") |

글자 수는 "최소 요건"이다. 통과했다고 품질이 확인된 것은 아니므로 첫 3~5볼륨은 사람이 눈으로 확인하고 머지한다.

## 톤 (2026-12-03 주논 확정)

- 도감은 **사진·촬영 프롬프트 대백과**다. 직접 써본 후기가 아니라 구도·조명·의상 같은 촬영 지식을 정리하는 곳.
- 모델별 팁은 "알려진 경향·작성 주의점"으로 쓴다. 직접 돌려본 것처럼 단정하지 않는다(실제로 돌려본 것만 경험으로).
- `lastVerified`·"마지막 검증일"은 실제 모델에서 다시 돌려 확인했을 때만 넣는다.

## 하지 말 것

- 카드마다 제휴 링크를 붙이지 않는다(볼륨 하단 "관련 도구"만, URL은 `lib/affiliate.ts`).
- 실존 인물·선정적 묘사·타인 이미지 도용 금지. 이미지는 직접 생성한 결과물만.
- 생성 인덱스(`lib/generated/**`)를 커밋하지 않는다.
- 코드·설정(`app/`, `lib/`, `scripts/`, `.github/`)을 건드리지 않는다.
