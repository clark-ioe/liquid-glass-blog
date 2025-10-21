import { NextRequest, NextResponse } from 'next/server';

import { i18nConfig, type Locale } from './lib/i18n/config';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the pathname already has a locale
  const pathnameHasLocale = i18nConfig.locales.some(
    (locale: Locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Get locale from cookie or Accept-Language header
  const locale = getLocale(request);

  // Redirect to locale-prefixed URL
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

function getLocale(request: NextRequest): Locale {
  // 1. Check cookie
  const localeCookie = request.cookies.get('locale')?.value;
  if (localeCookie && i18nConfig.locales.includes(localeCookie as Locale)) {
    return localeCookie as Locale;
  }

  // 2. Check Accept-Language header
  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    const languages = acceptLanguage.split(',').map((lang) => {
      const [code] = lang.split(';');
      return code.trim().split('-')[0];
    });

    for (const lang of languages) {
      if (i18nConfig.locales.includes(lang as Locale)) {
        return lang as Locale;
      }
    }
  }

  // 3. Default locale
  return i18nConfig.defaultLocale;
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - API routes
    // - _next/static (static files)
    // - _next/image (image optimization files)
    // - favicon.ico, sitemap.xml, robots.txt (metadata files)
    // - files with extensions (e.g., .png, .jpg, .svg, etc.)
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)',
  ],
};
