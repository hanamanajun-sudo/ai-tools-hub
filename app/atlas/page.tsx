import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AtlasVolumeCard } from "@/components/atlas-volume-card";
import { AtlasExplorer } from "@/components/atlas-explorer";
import { getAtlasVolumes, getActiveCategories, getAllCards } from "@/lib/atlas";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";

const BASE_URL = "https://ktoolu.com";

export const metadata: Metadata = {
  title: "프롬프트 도감 — ktoolu",
  description: "AI 영상·이미지를 만들 때 바로 쓰는 사진·촬영 프롬프트 도감. 구도·앵글, 의상, 조명, 카메라 무빙 카드를 생성 이미지와 함께 모아 보고 복사해 쓰세요.",
  alternates: { canonical: `${BASE_URL}/atlas` },
};

// 두 층: 위는 모든 볼륨의 카드를 한눈에 훑는 그리드(탐색용), 아래는 볼륨 목록(테마별 가이드, 학습용).
// 볼륨이 하나도 없으면 404 — 빈 허브를 공개하지 않는다(lib/atlas.ts 주석 참고).
export default async function AtlasHubPage() {
  const volumes = await getAtlasVolumes();
  if (volumes.length === 0) notFound();
  const cards = await getAllCards();
  const categories = getActiveCategories().map((c) => ({ key: c.key, label: c.label }));

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "도감", url: `${BASE_URL}/atlas` },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="atlas" />

      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="pt-10 pb-6">
          <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-foreground">프롬프트 도감</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            사진·촬영 프롬프트를 카드로 모았습니다. 훑어보다 마음에 드는 컷은 바로 복사하고, ♡로 모아 두었다가 다시 꺼내 쓰세요.
            카드를 누르면 언제 쓰는지와 모델별 주의점까지 볼 수 있습니다.
          </p>
        </div>

        <AtlasExplorer cards={cards} categories={categories} />

        <section aria-labelledby="guides" className="mt-16">
          <h2 id="guides" className="mb-1 text-lg font-bold text-foreground">테마별 가이드</h2>
          <p className="mb-5 text-sm text-muted-foreground">볼륨 하나에 한 테마를 처음부터 끝까지 정리했습니다.</p>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {volumes.map((v) => (
              <li key={v.slug}>
                <AtlasVolumeCard v={v} />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
