import { NextResponse, type NextRequest } from "next/server";

/**
 * English is the default language and lives at "/" with no prefix.
 * The app renders it from app/[lang] as lang="en", so "/" is rewritten to "/en"
 * internally, and a visit to "/en" redirects back to "/" to keep one public URL.
 * Chinese ("/zh") needs no handling here.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/en", "/en/:path*"],
};
