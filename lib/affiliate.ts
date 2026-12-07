// 도감 "관련 도구" 블록의 도구 정보. 카드·볼륨 JSON에는 toolId만 쓰고 URL은 여기서만 관리한다.
//   reviewHref   — 내부 리뷰/글 링크(우선 노출)
//   affiliateUrl — 제휴 링크. 승인·조건 확정 전에는 비워 둔다(절대 추측해서 넣지 말 것)
// reviewHref·affiliateUrl이 둘 다 없는 도구는 화면에 나오지 않는다.
export type AtlasTool = { name: string; reviewHref?: string; affiliateUrl?: string };

export const ATLAS_TOOLS: Record<string, AtlasTool> = {
  pixverse: { name: "PixVerse" },
  runway: { name: "Runway" },
  kling: { name: "Kling" },
  midjourney: { name: "Midjourney" },
  magnific: { name: "Magnific", affiliateUrl: "https://referral.magnific.com/mzbamp8J" },
};

// 제휴 링크가 하나라도 화면에 나가면 볼륨 하단에 상시 노출(표시광고법: 대가 관계 고지)
export const AFFILIATE_DISCLOSURE = "이 페이지의 일부 링크는 제휴 링크이며, 구매·가입 시 ktoolu가 수수료를 받을 수 있습니다. 가격은 달라지지 않습니다.";

export function resolveTools(toolIds: string[] = []) {
  return toolIds
    .map((id) => ({ id, tool: ATLAS_TOOLS[id] }))
    .filter((x): x is { id: string; tool: AtlasTool } => !!x.tool && !!(x.tool.reviewHref || x.tool.affiliateUrl));
}
