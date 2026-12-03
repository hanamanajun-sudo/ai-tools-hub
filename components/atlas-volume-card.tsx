import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategoryMeta, volumeLabel, type AtlasVolumeMeta } from "@/lib/atlas";

// 허브·카테고리·볼륨 하단(관련 볼륨)에서 같이 쓰는 볼륨 카드
export function AtlasVolumeCard({ v, priority = false }: { v: AtlasVolumeMeta; priority?: boolean }) {
  const cat = getCategoryMeta(v.category);
  return (
    <Link
      href={`/atlas/${v.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border/50 bg-card transition-colors hover:border-primary/40"
    >
      <div className="overflow-hidden bg-muted/30" style={{ aspectRatio: `${v.cover.width} / ${v.cover.height}` }}>
        <img
          src={v.cover.src}
          width={v.cover.width}
          height={v.cover.height}
          alt={v.cover.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5">
        <p className="mb-2 font-mono text-xs font-semibold tracking-wide text-primary">
          {volumeLabel(v)} · {cat?.label ?? v.category}
        </p>
        <h3 className="text-lg font-bold leading-snug text-foreground" style={{ wordBreak: "keep-all" }}>
          {v.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
          {v.subtitle}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>카드 {v.cardCount}장{v.lastVerified ? ` · 검증 ${v.lastVerified}` : ` · ${v.updatedAt}`}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground group-hover:text-primary">
            보기 <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
