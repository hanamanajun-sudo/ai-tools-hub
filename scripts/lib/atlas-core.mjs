// 도감(/atlas) 데이터 로더 + 검증 — validate-atlas.mjs(PR 검증)와 build-atlas.mjs(빌드)가 같이 쓴다.
// Node 표준 라이브러리만 사용한다(검증 잡이 npm ci 없이 돌 수 있게).
//
// 기준 숫자는 모두 아래 LIMITS 한 곳. 바꾸면 검증 문턱이 바뀐다(코드 담당만 수정).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const ATLAS_DIR = path.join(ROOT, "content", "atlas");
export const PUBLIC_DIR = path.join(ROOT, "public");

export const CATEGORIES = ["angle", "outfit", "lighting", "move", "look"];

export const LIMITS = {
  minCards: 6,
  maxCards: 30,
  descriptionMax: 155,
  volumeTextMin: 4000, // lede + howToUse + 카드 본문(when + tips[].note + body) 합계(글자 수)
  cardTextMin: 300, // 카드 1장의 when + tips[].note + body 합계
  imageMaxBytes: 350 * 1024,
  thumbMaxBytes: 100 * 1024, // 그리드용 축소본(선택). 권장: 폭 640px WebP 40~80KB
  ogMaxBytes: 300 * 1024,
  chips: 3,
  howToUse: 3,
  dupSentenceRun: 3, // 다른 볼륨과 이 개수 이상 연속으로 같은 문장이면 실패
  minSentenceChars: 12, // 이보다 짧은 문장은 중복 판정에서 제외
};

// 예약 slug: /atlas/c/[category] 와 겹치지 않게
const RESERVED_SLUGS = ["c"];

// 얇은 템플릿 글에서 흔한 상투구. 필요하면 늘린다(코드 담당만 수정).
export const BANNED_PHRASES = [
  "에 대해 알아보겠습니다",
  "에 대해 알아보도록 하겠습니다",
  "지금 바로 확인해 보세요",
  "놓치지 마세요",
  "완벽 가이드",
  "꿀팁 대방출",
  "초보자도 쉽게",
  "마지막까지 읽어주세요",
];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FILE_RE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.json$/;
const CARD_ID_RE = /^c-\d{2}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const len = (s) => [...String(s ?? "")].length;
const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const isDate = (v) => typeof v === "string" && DATE_RE.test(v) && !Number.isNaN(Date.parse(v));

export function cardText(card) {
  return [card.when, card.body, ...(card.tips ?? []).map((t) => t?.note)].filter(Boolean).join(" ");
}

export function volumeText(v) {
  return [v.lede, ...(v.howToUse ?? []), ...(v.cards ?? []).map(cardText)].filter(Boolean).join(" ");
}

function sentences(text) {
  return String(text ?? "")
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => len(s) >= LIMITS.minSentenceChars);
}

// ── WebP 헤더에서 실제 가로·세로를 읽는다(선언한 width/height가 거짓이면 CLS가 생김) ──
export function webpSize(buf) {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return null;
  const type = buf.toString("ascii", 12, 16);
  if (type === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (type === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
  }
  if (type === "VP8X") {
    return { width: (buf.readUIntLE(24, 3) + 1), height: (buf.readUIntLE(27, 3) + 1) };
  }
  return null;
}

function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

export function listVolumeFiles() {
  if (!fs.existsSync(ATLAS_DIR)) return [];
  return fs.readdirSync(ATLAS_DIR).filter((f) => f.endsWith(".json")).sort();
}

export function loadVolumes() {
  const errors = [];
  const volumes = [];
  for (const file of listVolumeFiles()) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(ATLAS_DIR, file), "utf8"));
      volumes.push({ file, data });
    } catch (e) {
      errors.push(`${file}: JSON 파싱 실패 — ${e.message}`);
    }
  }
  return { volumes, errors };
}

function checkImage(errs, where, img, { slug, maxBytes, allowJpg = false, requireAlt = true }) {
  if (!img || typeof img !== "object") return errs.push(`${where}: image 객체 없음`);
  const { src, width, height, alt } = img;
  if (!isStr(src)) return errs.push(`${where}: image.src 없음`);
  const prefix = `/images/atlas/${slug}/`;
  if (!src.startsWith(prefix)) errs.push(`${where}: image.src는 ${prefix} 로 시작해야 함 (${src})`);
  if (src.includes("..")) return errs.push(`${where}: image.src에 .. 사용 불가`);
  const ext = path.extname(src).toLowerCase();
  const okExt = allowJpg ? [".webp", ".jpg", ".jpeg"] : [".webp"];
  if (!okExt.includes(ext)) errs.push(`${where}: 확장자는 ${okExt.join("/")} 만 허용 (${src})`);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    errs.push(`${where}: width/height는 양의 정수여야 함`);
  }
  if (requireAlt && !isStr(alt)) errs.push(`${where}: image.alt 누락`);
  const abs = path.join(PUBLIC_DIR, src);
  if (!fs.existsSync(abs)) return errs.push(`${where}: 이미지 파일 없음 — public${src}`);
  const buf = fs.readFileSync(abs);
  if (buf.length > maxBytes) errs.push(`${where}: 이미지 ${Math.round(buf.length / 1024)}KB > ${Math.round(maxBytes / 1024)}KB (${src})`);
  const real = ext === ".webp" ? webpSize(buf) : jpegSize(buf);
  if (!real) errs.push(`${where}: 이미지 헤더를 읽지 못함(손상 또는 형식 불일치) (${src})`);
  else if (Number.isInteger(width) && Number.isInteger(height) && (real.width !== width || real.height !== height)) {
    errs.push(`${where}: 선언 ${width}x${height} ≠ 실제 ${real.width}x${real.height} (${src})`);
  }
}

// 날짜 기준은 한국 시간(KST). CI(UTC)에서도 한국 날짜로 "오늘"을 계산해, 한국 새벽에 쓴 오늘 날짜가
// "미래"로 거부되지 않게 한다.
export function todayKst() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export function validateVolume({ file, data: v }, today = todayKst()) {
  const errs = [];
  const E = (m) => errs.push(`${file}: ${m}`);
  const m = FILE_RE.exec(file);
  if (!m) E("파일명은 YYYY-MM-DD-slug.json 형식이어야 함");

  if (v.schemaVersion !== 1) E("schemaVersion은 1이어야 함");
  if (!isStr(v.slug) || !SLUG_RE.test(v.slug)) E(`slug 형식 오류 (${v.slug})`);
  else {
    if (RESERVED_SLUGS.includes(v.slug)) E(`slug "${v.slug}"는 예약어`);
    if (m && m[2] !== v.slug) E(`파일명의 slug(${m[2]})와 slug 필드(${v.slug})가 다름`);
    if (m && v.publishedAt && m[1] !== v.publishedAt) E(`파일명 날짜(${m[1]})와 publishedAt(${v.publishedAt})이 다름`);
  }
  if (!CATEGORIES.includes(v.category)) E(`category는 ${CATEGORIES.join("|")} 중 하나 (${v.category})`);
  if (!Number.isInteger(v.volume) || v.volume < 1) E("volume은 1 이상의 정수");
  for (const k of ["title", "subtitle", "lede"]) if (!isStr(v[k])) E(`${k} 누락`);
  if (!isStr(v.description)) E("description 누락");
  else if (len(v.description) > LIMITS.descriptionMax) E(`description ${len(v.description)}자 > ${LIMITS.descriptionMax}자`);
  if (!isStr(v.author)) E("author 누락");
  for (const k of ["publishedAt", "updatedAt"]) {
    if (!isDate(v[k])) E(`${k}는 YYYY-MM-DD`);
    else if (v[k] > today) E(`${k}(${v[k]})가 미래 날짜`);
  }
  // lastVerified(선택): 프롬프트를 실제 모델에 다시 넣어 확인한 날. 확인한 적이 없으면 넣지 않는다(화면에도 안 나옴).
  if (v.lastVerified !== undefined) {
    if (!isDate(v.lastVerified)) E("lastVerified는 YYYY-MM-DD (확인한 적이 없으면 필드를 빼세요)");
    else if (v.lastVerified > today) E(`lastVerified(${v.lastVerified})가 미래 날짜`);
    else if (isDate(v.publishedAt) && v.lastVerified < v.publishedAt) E("lastVerified가 publishedAt보다 앞섬");
  }
  if (isDate(v.publishedAt) && isDate(v.updatedAt) && v.updatedAt < v.publishedAt) E("updatedAt이 publishedAt보다 앞섬");

  if (!Array.isArray(v.howToUse) || v.howToUse.length !== LIMITS.howToUse || !v.howToUse.every(isStr)) {
    E(`howToUse는 문장 ${LIMITS.howToUse}개 배열`);
  }
  if (v.enUrl !== undefined && !(isStr(v.enUrl) && /^https:\/\//.test(v.enUrl))) E("enUrl은 https:// 로 시작하는 URL");
  if (v.next !== undefined && !(v.next && isStr(v.next.title) && isStr(v.next.teaser))) E("next는 {title, teaser}");
  if (v.relatedPostSlugs !== undefined && !(Array.isArray(v.relatedPostSlugs) && v.relatedPostSlugs.every(isStr))) E("relatedPostSlugs는 문자열 배열");
  if (v.toolIds !== undefined && !(Array.isArray(v.toolIds) && v.toolIds.every(isStr))) E("toolIds는 문자열 배열");

  const cards = Array.isArray(v.cards) ? v.cards : [];
  if (!Array.isArray(v.cards)) E("cards 배열 없음");
  if (cards.length < LIMITS.minCards) E(`카드 ${cards.length}장 < 최소 ${LIMITS.minCards}장`);
  if (cards.length > LIMITS.maxCards) E(`카드 ${cards.length}장 > 최대 ${LIMITS.maxCards}장`);

  const ids = new Set();
  cards.forEach((c, i) => {
    const w = `${file} cards[${i}]${c?.id ? `(${c.id})` : ""}`;
    const CE = (msg) => errs.push(`${w}: ${msg}`);
    if (!c || typeof c !== "object") return CE("객체가 아님");
    if (!CARD_ID_RE.test(c.id ?? "")) CE(`id는 c-01 형식 (${c.id})`);
    else if (ids.has(c.id)) CE("id 중복");
    else ids.add(c.id);
    for (const k of ["title", "titleEn", "when", "spec"]) if (!isStr(c[k])) CE(`${k} 누락`);
    if (!Array.isArray(c.chips) || c.chips.length !== LIMITS.chips || !c.chips.every(isStr)) CE(`chips는 ${LIMITS.chips}개`);
    if (!isStr(c.prompt)) CE("prompt 누락");
    else if (/\n/.test(c.prompt.trim())) CE("prompt는 한 줄이어야 함(줄바꿈 금지)");
    if (!Array.isArray(c.tips) || c.tips.length < 1 || !c.tips.every((t) => t && isStr(t.model) && isStr(t.note))) {
      CE("tips는 {model, note} 1개 이상");
    }
    if (c.toolIds !== undefined && !(Array.isArray(c.toolIds) && c.toolIds.every(isStr))) CE("toolIds는 문자열 배열");
    const t = len(cardText(c));
    if (t < LIMITS.cardTextMin) CE(`본문 ${t}자 < 최소 ${LIMITS.cardTextMin}자 (when + tips.note + body)`);
    if (isStr(v.slug)) checkImage(errs, w, c.image, { slug: v.slug, maxBytes: LIMITS.imageMaxBytes });
    // thumb(선택): /atlas 그리드용 축소본. 없으면 그리드가 원본 image를 쓴다. alt는 image.alt를 같이 쓴다.
    if (c.thumb !== undefined && isStr(v.slug)) {
      checkImage(errs, `${w} thumb`, c.thumb, { slug: v.slug, maxBytes: LIMITS.thumbMaxBytes, requireAlt: false });
    }
  });

  const total = len(volumeText(v));
  if (total < LIMITS.volumeTextMin) E(`볼륨 본문 ${total}자 < 최소 ${LIMITS.volumeTextMin}자`);

  if (isStr(v.slug)) {
    if (v.ogImage !== undefined) checkImage(errs, `${file} ogImage`, v.ogImage, { slug: v.slug, maxBytes: LIMITS.ogMaxBytes, allowJpg: true });
  }

  const all = [v.title, v.subtitle, v.lede, ...(v.howToUse ?? []), ...cards.map((c) => `${c?.title} ${cardText(c ?? {})}`)].join("\n");
  for (const p of BANNED_PHRASES) if (all.includes(p)) E(`금지 상투구 포함: "${p}"`);

  return errs;
}

// 볼륨 사이 중복: slug·volume 번호·연속 동일 문장
export function validateAcross(items) {
  const errs = [];
  const slugs = new Map();
  const nums = new Map();
  for (const { file, data: v } of items) {
    if (isStr(v.slug)) {
      if (slugs.has(v.slug)) errs.push(`${file}: slug "${v.slug}"가 ${slugs.get(v.slug)}와 중복`);
      else slugs.set(v.slug, file);
    }
    if (Number.isInteger(v.volume)) {
      if (nums.has(v.volume)) errs.push(`${file}: volume ${v.volume}이 ${nums.get(v.volume)}와 중복`);
      else nums.set(v.volume, file);
    }
  }
  // 연속 N문장이 같은 경우만 실패(짧은 공통 문구 한두 개는 허용). 리드·사용법·카드 본문 전체 대상.
  const runs = items.map(({ file, data: v }) => ({ file, sents: sentences(volumeText(v)) }));
  for (let a = 0; a < runs.length; a++) {
    for (let b = a + 1; b < runs.length; b++) {
      const setB = new Map(runs[b].sents.map((s, i) => [s, i]));
      let run = 0;
      let prevJ = -2;
      for (const s of runs[a].sents) {
        const j = setB.get(s);
        if (j !== undefined && j === prevJ + 1) run++;
        else run = j !== undefined ? 1 : 0;
        prevJ = j ?? -2;
        if (run >= LIMITS.dupSentenceRun) {
          errs.push(`${runs[a].file} ↔ ${runs[b].file}: 같은 문장이 ${LIMITS.dupSentenceRun}개 이상 연속으로 겹침 ("${s.slice(0, 30)}…")`);
          break;
        }
      }
    }
  }
  return errs;
}

export function validateAll(today) {
  const { volumes, errors } = loadVolumes();
  const errs = [...errors];
  for (const item of volumes) errs.push(...validateVolume(item, today));
  errs.push(...validateAcross(volumes));
  return { volumes, errors: errs };
}
