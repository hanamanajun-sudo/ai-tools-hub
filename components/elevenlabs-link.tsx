"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { OutboundLink } from "@/components/outbound-link";
import { ELEVENLABS_AFFILIATE_DISCLOSURE, ELEVENLABS_URL } from "@/lib/voice-pricing";

interface ElevenLabsLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  children: ReactNode;
  eventName?: string;
  eventParams?: Record<string, unknown>;
}

/**
 * 페이지 안 모든 ElevenLabs 외부 링크가 거치는 컴포넌트.
 * - 주소는 lib/voice-pricing.ts의 ELEVENLABS_URL 하나만 본다(승인 후 한 줄만 바꾸면 전체 전환).
 * - ELEVENLABS_AFFILIATE_DISCLOSURE가 채워지면 링크 바로 옆에 같은 언어(한국어) 고지가 함께 나온다.
 * - 버튼처럼 쓰는 자리에서는 flex-wrap 컨테이너 안에 두어 고지가 옆/아래로 자연스럽게 붙게 한다.
 * - 현재는 제휴 링크가 아니므로 공식 관계를 주장하는 문구를 쓰지 않는다.
 */
export function ElevenLabsLink({
  children,
  eventName = "voice_elevenlabs_click",
  eventParams,
  ...rest
}: ElevenLabsLinkProps) {
  const link = (
    <OutboundLink href={ELEVENLABS_URL} eventName={eventName} eventParams={eventParams} {...rest}>
      {children}
    </OutboundLink>
  );

  if (!ELEVENLABS_AFFILIATE_DISCLOSURE) return link;

  return (
    <>
      {link}
      <span data-affiliate-disclosure className="text-xs leading-relaxed text-muted-foreground">
        {ELEVENLABS_AFFILIATE_DISCLOSURE}
      </span>
    </>
  );
}
