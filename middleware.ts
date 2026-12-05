// 서버 이전 준비로 운영 중지(2026-12-05). 모든 요청에 점검 안내만 돌려주고 Supabase(세션·DB)는 호출하지 않는다.
// 페이지·서버 액션·API 요청도 여기서 끝나므로 앱 코드는 실행되지 않는다.
// 되돌리기: 이 커밋을 git revert 하면 기존 updateSession 미들웨어와 matcher 로 돌아간다.
const MAINTENANCE_HTML = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>주간자료시스템 운영 중지 안내</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px; box-sizing: border-box;
    background: #eef4fb; color: #1e293b; font-family: system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
  main { max-width: 520px; width: 100%; background: #fff; border-radius: 24px; padding: 32px 28px;
    box-shadow: 0 10px 30px rgba(30, 41, 59, 0.08); }
  h1 { margin: 0 0 16px; font-size: 22px; }
  p { margin: 0 0 12px; line-height: 1.7; }
  a { display: inline-block; margin-top: 12px; padding: 12px 20px; border-radius: 999px; background: #2f6b4f;
    color: #fff; font-weight: 700; text-decoration: none; }
</style>
</head>
<body>
<main>
  <h1>주간자료시스템 운영 중지 안내</h1>
  <p>주간자료시스템은 서버 이전 준비로 운영을 멈췄습니다.</p>
  <p>주간 자료 작성·조회는 현황관리시스템의 주간현황 메뉴를 이용해 주세요.</p>
  <a href="https://now-system.netlify.app">현황관리시스템으로 이동</a>
</main>
</body>
</html>`;

export function middleware() {
  return new Response(MAINTENANCE_HTML, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "retry-after": "86400"
    }
  });
}

export const config = {
  // 정적 청크까지 막을 필요는 없지만 안내 화면은 외부 파일을 쓰지 않으므로 전 경로를 가로챈다.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
