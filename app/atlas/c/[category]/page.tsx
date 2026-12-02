import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AtlasVolumeCard } from "@/components/atlas-volume-card";
import { getActiveCategories, getCategoryMeta, getVolumesByCategory } from "@/lib/atlas";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";

const BASE_URL = "https://ktoolu.com";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getActiveCategories().map((c) => ({ category: c.key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return {};
  return {
    title: `${meta.label} 프롬프트 도감 — ktoolu`,
    description: meta.desc,
    alternates: { canonical: `${BASE_URL}/atlas/c/${meta.key}` },
  };
}

export default async function AtlasCategoryPage({ params }: Props) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  const volumes = meta ? await getVolumesByCategory(meta.key) : [];
  if (!meta || volumes.length === 0) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "도감", url: `${BASE_URL}/atlas` },
    { name: meta.label, url: `${BASE_URL}/atlas/c/${meta.key}` },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="atlas" />

      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="pt-10 pb-8">
          <p className="mb-2 text-sm">
            <Link href="/atlas" className="text-muted-foreground hover:text-foreground">
              ← 프롬프트 도감
            </Link>
          </p>
          <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-foreground">{meta.label}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            {meta.desc}
          </p>
        </div>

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
