// content/atlas/*.json → lib/generated/atlas-*.ts (빌드 전에 실행: dev / build / build:worker가 자동 호출)
//
// 먼저 validateAll()로 검증하고, 실패하면 exit 1 — 잘못된 데이터가 배포되지 않게 빌드를 막는다.
// 볼륨이 0개여도 정상(빈 인덱스를 만들고, 도감 메뉴·페이지는 볼륨이 생길 때까지 나타나지 않는다).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT, validateAll } from "./lib/atlas-core.mjs";

const outDir = path.join(ROOT, "lib", "generated");
const volDir = path.join(outDir, "atlas-volumes");

// 카드 요약: "언제 쓰나"의 첫 문장(최대 70자)
function firstSentence(text) {
  const s = String(text ?? "").split(/(?<=[.!?。])\s/)[0].trim();
  return [...s].length > 70 ? [...s].slice(0, 69).join("") + "…" : s;
}

export function buildAtlas({ quiet = false } = {}) {
  const { volumes, errors } = validateAll();
  if (errors.length) return { ok: false, errors };

  fs.mkdirSync(volDir, { recursive: true });
  for (const f of fs.readdirSync(volDir)) fs.rmSync(path.join(volDir, f));

  const sorted = volumes
    .map((x) => x.data)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.volume - a.volume);

  for (const v of sorted) {
    // JSON 리터럴은 타입이 넓게 잡혀(schemaVersion: number 등) AtlasVolume과 안 맞으므로 단언한다.
    // 모양은 validate-atlas가 보증한다.
    fs.writeFileSync(
      path.join(volDir, `${v.slug}.ts`),
      `import type { AtlasVolume } from "../../atlas-types";\n\nexport default ${JSON.stringify(v)} as unknown as AtlasVolume;\n`
    );
  }

  const metas = sorted.map((v) => ({
    slug: v.slug,
    category: v.category,
    volume: v.volume,
    title: v.title,
    subtitle: v.subtitle,
    description: v.description,
    publishedAt: v.publishedAt,
    updatedAt: v.updatedAt,
    lastVerified: v.lastVerified ?? null,
    cardCount: v.cards.length,
    cover: v.cards[0].image,
    ogImage: v.ogImage ?? null,
    enUrl: v.enUrl ?? null,
  }));
  const loaders = sorted
    .map((v) => `  ${JSON.stringify(v.slug)}: () => import("./atlas-volumes/${v.slug}").then((m) => m.default),`)
    .join("\n");

  fs.writeFileSync(
    path.join(outDir, "atlas-index.ts"),
    `// 자동 생성 파일 — 직접 고치지 마세요. content/atlas/*.json을 고치고 scripts/build-atlas.mjs 실행.\n` +
      `import type { AtlasVolume, AtlasVolumeMeta } from "../atlas-types";\n\n` +
      `export const atlasIndex: AtlasVolumeMeta[] = ${JSON.stringify(metas, null, 2)};\n\n` +
      `export const atlasLoaders: Record<string, () => Promise<AtlasVolume>> = {\n${loaders}\n};\n`
  );
  // /atlas 그리드용 카드 인덱스(카드 단위 메타). 정렬은 화면에서 한다.
  const cardMetas = sorted.flatMap((v) =>
    v.cards.map((c, i) => ({
      key: `${v.slug}#${c.id}`,
      volumeSlug: v.slug,
      volume: v.volume,
      volumeTitle: v.title,
      category: v.category,
      publishedAt: v.publishedAt,
      order: i + 1,
      id: c.id,
      title: c.title,
      titleEn: c.titleEn,
      summary: firstSentence(c.when),
      prompt: c.prompt,
      image: c.thumb ? { ...c.thumb, alt: c.image.alt } : c.image,
    }))
  );
  fs.writeFileSync(
    path.join(outDir, "atlas-cards.ts"),
    `// 자동 생성 파일 — 직접 고치지 마세요.
import type { AtlasCardMeta } from "../atlas-types";

export const atlasCards: AtlasCardMeta[] = ${JSON.stringify(cardMetas, null, 1)};
`
  );
  fs.writeFileSync(path.join(outDir, "atlas-count.ts"), `// 자동 생성 파일\nexport const ATLAS_COUNT = ${sorted.length};\n`);

  if (!quiet) console.log(`[build-atlas] 볼륨 ${sorted.length}개, 카드 ${sorted.reduce((n, v) => n + v.cards.length, 0)}장 생성`);
  return { ok: true, volumes: sorted.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = buildAtlas();
  if (!r.ok) {
    console.error(`[build-atlas] 검증 실패 ${r.errors.length}건:`);
    for (const e of r.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
}
