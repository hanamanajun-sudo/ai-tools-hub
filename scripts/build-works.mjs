// content/works/<id>.json → lib/generated/works-pages.ts (빌드 전에 실행).
// 파일이 있는 제품만 /made/<id> 페이지가 생긴다. 규칙은 docs/plan-product-pages.md.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "content", "works");
const outDir = path.join(root, "lib", "generated");

const worksSource = fs.readFileSync(path.join(root, "lib", "works.ts"), "utf8");
const liveBlock = worksSource.slice(worksSource.indexOf("LIVE_WORKS"), worksSource.indexOf("MAKING_WORKS: MakingWork"));
const liveIds = new Set([...liveBlock.matchAll(/\bid: "([^"]+)"/g)].map((m) => m[1]));

const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); // KST/JST
const errors = [];
const pages = [];

const files = fs.existsSync(srcDir) ? fs.readdirSync(srcDir).filter((f) => f.endsWith(".json")) : [];
for (const file of files) {
  const fail = (msg) => errors.push(`${file}: ${msg}`);
  let page;
  try {
    page = JSON.parse(fs.readFileSync(path.join(srcDir, file), "utf8"));
  } catch (e) {
    fail(`JSON 오류 ${e.message}`);
    continue;
  }
  if (page.id !== path.basename(file, ".json")) fail("id와 파일 이름이 다름");
  if (!liveIds.has(page.id)) fail(`lib/works.ts의 LIVE_WORKS에 없는 id: ${page.id}`);
  for (const k of ["title", "description"]) if (!page[k]) fail(`${k} 누락`);
  for (const k of ["intro", "features", "screenshots", "relatedPosts", "updates"]) if (!Array.isArray(page[k])) fail(`${k}는 배열이어야 함`);
  if (errors.length) continue;

  if (page.updates.length === 0) fail("updates가 비어 있음");
  const versions = new Set();
  let prev = "9999-99-99";
  for (const u of page.updates) {
    const label = u.version ?? u.date;
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(u.date ?? "")) fail(`${label}: 날짜 형식 오류`);
    else {
      if (u.date > today) fail(`${label}: 미래 날짜`);
      if (u.date > prev) fail(`${label}: 최신순이 아님`);
      prev = u.date;
    }
    if (versions.has(label)) fail(`${label}: 버전(또는 날짜) 중복`);
    versions.add(label);
    if (!u.title || !Array.isArray(u.items) || u.items.length === 0) fail(`${label}: title/items 누락`);
  }
  for (const s of page.screenshots) {
    if (!fs.existsSync(path.join(root, "public", s.src))) fail(`이미지 없음: ${s.src}`);
  }
  for (const slug of page.relatedPosts) {
    if (!fs.existsSync(path.join(root, "content", "posts", `${slug}.html`))) fail(`관련 글 없음: ${slug}`);
  }
  const text = [...page.intro, ...page.features.flatMap((f) => [f.title, f.body])].join("").replace(/\s/g, "");
  if (text.length < 500) fail(`소개+특징이 500자 미만(${text.length}자)`);
  pages.push(page);
}

if (errors.length) {
  console.error(`[build-works] 검증 실패 ${errors.length}건:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "works-pages.ts"),
  `// 자동 생성 파일 — 직접 고치지 마세요. content/works/*.json을 고치고 scripts/build-works.mjs 실행.\n` +
    `import type { WorkPage } from "../works-pages-types";\n\n` +
    `export const workPages: WorkPage[] = ${JSON.stringify(pages, null, 1)};\n`
);
console.log(`[build-works] 제품 페이지 ${pages.length}개 생성`);
