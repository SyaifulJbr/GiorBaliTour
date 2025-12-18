import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'id', 'zh', 'ko', 'ar', 'tr', 'ru', 'pt'],
  defaultLocale: 'id',
  localePrefix: 'as-needed',
});

export const config = {
  matcher: ['/((?!_next|_vercel|.*\\..*).*)'],
};
