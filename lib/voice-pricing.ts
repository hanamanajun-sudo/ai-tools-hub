// AI 음성 비교·ElevenLabs 크레딧 계산기(app/voice)가 쓰는 데이터와 계산 함수.
// 수치는 2026-12-24에 각 공식 페이지에서 직접 확인한 값만 적는다. 값이 바뀌면
// VOICE_PRICES_CHECKED_AT과 함께 이 파일을 갱신한다. 추정으로 빈칸을 채우지 않는다.

export const VOICE_PRICES_CHECKED_AT = "2026-12-24";

// ── ElevenLabs 외부 링크 단일 설정 ──────────────────────────────
// 페이지 안의 ElevenLabs 링크는 모두 components/elevenlabs-link.tsx를 거치고
// 주소는 이 상수 하나만 본다.
//   - 승인 전(현재): 일반 공식 링크. 제휴 관계를 주장하지 않는다.
//   - 제휴 승인 후: ELEVENLABS_URL 한 줄을 제휴 링크로 바꾸고,
//     ELEVENLABS_AFFILIATE_DISCLOSURE에 한국어 대가성 고지 문구를 넣는다.
//     → 페이지 안 모든 ElevenLabs 링크 바로 옆(같은 언어)에 고지가 자동으로 붙는다.
export const ELEVENLABS_URL = "https://elevenlabs.io";
export const ELEVENLABS_AFFILIATE_DISCLOSURE: string | null = null;

// 출처 인용용 공식 문서 주소(제휴 링크 전환 대상이 아닌 참고 자료 링크). ElevenLabs 주소는 모두 이 파일에서만 쓴다.
export const ELEVENLABS_PRICING_URL = "https://elevenlabs.io/pricing";
export const ELEVENLABS_MODELS_DOC_URL = "https://elevenlabs.io/docs/overview/models";
export const CLOVA_DUBBING_URL = "https://www.ncloud.com/product/aiService/clovaDubbing";
export const CLOVA_DUBBING_POLICY_URL = "https://guide.ncloud-docs.com/docs/clovadubbing-serviceplan";
export const CLOVA_DUBBING_FREE_HELP_URL = "https://help.naver.com/service/23823/contents/13776?lang=ko&osType=PC";
export const TYPECAST_PRICING_URL = "https://typecast.ai/kr/pricing/";
export const TYPECAST_CREDIT_NOTICE_URL = "https://typecast.ai/kr/learn/typecast-pricing-plan-update-service-2608/";
export const TYPECAST_DOCS_URL = "https://typecast.ai/docs/ko/overview";

export type ElevenLabsPlanId = "free" | "starter" | "creator" | "pro" | "scale" | "business";

export interface ElevenLabsPlan {
  id: ElevenLabsPlanId;
  name: string;
  /** 월간 결제 월 요금(USD) */
  monthlyUsd: number;
  /** 연간 결제 시 월환산 요금(USD). 공식 페이지 표기 그대로 */
  annualMonthlyUsd: number;
  /** 연간 결제 총액(USD) */
  annualTotalUsd: number;
  /** 월 크레딧 */
  credits: number;
  /** 상업적 이용 라이선스 포함 여부 */
  commercialLicense: boolean;
  /** 공식 페이지 표기 기준 주요 포함 기능 */
  features: string[];
}

// ElevenCreative(크리에이터용) 월간 요금. 세금 별도. 연간 결제는 2개월 무료(12개월에 10개월 요금).
export const ELEVENLABS_PLANS: ElevenLabsPlan[] = [
  {
    id: "free",
    name: "Free",
    monthlyUsd: 0,
    annualMonthlyUsd: 0,
    annualTotalUsd: 0,
    credits: 10_000,
    commercialLicense: false,
    features: ["텍스트 음성 변환·STT·효과음·보이스 디자인·뮤직·이미지", "스튜디오 프로젝트 3개", "상업적 이용 라이선스 없음"],
  },
  {
    id: "starter",
    name: "Starter",
    monthlyUsd: 6,
    annualMonthlyUsd: 5,
    annualTotalUsd: 60,
    credits: 30_000,
    commercialLicense: true,
    features: ["Commercial License(상업적 이용)", "Instant Voice Cloning", "뮤직 상업적 이용·더빙 스튜디오", "스튜디오 프로젝트 20개"],
  },
  {
    id: "creator",
    name: "Creator",
    monthlyUsd: 22,
    annualMonthlyUsd: 18.33,
    annualTotalUsd: 220,
    credits: 121_000,
    commercialLicense: true,
    features: ["Starter 전체 포함", "Professional Voice Cloning", "추가 크레딧 구매"],
  },
  {
    id: "pro",
    name: "Pro",
    monthlyUsd: 99,
    annualMonthlyUsd: 82.5,
    annualTotalUsd: 990,
    credits: 600_000,
    commercialLicense: true,
    features: ["Creator 전체 포함", "API 44.1kHz PCM 출력", "192kbps 고음질"],
  },
  {
    id: "scale",
    name: "Scale",
    monthlyUsd: 299,
    annualMonthlyUsd: 249.17,
    annualTotalUsd: 2_990,
    credits: 1_800_000,
    commercialLicense: true,
    features: ["Pro 전체 포함", "커스텀 보이스 슬롯 660개", "Professional Voice Cloning 3개", "서비스 계정 API 키"],
  },
  {
    id: "business",
    name: "Business",
    monthlyUsd: 990,
    annualMonthlyUsd: 825,
    annualTotalUsd: 9_900,
    credits: 6_000_000,
    commercialLicense: true,
    features: ["Scale 전체 포함", "Professional Voice Cloning 10개", "저지연 TTS 최저 5¢/분", "좌석·보이스 확장"],
  },
];

/** 계산기가 추천 후보로 직접 고르는 플랜(Free~Scale). 그 위는 Business→Enterprise 안내 */
export const RECOMMENDABLE_PLAN_IDS: ElevenLabsPlanId[] = ["free", "starter", "creator", "pro", "scale"];

export function getElevenLabsPlan(id: ElevenLabsPlanId): ElevenLabsPlan {
  const plan = ELEVENLABS_PLANS.find((p) => p.id === id);
  if (!plan) throw new Error(`unknown ElevenLabs plan: ${id}`);
  return plan;
}

/** 웹 텍스트 음성 변환: 모든 모델 1크레딧/글자. API는 Turbo·Flash·v3 Conversational 0.5크레딧/글자. */
export const CREDITS_PER_CHAR_WEB = 1;
/** 분 단위 입력 환산: ElevenLabs 요금 페이지 '제공 분량' 기준(10,000크레딧 ≈ 10분) → 1분 ≈ 1,000크레딧 */
export const CREDITS_PER_MINUTE_ESTIMATE = 1_000;

export type VoiceInputMode = "chars" | "minutes";

function toNonNegative(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

/** 편당 예상 크레딧. 글자 수 입력이면 1글자=1크레딧, 분 입력이면 1분=1,000크레딧(공식 환산 기준). */
export function creditsPerVideo(mode: VoiceInputMode, amountPerVideo: number): number {
  const amount = toNonNegative(amountPerVideo);
  if (mode === "chars") return Math.ceil(amount * CREDITS_PER_CHAR_WEB);
  return Math.ceil(amount * CREDITS_PER_MINUTE_ESTIMATE);
}

export interface VoiceEstimate {
  creditsPerVideo: number;
  monthlyCredits: number;
  /** 크레딧을 공식 환산(1분 ≈ 1,000크레딧)으로 분으로 바꾼 값 */
  estimatedMinutes: number;
}

export function estimateVoiceUsage(input: {
  videosPerMonth: number;
  mode: VoiceInputMode;
  amountPerVideo: number;
}): VoiceEstimate {
  const perVideo = creditsPerVideo(input.mode, input.amountPerVideo);
  const videos = Math.floor(toNonNegative(input.videosPerMonth));
  const monthlyCredits = perVideo * videos;
  return {
    creditsPerVideo: perVideo,
    monthlyCredits,
    estimatedMinutes: Math.round((monthlyCredits / CREDITS_PER_MINUTE_ESTIMATE) * 10) / 10,
  };
}

export type RecommendationKind = "standard" | "business" | "enterprise";

export interface VoiceRecommendation {
  plan: ElevenLabsPlan | null;
  kind: RecommendationKind;
  /** 크레딧만 보면 Free로 충분하지만 상업적 이용 라이선스가 없어 Starter 이상을 추천한 경우 */
  freeBlockedByCommercial: boolean;
}

/**
 * 월 필요 크레딧과 상업적 이용 여부로 ElevenLabs 플랜을 고른다.
 * - 상업적 이용(수익화)이면 상업 라이선스가 있는 Starter부터 고른다.
 * - Free~Scale을 넘으면 Business, Business(600만 크레딧)도 넘으면 Enterprise 상담.
 */
export function recommendElevenLabsPlan(monthlyCredits: number, commercial: boolean): VoiceRecommendation {
  const credits = Math.ceil(toNonNegative(monthlyCredits));
  const freeBlockedByCommercial = commercial && credits <= getElevenLabsPlan("free").credits;

  for (const id of RECOMMENDABLE_PLAN_IDS) {
    const plan = getElevenLabsPlan(id);
    if (commercial && !plan.commercialLicense) continue;
    if (plan.credits >= credits) {
      return { plan, kind: "standard", freeBlockedByCommercial };
    }
  }

  const business = getElevenLabsPlan("business");
  if (business.credits >= credits) {
    return { plan: business, kind: "business", freeBlockedByCommercial };
  }
  return { plan: null, kind: "enterprise", freeBlockedByCommercial };
}

/** 월간 결제 12개월 대비 연간 결제 절약액(USD) */
export function annualSavingsUsd(plan: ElevenLabsPlan): number {
  return Math.round((plan.monthlyUsd * 12 - plan.annualTotalUsd) * 100) / 100;
}

export function formatUsd(value: number, opts: { maxFractionDigits?: number } = {}): string {
  const maxFractionDigits = opts.maxFractionDigits ?? 2;
  const hasFraction = Math.abs(value - Math.round(value)) > 0.0001;
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: hasFraction ? Math.min(2, maxFractionDigits) : 0,
    maximumFractionDigits: maxFractionDigits,
  })}`;
}

/** 플랜 요금을 월 1,000크레딧당 달러로 환산(참고용) */
export function usdPer1000Credits(plan: ElevenLabsPlan): number {
  if (plan.credits <= 0) return 0;
  return (plan.monthlyUsd / plan.credits) * 1_000;
}

// ── 언어 지원 (각 도구 공식 문서 기준) ───────────────────────────
export type VoiceLanguageKey = "ko" | "en" | "ja" | "zh" | "es" | "vi" | "fr";

export interface VoiceLanguage {
  key: VoiceLanguageKey;
  label: string;
  elevenlabs: boolean;
  clova: boolean;
  typecast: boolean;
}

// ElevenLabs: v4 90+개 언어, v3 70+개(한국어 포함), Multilingual v2 29개(한국어 포함)
// 클로바더빙 공식 지원 언어: 한국어·영어·일본어·중국어(간체)·대만어·스페인어
// 타입캐스트: 35+개 언어(한국어·영어·일본어·중국어·스페인어·베트남어·프랑스어 포함)
export const VOICE_LANGUAGES: VoiceLanguage[] = [
  { key: "ko", label: "한국어", elevenlabs: true, clova: true, typecast: true },
  { key: "en", label: "영어", elevenlabs: true, clova: true, typecast: true },
  { key: "ja", label: "일본어", elevenlabs: true, clova: true, typecast: true },
  { key: "zh", label: "중국어", elevenlabs: true, clova: true, typecast: true },
  { key: "es", label: "스페인어", elevenlabs: true, clova: true, typecast: true },
  { key: "vi", label: "베트남어", elevenlabs: true, clova: false, typecast: true },
  { key: "fr", label: "프랑스어", elevenlabs: true, clova: false, typecast: true },
];

export function getVoiceLanguage(key: VoiceLanguageKey): VoiceLanguage {
  return VOICE_LANGUAGES.find((l) => l.key === key) ?? VOICE_LANGUAGES[0];
}

// ── 실제 크리에이터 시나리오 3가지 (계산기 프리셋과 같은 값) ─────────
export interface VoiceScenario {
  id: string;
  title: string;
  /** 어떤 상황인지 한두 문장 */
  situation: string;
  /** 카드에 요약해 보여 줄 입력 조건 한 줄 */
  summary: string;
  videosPerMonth: number;
  mode: VoiceInputMode;
  amountPerVideo: number;
  language: VoiceLanguageKey;
  commercial: boolean;
}

export const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: "shorts",
    title: "쇼츠 나레이션",
    situation: "45초 안팎 쇼츠를 매일 한 편씩 올리는 수익화 채널. 짧은 대본이라 무료 한도 안에도 들어오지만, 수익화 채널이라 상업 라이선스가 필요합니다.",
    summary: "월 20편 · 편당 400자 · 한국어 · 수익화 채널",
    videosPerMonth: 20,
    mode: "chars",
    amountPerVideo: 400,
    language: "ko",
    commercial: true,
  },
  {
    id: "youtube-dub",
    title: "유튜브 롱폼 더빙",
    situation: "주 2회 12분 분량 영상을 올리는 채널의 내레이션·더빙. 편당 대본이 길어 월 크레딧이 Creator 구간에 들어갑니다.",
    summary: "월 8편 · 편당 7,000자 · 한국어 · 수익화 채널",
    videosPerMonth: 8,
    mode: "chars",
    amountPerVideo: 7_000,
    language: "ko",
    commercial: true,
  },
  {
    id: "multilang",
    title: "다국어 릴스",
    situation: "같은 소재 8개를 한국어·영어·일본어 3개 언어로 내보내는 경우(월 24편). 언어마다 따로 생성하므로 편수로 셉니다.",
    summary: "월 24편(소재 8개 × 3개 언어) · 편당 450자 · 한국어·영어·일본어 · 수익화 채널",
    videosPerMonth: 24,
    mode: "chars",
    amountPerVideo: 450,
    language: "ko",
    commercial: true,
  },
];
