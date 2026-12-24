"use client";

import { useMemo, useState } from "react";
import { Calculator, ExternalLink, Info, Sparkles } from "lucide-react";
import { ElevenLabsLink } from "@/components/elevenlabs-link";
import {
  RECOMMENDABLE_PLAN_IDS,
  VOICE_LANGUAGES,
  VOICE_SCENARIOS,
  annualSavingsUsd,
  estimateVoiceUsage,
  formatUsd,
  getElevenLabsPlan,
  getVoiceLanguage,
  recommendElevenLabsPlan,
  usdPer1000Credits,
  type VoiceInputMode,
  type VoiceLanguageKey,
} from "@/lib/voice-pricing";

function onlyDigits(value: string, maxLength = 7): string {
  return value.replace(/[^\d]/g, "").slice(0, maxLength);
}

function onlyDecimal(value: string, maxLength = 5): string {
  const cleaned = value.replace(/[^\d.]/g, "");
  const [head, ...rest] = cleaned.split(".");
  const merged = rest.length > 0 ? `${head.slice(0, maxLength)}.${rest.join("").slice(0, 2)}` : head.slice(0, maxLength);
  return merged;
}

function parseNumber(value: string): number {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const formatCredits = (n: number) => n.toLocaleString("ko-KR");

const inputClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-[3px] focus:ring-ring/30";

export function VoiceCreditCalculator() {
  const [videos, setVideos] = useState("20");
  const [mode, setMode] = useState<VoiceInputMode>("chars");
  const [charsPerVideo, setCharsPerVideo] = useState("400");
  const [minutesPerVideo, setMinutesPerVideo] = useState("1");
  const [language, setLanguage] = useState<VoiceLanguageKey>("ko");
  const [commercial, setCommercial] = useState(true);

  const amountPerVideo = mode === "chars" ? parseNumber(charsPerVideo) : parseNumber(minutesPerVideo);
  const estimate = useMemo(
    () => estimateVoiceUsage({ videosPerMonth: parseNumber(videos), mode, amountPerVideo }),
    [videos, mode, amountPerVideo]
  );
  const recommendation = useMemo(
    () => recommendElevenLabsPlan(estimate.monthlyCredits, commercial),
    [estimate.monthlyCredits, commercial]
  );

  const hasVolume = estimate.monthlyCredits > 0;
  const lang = getVoiceLanguage(language);
  const plan = recommendation.plan;
  const isEnterprise = recommendation.kind === "enterprise";
  const unSupportedClova = !lang.clova;

  function applyScenario(id: string) {
    const s = VOICE_SCENARIOS.find((x) => x.id === id);
    if (!s) return;
    setVideos(String(s.videosPerMonth));
    setMode(s.mode);
    if (s.mode === "chars") setCharsPerVideo(String(s.amountPerVideo));
    else setMinutesPerVideo(String(s.amountPerVideo));
    setLanguage(s.language);
    setCommercial(s.commercial);
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm sm:p-6" data-testid="voice-calculator">
      <div className="mb-5 flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="calculator-title" className="text-xl font-bold tracking-tight text-foreground">
            ElevenLabs 크레딧·요금 계산기
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
            월 제작량을 넣으면 예상 크레딧과 ElevenLabs 추천 플랜, 월간·연간 결제 차이를 보여줍니다.
          </p>
        </div>
      </div>

      {/* 빠른 예시 */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-muted-foreground">예시로 채우기</span>
        {VOICE_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => applyScenario(s.id)}
            className="rounded-full border border-border/70 bg-muted/30 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent"
            data-testid={`scenario-preset-${s.id}`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 입력 */}
        <div className="space-y-4">
          <div>
            <label htmlFor="voice-videos" className="mb-1.5 block text-sm font-semibold text-foreground">
              월 제작 편수
            </label>
            <div className="relative">
              <input
                id="voice-videos"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={videos}
                onChange={(e) => setVideos(onlyDigits(e.target.value))}
                className={`${inputClass} pr-10`}
                aria-describedby="voice-videos-hint"
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">편</span>
            </div>
            <p id="voice-videos-hint" className="mt-1 text-xs text-muted-foreground">
              한 달에 음성을 새로 만드는 영상 편수(다국어로 같은 소재를 3개 언어로 내보내면 3편으로 셉니다).
            </p>
          </div>

          <fieldset>
            <legend className="mb-1.5 block text-sm font-semibold text-foreground">편당 분량 입력 기준</legend>
            <div role="group" aria-label="입력 기준" className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={mode === "chars"}
                onClick={() => setMode("chars")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  mode === "chars"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
                data-testid="mode-chars"
              >
                글자 수로 입력
              </button>
              <button
                type="button"
                aria-pressed={mode === "minutes"}
                onClick={() => setMode("minutes")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  mode === "minutes"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
                data-testid="mode-minutes"
              >
                길이(분)로 입력
              </button>
            </div>
          </fieldset>

          {mode === "chars" ? (
            <div>
              <label htmlFor="voice-chars" className="mb-1.5 block text-sm font-semibold text-foreground">
                편당 글자 수 (공백 포함)
              </label>
              <div className="relative">
                <input
                  id="voice-chars"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="off"
                  value={charsPerVideo}
                  onChange={(e) => setCharsPerVideo(onlyDigits(e.target.value))}
                  className={`${inputClass} pr-10`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">자</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                ElevenLabs 웹 텍스트 음성 변환은 모든 모델에서 1글자 = 1크레딧입니다.
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="voice-minutes" className="mb-1.5 block text-sm font-semibold text-foreground">
                편당 길이
              </label>
              <div className="relative">
                <input
                  id="voice-minutes"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={minutesPerVideo}
                  onChange={(e) => setMinutesPerVideo(onlyDecimal(e.target.value))}
                  className={`${inputClass} pr-10`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">분</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                ElevenLabs 요금 페이지의 제공 분량 기준(10,000크레딧 ≈ 10분)으로 1분 ≈ 1,000크레딧을 적용합니다. 실제 크레딧은
                글자 수·언어·보이스 속도에 따라 달라지니 정확히 계산하려면 글자 수로 입력하세요.
              </p>
            </div>
          )}

          <div>
            <label htmlFor="voice-language" className="mb-1.5 block text-sm font-semibold text-foreground">
              주 제작 언어
            </label>
            <select
              id="voice-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as VoiceLanguageKey)}
              className={inputClass}
            >
              {VOICE_LANGUAGES.map((l) => (
                <option key={l.key} value={l.key}>
                  {l.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground" data-testid="language-note">
              {unSupportedClova
                ? `${lang.label}는 ElevenLabs·타입캐스트는 지원하지만 클로바더빙은 지원하지 않습니다(클로바더빙 공식 지원: 한국어·영어·일본어·중국어(간체)·대만어·스페인어).`
                : `${lang.label}는 ElevenLabs·클로바더빙·타입캐스트 모두 지원합니다.`}
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
            <input
              type="checkbox"
              checked={commercial}
              onChange={(e) => setCommercial(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--primary)]"
              data-testid="commercial-toggle"
            />
            <span>
              <span className="block text-sm font-semibold text-foreground">수익화(상업적 이용) 채널에 씁니다</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                체크하면 상업 라이선스가 없는 Free를 건너뛰고 Starter 이상을 추천합니다.
              </span>
            </span>
          </label>
        </div>

        {/* 결과 */}
        <div
          id="voice-result"
          aria-live="polite"
          className="rounded-xl border border-border/60 bg-muted/25 p-5"
          data-testid="voice-result"
        >
          {!hasVolume ? (
            <div className="flex h-full min-h-56 flex-col items-center justify-center text-center">
              <Info className="mb-2 h-6 w-6 text-muted-foreground" aria-hidden="true" />
              <p className="text-sm font-medium text-foreground">월 제작량을 입력하면 결과가 표시됩니다</p>
              <p className="mt-1 text-xs text-muted-foreground">편수와 편당 글자 수(또는 길이)를 1 이상 입력하세요.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground">월 예상 크레딧</p>
                <p className="mt-1 font-mono text-3xl font-extrabold tracking-tight text-foreground" data-testid="monthly-credits">
                  {formatCredits(estimate.monthlyCredits)}
                  <span className="ml-1 text-base font-semibold text-muted-foreground">크레딧</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground" data-testid="credits-breakdown">
                  {parseNumber(videos).toLocaleString("ko-KR")}편 × {formatCredits(estimate.creditsPerVideo)}크레딧 · 약{" "}
                  {estimate.estimatedMinutes.toLocaleString("ko-KR")}분 분량(1분 ≈ 1,000크레딧 환산)
                </p>
              </div>

              {isEnterprise ? (
                <div className="rounded-lg border border-border/70 bg-background p-4" data-testid="recommended-plan">
                  <p className="text-xs font-semibold text-muted-foreground">추천 플랜</p>
                  <p className="mt-1 text-xl font-extrabold text-foreground">Enterprise 상담</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground" style={{ wordBreak: "keep-all" }}>
                    월 필요 크레딧이 Business 한도(600만 크레딧)를 넘습니다. ElevenLabs Enterprise는 크레딧·좌석을 맞춤으로
                    견적합니다.
                  </p>
                </div>
              ) : (
                plan && (
                  <div className="rounded-lg border border-primary/30 bg-background p-4" data-testid="recommended-plan">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-primary-foreground">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        추천 플랜
                      </span>
                      <p className="text-xl font-extrabold text-foreground" data-testid="recommended-plan-name">
                        ElevenLabs {plan.name}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        월 {formatCredits(plan.credits)}크레딧
                      </span>
                    </div>

                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <dt className="text-muted-foreground">월간 결제</dt>
                        <dd className="font-mono font-semibold text-foreground" data-testid="plan-monthly">
                          {formatUsd(plan.monthlyUsd)}
                          <span className="font-sans text-xs font-normal text-muted-foreground">/월</span>
                          <span className="ml-2 font-sans text-xs font-normal text-muted-foreground">
                            (1년 {formatUsd(plan.monthlyUsd * 12)})
                          </span>
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <dt className="text-muted-foreground">연간 결제</dt>
                        <dd className="font-mono font-semibold text-foreground" data-testid="plan-annual">
                          {formatUsd(plan.annualTotalUsd)}
                          <span className="font-sans text-xs font-normal text-muted-foreground">/년</span>
                          <span className="ml-2 font-sans text-xs font-normal text-muted-foreground">
                            (월환산 {formatUsd(plan.annualMonthlyUsd, { maxFractionDigits: 2 })})
                          </span>
                        </dd>
                      </div>
                      {annualSavingsUsd(plan) > 0 && (
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <dt className="text-muted-foreground">연간 결제 절약</dt>
                          <dd className="font-semibold text-foreground" data-testid="plan-savings">
                            {formatUsd(annualSavingsUsd(plan))} (2개월분 무료)
                          </dd>
                        </div>
                      )}
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <dt className="text-muted-foreground">필요량 대비</dt>
                        <dd className="font-medium text-foreground" data-testid="plan-headroom">
                          월 크레딧의 {Math.round((estimate.monthlyCredits / plan.credits) * 100)}% 사용 ·{" "}
                          {formatCredits(plan.credits - estimate.monthlyCredits)}크레딧 여유
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <dt className="text-muted-foreground">월 1,000크레딧당</dt>
                        <dd className="font-mono text-foreground">{formatUsd(usdPer1000Credits(plan))}</dd>
                      </div>
                    </dl>

                    {recommendation.freeBlockedByCommercial && (
                      <p className="mt-3 rounded-md bg-muted/60 p-2.5 text-xs leading-relaxed text-muted-foreground" data-testid="commercial-note">
                        크레딧만 보면 Free(월 10,000크레딧)로도 들어오지만, Free에는 상업적 이용 라이선스가 없어 수익화 채널에는
                        Starter 이상을 추천합니다.
                      </p>
                    )}
                    {recommendation.kind === "business" && (
                      <p className="mt-3 rounded-md bg-muted/60 p-2.5 text-xs leading-relaxed text-muted-foreground">
                        Scale(월 180만 크레딧)을 넘어 Business를 추천합니다. Business는 월 600만 크레딧과 Professional Voice
                        Cloning 10개를 제공합니다.
                      </p>
                    )}
                    {plan.id === "free" && (
                      <p className="mt-3 rounded-md bg-muted/60 p-2.5 text-xs leading-relaxed text-muted-foreground">
                        Free에는 상업적 이용 라이선스가 없습니다. 수익화 영상이라면 위의 &lsquo;수익화(상업적 이용)&rsquo;를 체크해
                        Starter 이상을 확인하세요.
                      </p>
                    )}
                    {!commercial && recommendation.freeBlockedByCommercial === false && plan.commercialLicense && (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        상업적 이용을 체크하지 않아 크레딧만으로 플랜을 골랐습니다.
                      </p>
                    )}
                  </div>
                )
              )}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <ElevenLabsLink
                  eventName="voice_elevenlabs_click"
                  eventParams={{ placement: "calculator_result", plan: plan?.id ?? "enterprise" }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  ElevenLabs 공식 사이트에서 확인
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </ElevenLabsLink>
                <p className="text-xs text-muted-foreground">공식 요금은 USD·세금 별도 기준입니다.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 플랜 한눈에 보기 */}
      <div className="mt-6 border-t border-border/50 pt-5">
        <h3 className="mb-3 text-sm font-bold text-foreground">필요 크레딧 기준 플랜 비교</h3>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5" data-testid="plan-ladder">
          {RECOMMENDABLE_PLAN_IDS.map((id) => {
            const p = getElevenLabsPlan(id);
            const isRec = hasVolume && plan?.id === p.id && recommendation.kind === "standard";
            const fits = hasVolume && p.credits >= estimate.monthlyCredits;
            const blockedByCommercial = commercial && !p.commercialLicense;
            return (
              <li
                key={id}
                data-testid={`ladder-${id}`}
                className={`rounded-lg border p-3 text-xs transition-colors ${
                  isRec
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : fits && !blockedByCommercial
                      ? "border-border/60 bg-background"
                      : "border-border/40 bg-muted/20 opacity-70"
                }`}
              >
                <p className="flex items-center justify-between gap-1 font-bold text-foreground">
                  {p.name}
                  {isRec && <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">추천</span>}
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">{formatCredits(p.credits)}크레딧</p>
                <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                  {p.monthlyUsd === 0 ? "$0" : `${formatUsd(p.monthlyUsd)}/월`}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {!hasVolume
                    ? "—"
                    : blockedByCommercial
                      ? "상업 이용 불가"
                      : fits
                        ? `필요량의 ${Math.round((estimate.monthlyCredits / p.credits) * 100)}%`
                        : "크레딧 부족"}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          월 180만 크레딧(Scale)을 넘으면 Business(월 $990 · 600만 크레딧), 600만 크레딧을 넘으면 Enterprise 상담입니다.
        </p>
      </div>
    </div>
  );
}

