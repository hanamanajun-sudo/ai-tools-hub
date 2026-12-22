// ktoolu 작품 목록 — 홈 "작품" 섹션과 /made가 쓴다(2026-10-18 메인 리뉴얼).
//
// 도구 디렉터리(lib/ai-tools-data.ts)와 일부러 분리했다. 여기에 넣어도 /tools/[slug] 페이지는
// 생기지 않는다 — 작품마다 얇은 도구 상세 페이지가 늘어나는 걸 막기 위해서.
// 소개 문구는 각 작품 사이트가 직접 쓰는 제목·meta description(찍고보카는 Play 스토어 설명)에서
// 가져왔다. 작품 쪽 문구가 바뀌면 여기도 맞출 것.

export type Work = {
  id: string;
  name: string;
  tagline: string;
  url: string;
  platform: "web" | "android";
  /** 카드 대표 이미지(public/work-images, 768x375 WebP) */
  image: string;
  /** 종류 표시용(없으면 앱·웹으로 표기) */
  kind?: "game";
};

/** 만드는 중 — 진행 여부를 아직 정하지 않은 것들. 미리보기 주소는 공개하지 않는다(링크 없음). */
export type MakingWork = {
  id: string;
  name: string;
  tagline: string;
};

// 순서가 홈·/made에 그대로 보인다(2026-12-16 주논 지정).
export const LIVE_WORKS: Work[] = [
  {
    id: "walkworld",
    image: "/work-images/walkworld.webp",
    name: "나 대신 세계일주",
    tagline: "실제 지도 위를 여행자가 알아서 걸어가는 힐링 방치형 게임. 걷기·자전거·자동차, 배·비행기로 세계 어디든, 매일 아침 여행 일기를 보내와요",
    url: "https://play.google.com/store/apps/details?id=com.hanamanajun.walkworld",
    platform: "android",
    kind: "game",
  },
  {
    id: "simsns",
    image: "/work-images/simsns.webp",
    name: "SNS 극락/나락 시뮬레이터",
    tagline: "글 한 줄로 시작해 스튜디오·사무실·빌딩까지 키우는 SNS 크리에이터 성장 게임. 내가 올린 글이 극락으로 갈지 나락으로 갈지 반응을 미리 체험해요",
    url: "https://play.google.com/store/apps/details?id=com.ktoolu.simsns",
    platform: "android",
    kind: "game",
  },
  {
    id: "routimo",
    image: "/work-images/routimo.webp",
    name: "루티모",
    tagline: "오늘 할 공부를 자동으로 추천해요. 시험 공부도 학교 워크북도 부모와 함께 확인하는 중고생 학습 루틴 관리 앱 (무료·광고 없음)",
    url: "https://play.google.com/store/apps/details?id=com.hanamanajun.studyroutinemate",
    platform: "android",
  },
  {
    id: "narani",
    image: "/work-images/narani.webp",
    name: "나라니",
    tagline: "커피숍·도서관·공유오피스에 함께 앉아 각자 집중해요. 같이 공부하고 일하는 방",
    url: "https://play.google.com/store/apps/details?id=com.yupzari.app",
    platform: "android",
  },
  {
    id: "snsno",
    image: "/work-images/snsno.webp",
    name: "snsno",
    tagline: "좋아하는 걸 태그로 심고, 내 SNS·추천·만든 것을 링크로 거는 취향 카드. 공유하면 친구가 나랑 몇 겹 겹치는지 바로 알 수 있어요",
    url: "https://snsno.ktoolu.com",
    platform: "web",
  },
  {
    id: "chigovaca",
    image: "/work-images/chigovaca.webp",
    name: "찍고보카",
    tagline: "사진 한 장으로 단어장을 자동으로 만들어줘요. 잊기 직전에 알려주는 AI 간격 반복 단어장",
    url: "https://play.google.com/store/apps/details?id=com.chigovaca.app",
    platform: "android",
  },
  {
    id: "crop",
    image: "/work-images/crop.webp",
    name: "crop.ktoolu",
    tagline: "이미지 분할·사진 자르기·LINE 스티커 제출용 ZIP을 브라우저에서 무료로",
    url: "https://crop.ktoolu.com",
    platform: "web",
  },
  {
    id: "tier",
    image: "/work-images/tier.webp",
    name: "축티어",
    tagline: "X축·Y축으로 비교하는 2D 티어 메이커. 주제를 골라 항목을 끌어다 놓고, 완성한 티어표는 링크나 이미지로 공유해요",
    url: "https://maker.ktoolu.com",
    platform: "web",
  },
  {
    id: "year",
    image: "/work-images/year.webp",
    name: "내 인생 연표",
    tagline: "태어난 해를 넣으면 입학·수능·졸업 연도와 그때의 뉴스·노래·짜장면값이 한 장의 연표로 나와요. 빠른년생도 계산돼요",
    url: "https://year.ktoolu.com",
    platform: "web",
  },
];

export const MAKING_WORKS: MakingWork[] = [
  { id: "novel", name: "소설 작성 도우미", tagline: "AI와 함께 소설 쓰기를 돕는 도구" },
  // 스터디 루틴 메이트는 2026-12-06 Play 스토어에 '루티모'로 출시돼 LIVE_WORKS로 옮겼다.
  // 축티어는 2026-12-08 maker.ktoolu.com 운영을 시작해 LIVE_WORKS로 옮겼다.
];
