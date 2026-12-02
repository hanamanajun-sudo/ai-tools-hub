import { normalizeCategory } from "./post-categories";
import { postsIndex, postBodyLoaders } from "./generated/posts-index";

// 글은 저장소의 content/posts/*.html에서 온다(빌드 때 scripts/build-posts.mjs가 번들용 모듈로 변환).
// 예전엔 Notion API를 요청마다 불러서, API가 실패하면 글이 404로 보였다 — 이제 외부 호출이 없다.

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishedAt: string;
  cover: string | null;
  noIndex: boolean;
};

const posts: BlogPost[] = postsIndex.map((p) => ({
  id: p.slug,
  slug: p.slug,
  title: p.title,
  description: p.description,
  category: normalizeCategory(p.category),
  tags: p.tags,
  publishedAt: p.publishedAt,
  cover: p.cover,
  noIndex: p.noIndex,
}));

export async function getPosts(): Promise<BlogPost[]> {
  return posts;
}

export async function getPost(slug: string): Promise<{ post: BlogPost; html: string } | null> {
  const post = posts.find((p) => p.slug === slug);
  const load = Object.prototype.hasOwnProperty.call(postBodyLoaders, slug) ? postBodyLoaders[slug] : undefined;
  if (!post || !load) return null;
  return { post, html: await load() };
}
