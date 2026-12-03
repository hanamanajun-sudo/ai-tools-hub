// 도감 데이터 타입. 스키마 정본은 content/atlas/README.md, 검증은 scripts/lib/atlas-core.mjs.
export type AtlasCategory = "angle" | "outfit" | "lighting" | "move" | "look";

export type AtlasImage = { src: string; width: number; height: number; alt: string };

export type AtlasCard = {
  id: string; // c-01 형식, 페이지 안 앵커(#c-01)
  title: string;
  titleEn: string;
  when: string; // "언제 쓰나" 2~4문장
  chips: string[]; // 용도 3개
  spec: string; // 한 줄 스펙(예: Camera at knee height · 24mm wide lens)
  prompt: string; // 영어 한 줄
  tips: { model: string; note: string }[];
  body?: string; // 선택: 추가 해설(글자 수에 포함)
  image: AtlasImage;
  thumb?: { src: string; width: number; height: number }; // 선택: 그리드용 축소본
  toolIds?: string[];
};

// /atlas 그리드용 카드 단위 메타(빌드 때 생성)
export type AtlasCardMeta = {
  key: string; // `${volumeSlug}#${id}`
  volumeSlug: string;
  volume: number;
  volumeTitle: string;
  category: AtlasCategory;
  publishedAt: string;
  order: number;
  id: string;
  title: string;
  titleEn: string;
  summary: string;
  prompt: string;
  image: AtlasImage;
};

export type AtlasVolumeMeta = {
  slug: string;
  category: AtlasCategory;
  volume: number;
  title: string;
  subtitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  lastVerified: string | null; // 실제 모델에서 다시 돌려 확인한 날. 없으면 표시 안 함
  cardCount: number;
  cover: AtlasImage;
  ogImage: AtlasImage | null;
  enUrl: string | null;
};

export type AtlasVolume = {
  schemaVersion: 1;
  slug: string;
  category: AtlasCategory;
  volume: number;
  title: string;
  subtitle: string;
  description: string;
  lede: string;
  howToUse: string[];
  cards: AtlasCard[];
  publishedAt: string;
  updatedAt: string;
  lastVerified?: string; // 선택: 실제 모델에서 다시 돌려 확인한 날
  author: string;
  ogImage?: AtlasImage;
  enUrl?: string;
  next?: { title: string; teaser: string };
  relatedPostSlugs?: string[];
  toolIds?: string[];
};
