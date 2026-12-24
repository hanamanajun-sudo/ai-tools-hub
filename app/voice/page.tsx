import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Languages,
  ShieldCheck,
  Smartphone,
  Table2,
  Youtube,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VoiceCreditCalculator } from "@/components/voice-credit-calculator";
import { ElevenLabsLink } from "@/components/elevenlabs-link";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/breadcrumb";
import {
  CLOVA_DUBBING_FREE_HELP_URL,
  CLOVA_DUBBING_POLICY_URL,
  CLOVA_DUBBING_URL,
  ELEVENLABS_MODELS_DOC_URL,
  ELEVENLABS_PLANS,
  ELEVENLABS_PRICING_URL,
  TYPECAST_CREDIT_NOTICE_URL,
  TYPECAST_DOCS_URL,
  TYPECAST_PRICING_URL,
  VOICE_PRICES_CHECKED_AT,
  VOICE_SCENARIOS,
  annualSavingsUsd,
  estimateVoiceUsage,
  formatUsd,
  recommendElevenLabsPlan,
} from "@/lib/voice-pricing";

const BASE_URL = "https://ktoolu.com";
const PATH = "/voice";

export const metadata: Metadata = {
  title: "AI 음성 비교·ElevenLabs 크레딧 계산기 (클로바더빙·타입캐스트 포함) — ktoolu",
  description:
    "월 제작량을 넣으면 ElevenLabs 크레딧과 추천 플랜(Free·Starter·Creator·Pro·Scale)의 월간·연간 비용을 계산합니다. 클로바더빙·타입캐스트의 요금·무료 한도·상업적 이용 조건을 2026-12-24 공식 페이지 기준으로 비교했습니다.",
  alternates: { canonical: `${BASE_URL}${PATH}` },
  keywords: [
    "ElevenLabs 요금",
    "일레븐랩스 가격",
    "ElevenLabs 크레딧 계산기",
    "AI 음성 비교",
    "클로바더빙 요금",
    "타입캐스트 가격",
    "AI 더빙 비교",
    "TTS 요금",
  ],
  openGraph: {
    title: "AI 음성 비교·ElevenLabs 크레딧 계산기 — ktoolu",
    description:
      "월 제작량으로 ElevenLabs 크레딧과 추천 플랜의 월간·연간 비용을 계산하고, 클로바더빙·타입캐스트와 나란히 비교합니다. 공식 요금 확인일 2026-12-24.",
    type: "website",
    siteName: "ktoolu",
    locale: "ko_KR",
    url: `${BASE_URL}${PATH}`,
  },
  twitter: {
    card: "summary",
    title: "AI 음성 비교·ElevenLabs 크레딧 계산기 — ktoolu",
    description: "월 제작량으로 ElevenLabs 크레딧·추천 플랜을 계산하고 클로바더빙·타입캐스트와 비교합니다.",
  },
};

// 아래 비교표는 2026-12-24에 각 공식 페이지에서 직접 확인한 내용만 옮겼다.
// 공식 페이지에 없는 항목은 추정하지 않고 "미확인"으로 둔다.
const COMPARE_ROWS: { label: string; elevenlabs: string; clova: string; typecast: string }[] = [
  {
    label: "운영·결제",
    elevenlabs: "ElevenLabs(미국) · USD 결제, 세금 별도",
    clova: "NAVER(무료) / NAVER Cloud Platform(유료) · KRW 결제, 세금 별도",
    typecast: "Neosapience · KRW 결제",
  },
  {
    label: "무료 플랜",
    elevenlabs: "Free $0 · 월 10,000크레딧 · 스튜디오 프로젝트 3개 · 상업적 이용 라이선스 없음",
    clova: "무료 · 월 15,000자, 다운로드 월 20회, 프로젝트 5개(누적) · 출처 표기 필수",
    typecast: "무료 · 최초 3,000크레딧(약 5분, 1회) · 체험 보이스만 · 16kHz · 프로젝트 3개 · 출처 표기 필수",
  },
  {
    label: "유료 시작가",
    elevenlabs: "Starter $6/월 (연간 결제 시 $5/월, 연 $60)",
    clova: "Standard 19,900원/월",
    typecast: "Basic 9,900원/월 (연간 106,800원)",
  },
  {
    label: "월 제공량·상위 플랜",
    elevenlabs: "Starter 30,000 → Creator 121,000 → Pro 600,000 → Scale 1,800,000 → Business 6,000,000크레딧",
    clova: "Standard 30,000자 → Premium 180,000자 (다운로드 월 40회 → 150회)",
    typecast: "Basic 30,000 → Plus 40,000 → Pro 75,000 → Business 200,000크레딧 (약 60분 → 410분)",
  },
  {
    label: "과금 방식",
    elevenlabs: "TTS 웹 1크레딧/글자(모든 모델) · 분 단위 환산 1분 ≈ 1,000크레딧 · 크레딧 소진 시 상위 플랜·추가 크레딧",
    clova: "월 글자 수·다운로드 횟수 초과 시 추가 요금(Standard 글자당 1원·다운로드당 500원, Premium 0.8원·400원)",
    typecast: "다운로드 시 1글자 = 1크레딧(공백·기호 포함, 2026-08-01 개편) · 생성·미리듣기는 무제한 무료 · 미사용 크레딧 이월 없음",
  },
  {
    label: "크레딧 이월",
    elevenlabs: "유료 플랜은 미사용 크레딧 최대 2개월 이월(잔액 상한 3배) · Free는 이월 없음",
    clova: "미확인 (월 단위 제공량, 공식 안내 없음)",
    typecast: "이월 없음 (요금제 개편 공지: 매월 결제일 충전, 미사용 크레딧 소멸)",
  },
  {
    label: "지원 언어",
    elevenlabs: "v4 90개 이상 · v3 70개 이상(한국어 포함) · Multilingual v2 29개(한국어 포함)",
    clova: "한국어·영어·일본어·중국어(간체)·대만어·스페인어 6개",
    typecast: "35개 이상(한국어·영어·일본어·중국어·스페인어·베트남어 등) · 600개 이상 보이스",
  },
  {
    label: "보이스 클로닝",
    elevenlabs: "Starter부터 Instant Voice Cloning · Creator부터 Professional Voice Cloning",
    clova: "공식 기능 목록에 없음 (셀럽 보이스·보이스 메이커는 무료 네이버 서비스 전용)",
    typecast: "Basic 퀵 클로닝 1슬롯 · Plus 프리미엄 클로닝 1슬롯 · Pro 2 · Business 10 (무료 불가)",
  },
  {
    label: "상업적 이용",
    elevenlabs: "Starter부터 Commercial License (Free 불가)",
    clova: "무료: 제한(출처 표기 필수) · Standard: 개인·비영리 용도만 · Premium: 유료 판매·방송·광고 가능",
    typecast: "Basic부터 상업적 이용 가능 (Free 불가)",
  },
  {
    label: "워터마크·출처 표기",
    elevenlabs: "Free는 상업 라이선스 없음 · 워터마크·출처 표기 세부 조건은 공식 요금 페이지에 명시 없음(미확인)",
    clova: "무료 출처 표기 필수 · Standard·Premium 출처 표기 불필요 (공식 상세 기능 FAQ)",
    typecast: "무료 출처 표기 필수·비디오 워터마크 제거 불가 · Basic부터 워터마크 없는 비디오 내보내기·출처 표기 선택",
  },
  {
    label: "강점",
    elevenlabs: "표현력·다국어(90개 이상)·보이스 클로닝·API 자동화",
    clova: "한국어 보이스·원화 결제·무료 월 15,000자·영상에 바로 합성",
    typecast: "감정·속도·피치·끝음 조절, 생성·미리듣기 무제한 무료(다운로드만 차감), 원화 결제, 영상 편집기",
  },
  {
    label: "한계",
    elevenlabs: "Free 상업 이용 불가, USD 결제·세금 별도, 크레딧 소진 시 상위 플랜",
    clova: "상업적 이용은 Premium(89,900원/월)부터, 지원 언어 6개, 유료는 NAVER Cloud Platform 별도 가입·PC 웹(Whale/Chrome) 전용",
    typecast: "Free 크레딧 1회성·상업 불가, 크레딧 이월 없음, 크레딧 추가 구매는 Business만",
  },
  {
    label: "확인일",
    elevenlabs: VOICE_PRICES_CHECKED_AT,
    clova: VOICE_PRICES_CHECKED_AT,
    typecast: VOICE_PRICES_CHECKED_AT,
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "ElevenLabs 요금 페이지 (ElevenCreative 플랜·크레딧 규칙·FAQ)", href: ELEVENLABS_PRICING_URL },
  { label: "ElevenLabs Models 문서 (지원 언어)", href: ELEVENLABS_MODELS_DOC_URL },
  { label: "NAVER Cloud Platform CLOVA Dubbing (요금·상세 기능)", href: CLOVA_DUBBING_URL },
  { label: "CLOVA Dubbing 서비스 플랜별 이용 정책 문서", href: CLOVA_DUBBING_POLICY_URL },
  { label: "네이버 고객센터 클로바더빙 무료 사용량 안내", href: CLOVA_DUBBING_FREE_HELP_URL },
  { label: "Typecast 요금 페이지 (한국어)", href: TYPECAST_PRICING_URL },
  { label: "Typecast 요금제 개편 안내 (2026-08-01, 1글자=1크레딧)", href: TYPECAST_CREDIT_NOTICE_URL },
  { label: "Typecast 문서 개요 (지원 언어·보이스 수)", href: TYPECAST_DOCS_URL },
];

const PICK_GUIDE: { title: string; body: string }[] = [
  {
    title: "한국어 쇼츠·릴스 나레이션, 감정 연기와 원화 결제",
    body: "타입캐스트. 감정·속도·피치 조절과 영상 편집기가 한곳에 있고, 생성·미리듣기는 무제한 무료라 다운로드할 때만 크레딧이 차감됩니다. 수익화 영상은 Basic(월 9,900원)부터 상업적 이용이 열립니다.",
  },
  {
    title: "긴 영상을 한국어 보이스로 저렴하게, 무료로 먼저 써보기",
    body: "클로바더빙. 무료 계정으로 월 15,000자를 출처 표기와 함께 쓸 수 있고, 개인·비영리 채널이면 Standard(월 19,900원)로 출처 표기 없이 쓸 수 있습니다. 유료 판매·방송·광고는 Premium(월 89,900원)이 필요합니다.",
  },
  {
    title: "다국어 내레이션, 내 목소리 복제, API 자동화",
    body: "ElevenLabs. 90개 이상 언어와 즉시·전문 보이스 클로닝을 제공하고, 수익화 채널은 Starter(월 $6)부터 상업 라이선스가 포함됩니다. 대신 크레딧이 글자 수 기준이라 긴 대본은 요금이 빠르게 올라갑니다.",
  },
];

const SCENARIO_ICONS = {
  shorts: Smartphone,
  "youtube-dub": Youtube,
  multilang: Languages,
} as const;

const sectionHeading = "text-xl font-bold tracking-tight text-foreground";

export default function VoiceHubPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", url: BASE_URL },
    { name: "AI 음성 비교·계산기", url: `${BASE_URL}${PATH}` },
  ]);

  const scenarios = VOICE_SCENARIOS.map((s) => {
    const est = estimateVoiceUsage(s);
    const rec = recommendElevenLabsPlan(est.monthlyCredits, s.commercial);
    return { scenario: s, est, rec };
  });

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }} />
      <SiteHeader activePage="voice" />

      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16">
        {/* 히어로 */}
        <header className="pt-10 pb-8">
          <p className="mb-3 text-xs font-semibold tracking-wide text-violet-500 dark:text-violet-400">
            AI 음성 도구 가이드 · 공식 요금 {VOICE_PRICES_CHECKED_AT} 확인
          </p>
          <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl" style={{ wordBreak: "keep-all" }}>
            AI 음성 비교 &amp; ElevenLabs 크레딧 계산기
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            쇼츠·유튜브·다국어 릴스에 AI 음성을 쓸 때, 월 제작량으로 ElevenLabs 크레딧과 추천 플랜의 월간·연간 비용을 계산합니다.
            클로바더빙·타입캐스트의 요금과 무료 한도, 상업적 이용 조건도 같은 기준으로 나란히 비교했습니다.
          </p>
          <nav aria-label="이 페이지 바로가기" className="mt-5 flex flex-wrap gap-2">
            {[
              { href: "#calculator", label: "크레딧 계산기" },
              { href: "#plans", label: "ElevenLabs 요금표" },
              { href: "#scenarios", label: "시나리오 3가지" },
              { href: "#compare", label: "3사 비교표" },
              { href: "#sources", label: "출처·확인일" },
            ].map((a) => (
              <a
                key={a.href}
                href={a.href}
                className="rounded-full border border-border/70 bg-muted/30 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent"
              >
                {a.label}
              </a>
            ))}
          </nav>
        </header>

        {/* ① 계산기 */}
        <section id="calculator" aria-labelledby="calculator-title" className="mb-14 scroll-mt-20">
          <VoiceCreditCalculator />
        </section>

        {/* ② ElevenLabs 공식 요금표 */}
        <section id="plans" aria-labelledby="plans-title" className="mb-14 scroll-mt-20">
          <h2 id="plans-title" className={`${sectionHeading} mb-2`}>
            ElevenLabs 공식 요금표 (ElevenCreative 기준)
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            elevenlabs.io/pricing 공개 요금표를 {VOICE_PRICES_CHECKED_AT}에 확인했습니다. 금액은 USD·세금 별도이며, 연간 결제는
            12개월에 10개월 요금(2개월 무료)입니다.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/50">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-muted/30 text-left">
                  <th className="px-4 py-3 font-semibold text-foreground">플랜</th>
                  <th className="px-4 py-3 font-semibold text-foreground">월간 결제</th>
                  <th className="px-4 py-3 font-semibold text-foreground">연간 결제</th>
                  <th className="px-4 py-3 font-semibold text-foreground">월 크레딧</th>
                  <th className="px-4 py-3 font-semibold text-foreground">주요 포함 기능</th>
                </tr>
              </thead>
              <tbody>
                {ELEVENLABS_PLANS.map((p) => (
                  <tr key={p.id} className="border-t border-border/40 align-top">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                      {p.name}
                      {p.id === "business" && (
                        <span className="mt-0.5 block text-[11px] font-normal text-muted-foreground">For Businesses</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-foreground">
                      {p.monthlyUsd === 0 ? "$0" : `${formatUsd(p.monthlyUsd)}/월`}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-foreground">
                      {p.annualTotalUsd === 0 ? "—" : `${formatUsd(p.annualTotalUsd)}/년`}
                      {p.annualTotalUsd > 0 && (
                        <span className="mt-0.5 block font-sans text-xs text-muted-foreground">
                          월환산 {formatUsd(p.annualMonthlyUsd)}
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-foreground">{p.credits.toLocaleString("ko-KR")}</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                      {p.features.join(" · ")}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-border/40 align-top">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">Enterprise</td>
                  <td colSpan={4} className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    맞춤 견적 · 크레딧·좌석 맞춤, SSO, DPA/SLA, HIPAA BAA, 대용량 할인 (elevenlabs.io/pricing)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-foreground">크레딧 소비:</strong> 웹 텍스트 음성 변환은 모든 모델 1크레딧/글자,
                API는 Eleven v4·v3·Multilingual v2 1크레딧, Turbo·Flash·v3 Conversational 0.5크레딧/글자입니다. 자동 더빙은
                2,000크레딧/분(워터마크) 또는 3,000크레딧/분(워터마크 없음), Dubbing Studio는 5,000·10,000크레딧/분, Dubbing
                v2.5/v2는 13,500크레딧/분입니다. 음성 인식 330크레딧/분, 효과음 200크레딧/생성입니다.
              </span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-foreground">크레딧 이월:</strong> 유료 플랜은 미사용 크레딧이 최대 2개월
                이월되고 잔액 상한은 제공량의 3배입니다. Free는 이월되지 않습니다.
              </span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-foreground">첫 달 할인:</strong> Starter 첫 달 $1, Creator 첫 달 $11 할인이
                공지돼 있으며 계정당 1회만 쓸 수 있습니다. 위 표는 정가(재결제 요금) 기준입니다.
              </span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-foreground">별도 요금제:</strong> 이 표는 크리에이터용 ElevenCreative 기준입니다.
                ElevenAgents(대화형 에이전트), ElevenAPI는 별도 요금 페이지가 있습니다.
              </span>
            </li>
          </ul>
        </section>

        {/* ③ 시나리오 3가지 */}
        <section id="scenarios" aria-labelledby="scenarios-title" className="mb-14 scroll-mt-20">
          <h2 id="scenarios-title" className={`${sectionHeading} mb-2`}>
            크리에이터 시나리오 3가지
          </h2>
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            실제 채널 운영에서 자주 나오는 세 가지 제작량으로 계산한 예시입니다. 카드를 누르면 같은 조건이 위 계산기에 채워집니다.
          </p>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {scenarios.map(({ scenario: s, est, rec }) => {
              const Icon = SCENARIO_ICONS[s.id as keyof typeof SCENARIO_ICONS] ?? Calculator;
              const plan = rec.plan;
              return (
                <li key={s.id} className="flex">
                  <Link
                    href="#calculator"
                    className="group flex h-full w-full flex-col rounded-2xl border border-border/50 bg-card p-5 transition-colors hover:border-primary/40"
                    data-testid={`scenario-card-${s.id}`}
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-foreground">{s.title}</h3>
                    </div>
                    <p className="mb-3 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                      {s.situation}
                    </p>
                    <p className="mb-3 rounded-lg bg-muted/40 px-3 py-2 text-xs text-foreground">{s.summary}</p>
                    <div className="mt-auto space-y-1 border-t border-border/40 pt-3">
                      <p className="text-xs text-muted-foreground">
                        월 예상 <strong className="font-mono font-semibold text-foreground">{est.monthlyCredits.toLocaleString("ko-KR")}크레딧</strong>
                      </p>
                      {plan ? (
                        <>
                          <p className="text-sm font-bold text-foreground">
                            {plan.name} 추천 · {formatUsd(plan.monthlyUsd)}/월
                          </p>
                          <p className="text-xs text-muted-foreground">
                            연간 결제 {formatUsd(plan.annualTotalUsd)}/년 (월환산 {formatUsd(plan.annualMonthlyUsd)},{" "}
                            {formatUsd(annualSavingsUsd(plan))} 절약)
                          </p>
                        </>
                      ) : (
                        <p className="text-sm font-bold text-foreground">Enterprise 상담</p>
                      )}
                      {rec.freeBlockedByCommercial && (
                        <p className="text-[11px] leading-relaxed text-muted-foreground">
                          크레딧만 보면 Free로 충분하지만 상업 라이선스가 없어 Starter 이상이 필요합니다.
                        </p>
                      )}
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                        같은 조건으로 계산하기 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ④ 3사 비교표 */}
        <section id="compare" aria-labelledby="compare-title" className="mb-14 scroll-mt-20">
          <div className="mb-2 flex items-center gap-2">
            <Table2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="compare-title" className={sectionHeading}>
              ElevenLabs vs 클로바더빙 vs 타입캐스트
            </h2>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            한국 크리에이터가 가장 많이 비교하는 세 도구의 공식 요금·무료 한도·언어·보이스 클로닝·상업적 이용 조건을{" "}
            {VOICE_PRICES_CHECKED_AT} 확인 기준으로 정리했습니다. 공식 페이지에 없는 항목은 추정하지 않고 &ldquo;미확인&rdquo;으로
            표시했습니다. 가격과 조건은 바뀔 수 있으니 결제 전에 각 공식 페이지를 다시 확인하세요.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/50" data-testid="compare-table-wrapper">
            <table className="w-full min-w-[860px] text-sm">
              <caption className="sr-only">
                ElevenLabs, 클로바더빙, 타입캐스트 요금·기능 비교 ({VOICE_PRICES_CHECKED_AT} 공식 페이지 기준)
              </caption>
              <thead>
                <tr className="bg-muted/30 text-left">
                  <th scope="col" className="w-32 px-4 py-3 font-semibold text-foreground">
                    항목
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    ElevenLabs
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    클로바더빙 (CLOVA Dubbing)
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    타입캐스트 (Typecast)
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-border/40 align-top">
                    <th scope="row" className="whitespace-nowrap px-4 py-3 text-left font-semibold text-foreground">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-xs leading-relaxed text-foreground/90" style={{ wordBreak: "keep-all" }}>
                      {row.elevenlabs}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-foreground/90" style={{ wordBreak: "keep-all" }}>
                      {row.clova}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-foreground/90" style={{ wordBreak: "keep-all" }}>
                      {row.typecast}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground sm:hidden">표는 좌우로 밀어서 볼 수 있습니다.</p>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {PICK_GUIDE.map((g) => (
              <div key={g.title} className="rounded-xl border border-border/50 bg-card p-4">
                <h3 className="mb-1.5 text-sm font-bold leading-snug text-foreground" style={{ wordBreak: "keep-all" }}>
                  {g.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                  {g.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ⑤ 제작 목적·운영자 소개·출처 */}
        <section id="sources" aria-labelledby="sources-title" className="scroll-mt-20">
          <h2 id="sources-title" className={`${sectionHeading} mb-2`}>
            만든 목적과 출처
          </h2>
          <div className="rounded-2xl border border-border/50 bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                <p>
                  ktoolu는 1인이 직접 만든 웹 도구와, 만들면서 써본 AI 도구의 기록을 올리는 사이트입니다. 이 페이지는 AI 음성 도구를
                  고를 때 필요한 <strong className="font-semibold text-foreground">크레딧 계산과 요금 비교</strong>를 한곳에 모으기
                  위해 만들었습니다. 공개된 공식 요금 페이지만 근거로 계산하며, 특정 판매처의 후기나 추측 수치를 섞지 않습니다.
                </p>
                <p>
                  이 페이지는 ElevenLabs, NAVER, Neosapience의 공식 페이지가 아니며 각 회사와의 공식 제휴 관계를 주장하지 않습니다.
                  지금은 ElevenLabs 링크를 공식 홈페이지(elevenlabs.io)로만 연결하고 있으며, 제휴 프로그램이 승인되어 링크가
                  제휴 링크로 바뀌면 링크 바로 옆에 같은 언어로 대가성 고지를 표시합니다.
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-border/40 pt-4">
              <h3 className="mb-2 text-sm font-bold text-foreground">공식 출처 (확인일 {VOICE_PRICES_CHECKED_AT})</h3>
              <ul className="space-y-1.5">
                {SOURCES.map((s) => (
                  <li key={s.href} className="flex items-start gap-2 text-xs leading-relaxed">
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-border/40 pt-4">
              <h3 className="mb-2 text-sm font-bold text-foreground">확인되지 않은 항목</h3>
              <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                <li>클로바더빙 월 제공량의 이월 여부 — 공식 요금·정책 안내에 별도 표기가 없어 &ldquo;미확인&rdquo;으로 두었습니다.</li>
                <li>ElevenLabs 무료 플랜의 워터마크·출처 표기 의무 — 공식 요금 페이지에 명시된 내용을 확인하지 못했습니다.</li>
                <li>
                  타입캐스트 요금의 부가세 포함 여부 — 한국어 요금 페이지에 표기가 없습니다(클로바더빙 유료 요금은 NAVER Cloud Platform
                  요금 페이지에 세금 별도로 표기, ElevenLabs는 USD·세금 별도).
                </li>
                <li>
                  환율 환산은 하지 않았습니다. ElevenLabs는 USD, 클로바더빙·타입캐스트는 KRW 표기 그대로이며, 실제 청구액은 카드사
                  환율·수수료에 따라 달라집니다.
                </li>
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/40 pt-4">
              <ElevenLabsLink
                eventName="voice_elevenlabs_click"
                eventParams={{ placement: "sources_footer" }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                ElevenLabs 공식 사이트 보기
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ElevenLabsLink>
              <p className="text-xs text-muted-foreground">링크는 현재 일반 공식 주소입니다.</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
