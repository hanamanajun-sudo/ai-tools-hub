import { atlasIndex, atlasLoaders } from "./generated/atlas-index";
import { atlasCards } from "./generated/atlas-cards";
import type { AtlasCategory, AtlasCardMeta, AtlasVolume, AtlasVolumeMeta } from "./atlas-types";

export type { AtlasCategory, AtlasVolume, AtlasVolumeMeta, AtlasCard, AtlasCardMeta } from "./atlas-types";

// 도감 데이터는 content/atlas/*.json → (빌드 때) lib/generated/ 에서 온다. 외부 호출 없음.
// 볼륨이 0개면 /atlas 경로는 404가 되고 메뉴·사이트맵에도 나타나지 않는다.

export const ATLAS_CATEGORIES: { key: AtlasCategory; label: string; desc: string }[] = [
  { key: "angle", label: "구도·앵글", desc: "로우앵글·하이앵글·클로즈업처럼 카메라 위치와 화각을 정하는 프롬프트" },
  { key: "outfit", label: "의상·스타일", desc: "트렌치·레더 모토·데님 같은 의상과 스타일링을 지정하는 프롬프트" },
  { key: "lighting", label: "조명·색감", desc: "골든아워·네온·림라이트처럼 빛과 색을 만드는 프롬프트" },
  { key: "move", label: "카메라 무빙", desc: "달리인·오빗·핸드헬드처럼 영상의 카메라 움직임을 지정하는 프롬프트" },
  { key: "look", label: "화풍", desc: "시네마틱·필름 그레인·모던 애니처럼 영상·이미지의 질감을 정하는 프롬프트" },
];

export function getCategoryMeta(key: string) {
  return ATLAS_CATEGORIES.find((c) => c.key === key);
}

export async function getAtlasVolumes(): Promise<AtlasVolumeMeta[]> {
  return atlasIndex;
}

export async function getAllCards(): Promise<AtlasCardMeta[]> {
  return atlasCards;
}

export async function getVolumesByCategory(category: string): Promise<AtlasVolumeMeta[]> {
  return atlasIndex.filter((v) => v.category === category);
}

export async function getVolume(slug: string): Promise<AtlasVolume | null> {
  const load = Object.prototype.hasOwnProperty.call(atlasLoaders, slug) ? atlasLoaders[slug] : undefined;
  return load ? load() : null;
}

/** 볼륨이 있는 카테고리만 */
export function getActiveCategories() {
  return ATLAS_CATEGORIES.filter((c) => atlasIndex.some((v) => v.category === c.key));
}

export function volumeLabel(v: { volume: number }) {
  return `Vol.${String(v.volume).padStart(2, "0")}`;
}
