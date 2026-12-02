import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const protectedRoute = ["/library", "/collections"].some(
    (path) => pathname === path || pathname.startsWith(path + "/"),
  );
  let response = NextResponse.next({ request });

  function redirectTo(path: string) {
    const redirect = NextResponse.redirect(new URL(path, request.url));
    redirect.headers.set("Cache-Control", "private, no-store");
    for (const cookie of response.cookies.getAll()) {
      redirect.cookies.set(cookie);
    }
    return redirect;
  }

  const config = getSupabaseConfig();
  if (!config) return protectedRoute ? redirectTo("/login") : response;

  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(updates, cacheHeaders) {
        const previousCookies = response.cookies.getAll();
        for (const { name, value } of updates) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const cookie of previousCookies) {
          response.cookies.set(cookie);
        }
        for (const { name, value, options } of updates) {
          response.cookies.set(name, value, options);
        }
        for (const [name, value] of Object.entries(cacheHeaders ?? {})) {
          response.headers.set(name, value);
        }
      },
    },
  });

  const code = request.nextUrl.searchParams.get("code");
  if (request.method === "GET" && pathname === "/login" && code) {
    const flowId = request.nextUrl.searchParams.get("sb_flow_id");
    const { error } = await supabase.auth.exchangeCodeForSession(
      code,
      flowId ? { flowId } : undefined,
    );
    return redirectTo(error ? "/login?confirmation=failed" : "/library");
  }

  const { data, error } = await supabase.auth.getClaims();
  if (protectedRoute && (error || !data?.claims.sub)) {
    return redirectTo("/login");
  }

  return response;
}

export const config = {
  matcher: ["/", "/login", "/library/:path*", "/collections/:path*"],
};
