import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, LOCALES } from "@/shared/i18n";

const localize = createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "never",
  localeCookie: { name: LOCALE_COOKIE, maxAge: LOCALE_COOKIE_MAX_AGE, sameSite: "lax", path: "/" },
});

export default function proxy(request: NextRequest) {
  const response = localize(request);
  // Public URLs are shared by all locales, including when the preference is set in a cookie.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.append("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/", "/login", "/register", "/profile", "/settings", "/waiting", "/welcome", "/organizations/:path*"],
};
