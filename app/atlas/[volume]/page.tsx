import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Calendar, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShareButtons } from "@/components/share-buttons";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { AtlasVolumeCard } from "@/components/atlas-volume-card";
import { getAtlasVolumes, getVolume, getCategoryMeta, volumeLabel } from "@/lib/atlas";
import { getPosts } from "@/lib/posts";
import { AFFILIATE_DISCLOSURE, resolveTools } from "@/lib/affiliate";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";

const BASE_URL = "https://ktoolu.com";

type Props = { params: Promise<{ volume: string }> };

// 시간 기반 재검증(ISR)은 쓰지 않는다 — app/page.tsx 주석 참고. 볼륨 파일이 바뀌면 재배포로 갱신된다.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAtlasVolumes()).map((v) => ({ volume: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { volume: slug } = await params;
  const v = await getVolume(slug);
  if (!v) return {};
  const url = `${BASE_URL}/atlas/${v.slug}`;
  const og = v.ogImage ?? v.cards[0].image;
  return {
    title: `${v.title} — ${volumeLabel(v)} 프롬프트 도감 — ktoolu`,
    description: v.description,
    alternates: {
      canonical: url,
      // 영어판(aishotatlas)과 짝: hreflang은 양쪽이 서로 가리켜야 유효하다(영어판에도 ko 링크 필요)
      ...(v.enUrl ? { languages: { ko: url, en: v.enUrl } } : {}),
    },
    openGraph: {
      title: v.title,
      description: v.description,
      type: "article",
      siteName: "ktoolu",
      publishedTime: v.publishedAt,
      modifiedTime: v.updatedAt,
      images: [{ url: `${BASE_URL}${og.src}`, width: og.width, height: og.height, alt: og.alt }],
    },
  };
}

export default async function AtlasVolumePage({ params }: Props) {
  const { volume: slug } = await params;
  const v = await getVolume(slug);
  if (!v) notFound();

  const cat = getCategoryMeta(v.category);
  const url = `${BASE_URL}/atlas/${v.slug}`;
  const og = v.ogImage ?? v.cards[0].image;

  const toolIds = [...new Set([...(v.toolIds ?? []), ...v.cards.flatMap((c) => c.toolIds ?? [])])];
  const tools = resolveTools(toolIds);
  const hasAffiliate = tools.some((t) => t.tool.affiliateUrl);

  const allVolumes = await getAtlasVolumes();
  const related = [
    ...allVolumes.filter((x) => x.slug !== v.slug && x.category === v.category),
    ...allVolumes.filter((x) => x.slug !== v.slug && x.category !== v.category),
  ].slice(0, 3);

  const posts = await getPosts();
  const relatedPosts = (v.relatedPostSlugs ?? [])
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: v.title,
    description: v.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "ko",
    image: `${BASE_URL}${og.src}`,
    datePublished: v.publishedAt,
    dateModified: v.updatedAt,
    author: { "@type": "Organization", name: v.author },
    publisher: { "@type": "Organization", name: "ktoolu" },
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "도감", url: `${BASE_URL}/atlas` },
    { name: cat?.label ?? v.category, url: `${BASE_URL}/atlas/c/${v.category}` },
    { name: v.title, url },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="atlas" />

      <main id="main-content" className="mx-auto max-w-3xl px-5 pb-16">
        {/* 상단: 볼륨 번호·제목·리드·검증일 */}
        <header className="pt-12 pb-8">
          <p className="mb-4 font-mono text-xs font-semibold tracking-wide text-primary">
            <Link href="/atlas" className="hover:underline">도감</Link> ·{" "}
            <Link href={`/atlas/c/${v.category}`} className="hover:underline">{cat?.label ?? v.category}</Link> · {volumeLabel(v)}
          </p>
          <h1
            className="mb-3 text-[1.875rem] font-extrabold leading-[1.2] tracking-tight text-foreground sm:text-[2.375rem]"
            style={{ wordBreak: "keep-all" }}
          >
            {v.title}
          </h1>
          <p className="mb-5 text-lg text-muted-foreground" style={{ wordBreak: "keep-all" }}>{v.subtitle}</p>
          <p className="text-[1.0625rem] leading-[1.8] text-foreground/90" style={{ wordBreak: "keep-all" }}>{v.lede}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {/* "검증" = 프롬프트를 실제 모델에 다시 넣어 확인한 날. 확인한 적이 없으면 표시하지 않는다. */}
            {v.lastVerified && (
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" />마지막 검증일 {v.lastVerified}</span>
            )}
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />발행 {v.publishedAt}{v.updatedAt !== v.publishedAt ? ` · 갱신 ${v.updatedAt}` : ""}</span>
          </p>
        </header>

        {/* 사용법 3줄 */}
        <section aria-labelledby="how" className="mb-8 rounded-2xl border border-border/50 bg-card p-5">
          <h2 id="how" className="mb-3 text-sm font-bold text-foreground">이 도감 쓰는 법</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            {v.howToUse.map((t, i) => (
              <li key={i} style={{ wordBreak: "keep-all" }}>{t}</li>
            ))}
          </ol>
        </section>

        {/* 점프 내비 */}
        <nav aria-label="카드 바로가기" className="mb-10 flex flex-wrap gap-2">
          {v.cards.map((c, i) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full bg-secondary/50 px-3 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary"
            >
              {String(i + 1).padStart(2, "0")} {c.title}
            </a>
          ))}
        </nav>

        {/* 카드 */}
        {/* 카드는 독립 박스 — 긴 카드를 스크롤하는 중에도 어디까지가 한 카드인지 보이게(2026-12-03 주논 요청) */}
        <div className="space-y-8">
          {v.cards.map((c, i) => (
            <article key={c.id} id={c.id} className="scroll-mt-20 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
              <figure className="bg-muted/30">
                <img
                  src={c.image.src}
                  width={c.image.width}
                  height={c.image.height}
                  alt={c.image.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  style={{ width: "100%", height: "auto", aspectRatio: `${c.image.width} / ${c.image.height}` }}
                />
                <figcaption className="border-b border-border/40 px-5 py-2 text-xs text-muted-foreground">AI-generated example</figcaption>
              </figure>

              <div className="p-5 sm:p-7">

              <p className="mb-2 font-mono text-xs font-semibold tracking-wide text-primary">
                {String(i + 1).padStart(2, "0")} · {cat?.label ?? v.category}
              </p>
              <h2 className="text-2xl font-extrabold leading-snug text-foreground" style={{ wordBreak: "keep-all" }}>
                {c.title} <span className="text-base font-semibold text-muted-foreground">{c.titleEn}</span>
              </h2>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{c.spec}</p>

              <p className="mt-4 text-[1.0625rem] leading-[1.8] text-foreground/90" style={{ wordBreak: "keep-all" }}>{c.when}</p>
              {c.body?.split(/\n{2,}/).map((para, k) => (
                <p key={k} className="mt-3 text-[1.0625rem] leading-[1.8] text-foreground/90" style={{ wordBreak: "keep-all" }}>{para}</p>
              ))}

              <ul className="mt-4 flex flex-wrap gap-2" aria-label="쓰임새">
                {c.chips.map((chip) => (
                  <li key={chip} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{chip}</li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-border/60 bg-muted/20 p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-muted-foreground">프롬프트 · 이미지 + 영상</span>
                  <CopyPromptButton text={c.prompt} />
                </div>
                <pre className="whitespace-pre-wrap break-words font-mono text-[0.8125rem] leading-relaxed text-foreground"><code>{c.prompt}</code></pre>
              </div>

              <div className="mt-4 space-y-2">
                {c.tips.map((t, k) => (
                  <p key={k} className="text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                    <b className="text-foreground">{t.model}</b> — {t.note}
                  </p>
                ))}
              </div>
              </div>
            </article>
          ))}
        </div>

        {/* 관련 도구(내부 리뷰 링크가 있는 것만) */}
        {tools.length > 0 && (
          <section aria-labelledby="tools" className="mt-14 rounded-2xl border border-border/50 bg-card p-5">
            <h2 id="tools" className="mb-3 text-sm font-bold text-foreground">관련 도구</h2>
            <ul className="space-y-2 text-sm">
              {tools.map(({ id, tool }) => (
                <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-foreground">{tool.name}</span>
                  {tool.reviewHref && <Link href={tool.reviewHref} className="text-primary hover:underline">써본 기록</Link>}
                  {tool.affiliateUrl && (
                    <a href={tool.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="text-muted-foreground hover:text-foreground hover:underline">
                      공식 사이트(제휴)
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {hasAffiliate && <p className="mt-3 text-xs text-muted-foreground">{AFFILIATE_DISCLOSURE}</p>}
          </section>
        )}

        {v.next && (
          <section aria-labelledby="next" className="mt-10 rounded-2xl border border-dashed border-border p-5">
            <h2 id="next" className="mb-1 text-sm font-bold text-foreground">다음 볼륨 예고</h2>
            <p className="text-sm text-foreground">{v.next.title}</p>
            <p className="mt-1 text-sm text-muted-foreground" style={{ wordBreak: "keep-all" }}>{v.next.teaser}</p>
          </section>
        )}

        <ShareButtons title={v.title} path={`/atlas/${v.slug}`} />

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-12">
            <h2 id="related" className="mb-4 text-lg font-bold text-foreground">관련 볼륨</h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}><AtlasVolumeCard v={r} /></li>
              ))}
            </ul>
          </section>
        )}

        {relatedPosts.length > 0 && (
          <section aria-labelledby="posts" className="mt-12">
            <h2 id="posts" className="mb-3 text-lg font-bold text-foreground">관련 글</h2>
            <ul className="space-y-2 text-sm">
              {relatedPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/posts/${p.slug}`} className="text-primary hover:underline">{p.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
