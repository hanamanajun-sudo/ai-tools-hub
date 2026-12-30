import Link from "next/link";
import { Bell, ExternalLink } from "lucide-react";
import { OutboundLink } from "@/components/outbound-link";
import type { MakingWork, Work } from "@/lib/works";
import { getWorkPage } from "@/lib/works-pages";

const PLATFORM_LABEL: Record<Work["platform"], string> = {
  web: "웹",
  android: "Android 앱",
};

function openLabel(work: Work) {
  return work.platform === "android" ? "Google Play" : "바로 열기";
}

function platformLabel(work: Work) {
  if (work.kind === "game") return work.platform === "android" ? "Android 게임" : "게임";
  return PLATFORM_LABEL[work.platform];
}

/** 운영 중인 작품 카드 — 누르면 작품(서브도메인·스토어)으로 바로 이동 */
export function WorkCard({ work, source }: { work: Work; source: string }) {
  const hasPage = !!getWorkPage(work.id);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-md">
    <OutboundLink
      href={work.url}
      eventName="made_card_click"
      eventParams={{ tool_id: work.id, tool_name: work.name, source }}
      className="flex flex-1 flex-col"
    >
      <div className="overflow-hidden border-b border-border/50 bg-muted/30" style={{ aspectRatio: "768 / 375" }}>
        {/* /_next/image는 이 배포에서 404라 <img>를 직접 쓴다 */}
        <img
          src={work.image}
          width={768}
          height={375}
          alt={`${work.name} 화면`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 pb-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            운영 중
          </span>
          <span className="rounded-full bg-secondary/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            {platformLabel(work)}
          </span>
        </div>
        <h3 className="mb-1.5 font-semibold text-foreground transition-colors group-hover:text-primary">{work.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
          {work.tagline}
        </p>
      </div>
    </OutboundLink>
      {/* 스토어(채운 버튼)와 업데이트 소식(테두리 버튼)은 모양으로 구분한다 */}
      <div className="flex gap-2 px-5 pb-5">
        <OutboundLink
          href={work.url}
          eventName="made_card_click"
          eventParams={{ tool_id: work.id, tool_name: work.name, source }}
          className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {openLabel(work)}
          <ExternalLink className="h-3.5 w-3.5" />
        </OutboundLink>
        {hasPage && (
          <Link
            href={`/made/${work.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-primary/40 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            <Bell className="h-3.5 w-3.5" />
            업데이트 소식
          </Link>
        )}
      </div>
    </div>
  );
}

/** 만드는 중 카드 — 링크 없음(미리보기 주소 비공개) */
export function MakingCard({ work }: { work: MakingWork }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-dashed border-border/60 bg-muted/20 p-5">
      <span className="mb-3 w-fit rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
        만드는 중
      </span>
      <h3 className="mb-1.5 font-semibold text-foreground">{work.name}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
        {work.tagline}
      </p>
    </div>
  );
}
