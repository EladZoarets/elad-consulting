import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { localeLessPaths } from "@/lib/routes";

const COOKIE = "locale";
const YEAR = 60 * 60 * 24 * 365;

const HEBREW_PATHS = new Set(localeLessPaths);

const CRAWLER_UA =
  /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|oai-searchbot|chatgpt-user|perplexitybot|claude-searchbot|claudebot|applebot|facebookexternalhit|linkedinbot|twitterbot/i;

function languageQuality(header: string, prefix: string): number | null {
  let best: number | null = null;
  for (const part of header.split(",")) {
    const [rangeRaw, ...params] = part.trim().split(";");
    const range = rangeRaw.trim().toLowerCase();
    if (!range || range === "*") continue;
    if (range !== prefix && !range.startsWith(`${prefix}-`)) continue;
    const qParam = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (Number.isNaN(q)) continue;
    best = best === null ? q : Math.max(best, q);
  }
  return best;
}

function preferredLocale(request: NextRequest): Locale {
  const ua = request.headers.get("user-agent") ?? "";
  if (CRAWLER_UA.test(ua)) return defaultLocale;

  const saved = request.cookies.get(COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const hebrew = languageQuality(header, "he");
  const english = languageQuality(header, "en");
  if (english !== null && (hebrew === null || english > hebrew)) return "en";
  return defaultLocale;
}

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(COOKIE, locale, {
    path: "/",
    maxAge: YEAR,
    sameSite: "lax",
  });
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/").filter(Boolean)[0];

  if (first && isLocale(first)) {
    return withLocaleCookie(NextResponse.next(), first);
  }

  if (pathname === "/") {
    const locale = preferredLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    return withLocaleCookie(NextResponse.redirect(url, 308), locale);
  }

  if (HEBREW_PATHS.has(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/he${pathname}`;
    return withLocaleCookie(NextResponse.redirect(url, 308), "he");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
