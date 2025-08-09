import createMiddleware from 'next-intl/middleware';
 
export default createMiddleware({
  locales: ['en', 'fr', 'ar'],
  defaultLocale: 'fr',
  pathnames: {
    '/': '/',
    '/sell': {
      en: '/sell',
      fr: '/vendre',
      ar: '/بيع'
    }
  }
});
 
export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
