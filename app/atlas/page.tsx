import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AtlasVolumeCard } from "@/components/atlas-volume-card";
import { getAtlasVolumes, getActiveCategories } from "@/lib/atlas";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";

const BASE_URL = "https://ktoolu.com";

export const metadata: Metadata = {
  title: "프롬프트 도감 — ktoolu",
  description: "AI 영상·이미지를 만들 때 바로 쓰는 프롬프트 도감. 구도·앵글, 의상, 조명, 카메라 무빙을 실제 생성 결과와 함께 정리했습니다.",
  alternates: { canonical: `${BASE_URL}/atlas` },
};

// 볼륨이 하나도 없으면 404 — 빈 허브를 공개하지 않는다(lib/atlas.ts 주석 참고).
export default async function AtlasHubPage() {
  const volumes = await getAtlasVolumes();
  if (volumes.length === 0) notFound();
  const categories = getActiveCategories();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "도감", url: `${BASE_URL}/atlas` },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="atlas" />

      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="pt-10 pb-8">
          <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-foreground">프롬프트 도감</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            AI로 영상·이미지를 만들 때 바로 복사해 쓰는 프롬프트를 볼륨별로 정리합니다. 카드마다 실제로 생성한 결과 이미지,
            언제 쓰는지, 모델별 팁을 붙였습니다.
          </p>
        </div>

        {categories.length > 1 && (
          <nav aria-label="카테고리" className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.key}
                href={`/atlas/c/${c.key}`}
                className="rounded-full bg-secondary/50 px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary"
              >
                {c.label}
              </Link>
            ))}
          </nav>
        )}

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {volumes.map((v, i) => (
            <li key={v.slug}>
              <AtlasVolumeCard v={v} priority={i < 2} />
            </li>
          ))}
        </ul>
      </main>

      <SiteFooter />
    </div>
  );
}
