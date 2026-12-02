// 도감 검증 — PR/배포 전에 실행. 실패하면 exit 1.
//   node scripts/validate-atlas.mjs
// 검증 항목은 scripts/lib/atlas-core.mjs 참고(스키마, slug·volume 중복, 카드 수, 글자 수, 이미지 존재·용량·
// 실제 크기, alt, 프롬프트 한 줄, 볼륨 간 연속 동일 문장, 금지 상투구). 마지막에 인덱스 생성까지 확인한다.
import { validateAll, LIMITS } from "./lib/atlas-core.mjs";
import { buildAtlas } from "./build-atlas.mjs";

const { volumes, errors } = validateAll();
console.log(`[validate-atlas] 볼륨 ${volumes.length}개 검사 (카드 최소 ${LIMITS.minCards}장, 볼륨 본문 ${LIMITS.volumeTextMin}자, 카드 본문 ${LIMITS.cardTextMin}자)`);

let failed = errors;
if (!errors.length) {
  const r = buildAtlas({ quiet: true });
  if (!r.ok) failed = r.errors;
  else console.log(`[validate-atlas] 인덱스 생성 확인 OK`);
}
if (failed.length) {
  console.error(`[validate-atlas] 실패 ${failed.length}건:`);
  for (const e of failed) console.error(`  - ${e}`);
  process.exit(1);
}
for (const { data: v } of volumes) {
  const imgs = v.cards.length;
  console.log(`  OK  Vol.${String(v.volume).padStart(2, "0")} ${v.slug} — 카드 ${imgs}장`);
}
console.log("[validate-atlas] 통과");
