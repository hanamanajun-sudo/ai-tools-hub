// 폐기한 프롬프트 도서관(Supabase 종료로 데이터 소실). 그냥 404로 두는 대신 410으로
// 영구 삭제를 명시한다 — /news, /glossary와 같은 방식.
export function GET() {
  return new Response("410 Gone — 이 섹션은 영구 삭제되었습니다.", {
    status: 410,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
