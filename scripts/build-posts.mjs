// content/posts/*.html → lib/generated/ (빌드 전에 실행: dev / build:worker가 자동 호출)
//
// 글은 저장소의 content/posts/<slug>.html 파일이다. 맨 위 --- 블록이 메타데이터,
// 그 아래가 본문 HTML. Workers 런타임에는 fs가 없으므로, 여기서 TS 모듈로 미리 만들어
// 번들에 넣는다. (목록용 메타는 index 한 파일, 본문은 글마다 한 파일로 쪼개 동적 import)
//
// 메타 키: title, description, category, tags(JSON 배열), publishedAt(YYYY-MM-DD),
//          cover(경로 또는 ""), noIndex(true/false). 값은 JSON 문자열이거나 맨 값.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "content", "posts");
const outDir = path.join(root, "lib", "generated");
const bodyDir = path.join(outDir, "post-bodies");

function parseValue(raw) {
  const v = raw.trim();
  try { return JSON.parse(v); } catch { return v; }
}

function parsePost(file) {
  const slug = path.basename(file, ".html");
  const text = fs.readFileSync(path.join(srcDir, file), "utf8").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: 맨 위에 --- 메타 블록이 없습니다`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    meta[line.slice(0, i).trim()] = parseValue(line.slice(i + 1));
  }
  for (const k of ["title", "publishedAt"]) {
    if (!meta[k]) throw new Error(`${file}: ${k} 누락`);
  }
  if (!/^\d{4}-\d{2}-\d{2}/.test(String(meta.publishedAt))) throw new Error(`${file}: publishedAt 형식 오류`);
  return {
    slug,
    title: String(meta.title),
    description: String(meta.description ?? ""),
    category: String(meta.category ?? ""),
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    publishedAt: String(meta.publishedAt),
    cover: meta.cover ? String(meta.cover) : null,
    noIndex: meta.noIndex === true,
    body: m[2].trim(),
  };
}

const files = fs.existsSync(srcDir) ? fs.readdirSync(srcDir).filter((f) => f.endsWith(".html")) : [];
const posts = files.map(parsePost).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));

// outDir 전체를 지우지 않는다 — 도감(build-atlas.mjs)도 lib/generated/를 쓴다.
fs.rmSync(bodyDir, { recursive: true, force: true });
fs.mkdirSync(bodyDir, { recursive: true });

for (const p of posts) {
  fs.writeFileSync(path.join(bodyDir, `${p.slug}.ts`), `export default ${JSON.stringify(p.body)};\n`);
}

const index = posts.map(({ body, ...meta }) => meta);
const loaders = posts
  .map((p) => `  ${JSON.stringify(p.slug)}: () => import("./post-bodies/${p.slug}").then((m) => m.default),`)
  .join("\n");

fs.writeFileSync(
  path.join(outDir, "posts-index.ts"),
  `// 자동 생성 파일 — 직접 고치지 마세요. content/posts/*.html을 고치고 scripts/build-posts.mjs 실행.\n` +
    `export type PostMeta = {\n  slug: string;\n  title: string;\n  description: string;\n  category: string;\n  tags: string[];\n  publishedAt: string;\n  cover: string | null;\n  noIndex: boolean;\n};\n\n` +
    `export const postsIndex: PostMeta[] = ${JSON.stringify(index, null, 2)};\n\n` +
    `export const postBodyLoaders: Record<string, () => Promise<string>> = {\n${loaders}\n};\n`
);

console.log(`[build-posts] ${posts.length}편 생성`);
