import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OutboundLink } from "@/components/outbound-link";
import { LIVE_WORKS } from "@/lib/works";
import { getPosts } from "@/lib/posts";
import { formatUpdateDate, getWorkPage, updateAnchor, type WorkUpdate } from "@/lib/works-pages";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";

const BASE_URL = "https://ktoolu.com";
const OPEN_COUNT = 5;

type Props = { params: Promise<{ id: string }> };

// 글 페이지와 같은 방식. 시간 기반 재검증은 쓰지 않는다(app/page.tsx 주석 참고).
export const dynamic = "force-dynamic";

function find(id: string) {
  const page = getWorkPage(id);
  const work = LIVE_WORKS.find((w) => w.id === id);
  return page && work ? { page, work } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).id);
  if (!found) return {};
  const { page, work } = found;
  const url = `${BASE_URL}/made/${page.id}`;
  return {
    title: `${page.title} — ktoolu`,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      siteName: "ktoolu",
      url,
      images: [{ url: work.image, width: 768, height: 375 }],
    },
  };
}

function UpdateEntry({ update }: { update: WorkUpdate }) {
  return (
    <li id={updateAnchor(update)} className="scroll-mt-20 border-l-2 border-border/60 pl-4">
      <p className="text-xs text-muted-foreground">
        <time dateTime={update.date}>{formatUpdateDate(update.date)}</time>
        {update.version && <span> · 버전 {update.version}</span>}
      </p>
      <h3 className="mt-1 font-semibold text-foreground">{update.title}</h3>
      <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
        {update.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  );
}

export default async function WorkDetailPage({ params }: Props) {
  const found = find((await params).id);
  if (!found) notFound();
  const { page, work } = found;

  const url = `${BASE_URL}/made/${page.id}`;
  const storeLabel = work.platform === "android" ? "Google Play에서 보기" : "바로 열기";
  const posts = await getPosts();
  const related = page.relatedPosts
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p);

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "작품", url: `${BASE_URL}/made` },
    { name: work.name, url },
  ]);

  const latest = page.updates.slice(0, OPEN_COUNT);
  const older = page.updates.slice(OPEN_COUNT);

  const storeButton = (
    <OutboundLink
      href={work.url}
      eventName="made_card_click"
      eventParams={{ tool_id: work.id, tool_name: work.name, source: "product_page" }}
      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
    >
      {storeLabel}
      <ExternalLink className="h-3.5 w-3.5" />
    </OutboundLink>
  );

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="made" />

      <main id="main-content" className="mx-auto max-w-3xl px-5 pb-16">
        <section className="pt-10 pb-8">
          <p className="mb-3 text-xs text-muted-foreground">
            <Link href="/made" className="hover:text-foreground">작품</Link>
            {" · "}
            최근 업데이트 <time dateTime={page.updates[0].date}>{formatUpdateDate(page.updates[0].date)}</time>
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground" style={{ wordBreak: "keep-all" }}>
            {work.name}
          </h1>
          <p className="mb-6 leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>{work.tagline}</p>
          {storeButton}
        </section>

        {/* /_next/image는 이 배포에서 404라 <img>를 직접 쓴다 */}
        <img src={work.image} width={768} height={375} alt={`${work.name} 대표 이미지`} className="mb-10 h-auto w-full rounded-2xl border border-border/40" />

        <section className="mb-12 space-y-4 leading-[1.8] text-foreground/90" style={{ wordBreak: "keep-all" }}>
          {page.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-lg font-bold text-foreground">이런 것을 할 수 있어요</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {page.features.map((f) => (
              <li key={f.title} className="rounded-xl border border-border/50 bg-card p-4">
                <h3 className="mb-1.5 text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {page.screenshots.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-lg font-bold text-foreground">화면</h2>
            <ul className="flex snap-x gap-3 overflow-x-auto pb-2">
              {page.screenshots.map((s) => (
                <li key={s.src} className="w-44 shrink-0 snap-start sm:w-52">
                  <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="h-auto w-full rounded-xl border border-border/40" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="updates" className="mb-12 scroll-mt-20">
          <h2 className="mb-4 text-lg font-bold text-foreground">업데이트 소식</h2>
          <ol className="space-y-6">
            {latest.map((u) => (
              <UpdateEntry key={updateAnchor(u)} update={u} />
            ))}
          </ol>
          {older.length > 0 && (
            <details className="mt-6">
              <summary className="cursor-pointer text-sm font-semibold text-primary">지난 업데이트 {older.length}건 더 보기</summary>
              <ol className="mt-6 space-y-6">
                {older.map((u) => (
                  <UpdateEntry key={updateAnchor(u)} update={u} />
                ))}
              </ol>
            </details>
          )}
        </section>

        {related.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-lg font-bold text-foreground">만든 이야기</h2>
            <ul className="space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/posts/${p.slug}`} className="block rounded-xl border border-border/50 bg-card p-4 transition-colors hover:border-border">
                    <h3 className="text-sm font-semibold text-foreground" style={{ wordBreak: "keep-all" }}>{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>{p.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="rounded-2xl border border-border/50 bg-muted/30 p-5">
          <h2 className="mb-2 text-lg font-bold text-foreground">의견 보내기</h2>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            불편한 점이나 바라는 점이 있으면{" "}
            {work.platform === "android" ? "Google Play 리뷰로 남기거나 " : ""}
            <Link href="/contact" className="text-primary underline underline-offset-2">문의 페이지</Link>로 보내 주세요.
          </p>
          {storeButton}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
