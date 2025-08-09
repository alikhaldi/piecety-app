import createMiddleware from 'next-intl/middleware';
import { locales, localePrefix, pathnames } from './src/i18n';

export default createMiddleware({
  defaultLocale: 'fr',
  locales,
  pathnames,
  localePrefix,
});

export const config = {
  matcher: [
    // Enable a redirect to a matching locale at the root
    '/',

    // Set a cookie to remember the previous locale for
    // all requests that have a locale prefix
    '/(ar|en|fr)/:path*',

    // Enable redirects that add a locale prefix
    // e.g. `/path` -> `/en/path`
    '/((?!_next|_vercel|.*\\..*).*)',
  ],
};
