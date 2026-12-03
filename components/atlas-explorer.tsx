"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Shuffle } from "lucide-react";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import type { AtlasCardMeta } from "@/lib/atlas-types";

// /atlas 메인의 카드 도감 그리드: 카테고리 탭 · 총 개수 · 정렬 · 랜덤 하나 · 즐겨찾기(이 브라우저에만 저장).
// 카드 단독 URL은 만들지 않는다 — 카드를 누르면 볼륨 페이지의 앵커(#c-01)로 간다.

const FAV_KEY = "ktoolu-atlas-favs";

function readFavs(): Set<string> {
  try {
    const raw = window.localStorage.getItem(FAV_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

function writeFavs(favs: Set<string>) {
  try {
    window.localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
  } catch {
    // 저장이 막힌 브라우저(시크릿 창 등)에서는 이번 방문 동안만 유지
  }
}

type Tab = "all" | "fav" | string;
type Sort = "new" | "volume";

export function AtlasExplorer({
  cards,
  categories,
}: {
  cards: AtlasCardMeta[];
  categories: { key: string; label: string }[];
}) {
  const [tab, setTab] = useState<Tab>("all");
  const [sort, setSort] = useState<Sort>("new");
  const [favs, setFavs] = useState<Set<string>>(new Set());

  useEffect(() => {
    setFavs(readFavs());
  }, []);

  const labelOf = useMemo(() => Object.fromEntries(categories.map((c) => [c.key, c.label])), [categories]);

  const visible = useMemo(() => {
    const list = cards.filter((c) => (tab === "all" ? true : tab === "fav" ? favs.has(c.key) : c.category === tab));
    return [...list].sort((a, b) =>
      sort === "volume"
        ? a.volume - b.volume || a.order - b.order
        : b.publishedAt.localeCompare(a.publishedAt) || b.volume - a.volume || a.order - b.order
    );
  }, [cards, tab, sort, favs]);

  function toggleFav(key: string) {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      writeFavs(next);
      return next;
    });
  }

  function pickRandom() {
    const pool = visible.length > 0 ? visible : cards;
    if (pool.length === 0) return;
    const c = pool[Math.floor(Math.random() * pool.length)];
    window.location.assign(`/atlas/${c.volumeSlug}#${c.id}`);
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: "전체" },
    ...categories.map((c) => ({ key: c.key, label: c.label })),
    { key: "fav", label: "즐겨찾기" },
  ];

  return (
    <section aria-label="카드 도감">
      {/* 카테고리 탭 */}
      <div role="tablist" aria-label="카테고리" className="mb-4 flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              tab === t.key ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
            }`}
          >
            {t.key === "fav" && <Heart className="mr-1 inline h-3.5 w-3.5 -translate-y-px" />}
            {t.label}
          </button>
        ))}
      </div>

      {/* 개수 · 정렬 · 랜덤 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {tab === "all" ? "전체" : tabs.find((t) => t.key === tab)?.label} <b className="text-foreground">{visible.length}</b>장
        </p>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="atlas-sort">정렬</label>
          <select
            id="atlas-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm text-foreground"
          >
            <option value="new">최신순</option>
            <option value="volume">볼륨순</option>
          </select>
          <button
            type="button"
            onClick={pickRandom}
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-rose-600"
          >
            <Shuffle className="h-4 w-4" />
            랜덤 하나
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          {tab === "fav" ? "아직 즐겨찾기한 카드가 없어요. 카드의 ♡를 눌러 모아 보세요. (이 브라우저에만 저장됩니다)" : "이 카테고리에는 아직 카드가 없어요."}
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {visible.map((c) => {
            const fav = favs.has(c.key);
            return (
              <li key={c.key} className="relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card">
                <Link href={`/atlas/${c.volumeSlug}#${c.id}`} className="group flex flex-1 flex-col">
                  <div className="overflow-hidden bg-muted/30" style={{ aspectRatio: `${c.image.width} / ${c.image.height}` }}>
                    <img
                      src={c.image.src}
                      width={c.image.width}
                      height={c.image.height}
                      alt={c.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="mb-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-primary">
                      {String(c.order).padStart(2, "0")} · {labelOf[c.category] ?? c.category}
                    </p>
                    <h3 className="text-sm font-bold leading-snug text-foreground group-hover:text-primary" style={{ wordBreak: "keep-all" }}>
                      {c.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                      {c.summary}
                    </p>
                  </div>
                </Link>
                <div className="flex items-center justify-between gap-2 border-t border-border/40 px-3 py-2">
                  <CopyPromptButton text={c.prompt} compact />
                  <button
                    type="button"
                    onClick={() => toggleFav(c.key)}
                    aria-pressed={fav}
                    aria-label={fav ? `${c.title} 즐겨찾기 해제` : `${c.title} 즐겨찾기`}
                    className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-rose-500"
                  >
                    <Heart className={`h-4 w-4 ${fav ? "fill-rose-500 text-rose-500" : ""}`} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
