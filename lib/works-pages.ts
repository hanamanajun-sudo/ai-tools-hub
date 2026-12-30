import { workPages } from "./generated/works-pages";
import type { WorkPage, WorkUpdate } from "./works-pages-types";

export type { WorkPage, WorkUpdate } from "./works-pages-types";

// 제품 페이지(/made/<id>)는 content/works/<id>.json이 있는 제품만 생긴다.
export function getWorkPage(id: string): WorkPage | undefined {
  return workPages.find((p) => p.id === id);
}

export function getWorkPages(): WorkPage[] {
  return workPages;
}

export function formatUpdateDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return d ? `${y}년 ${m}월 ${d}일` : `${y}년 ${m}월`;
}

export function updateAnchor(u: WorkUpdate) {
  return u.version ? `v${u.version.replace(/\./g, "-")}` : u.date;
}
