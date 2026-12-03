"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

// 클립보드 API가 막힌 환경(비보안 컨텍스트, 일부 인앱 브라우저)에서는 execCommand로 대체한다.
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 폴백으로
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CopyPromptButton({ text, compact = false }: { text: string; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");

  async function onClick() {
    const ok = await copyText(text);
    setState(ok ? "done" : "fail");
    window.setTimeout(() => setState("idle"), 1800);
  }

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background font-semibold text-foreground transition-colors hover:bg-accent ${
          compact ? "px-2 py-1 text-[0.6875rem]" : "px-3 py-1.5 text-xs"
        }`}
      >
        {state === "done" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        {state === "done" ? "복사됨" : compact ? "복사" : "프롬프트 복사"}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "done" ? "프롬프트를 복사했습니다" : state === "fail" ? "복사하지 못했습니다. 직접 선택해 복사해 주세요" : ""}
      </span>
    </>
  );
}
