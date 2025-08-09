import { getRequestConfig } from 'next-intl/server';
import {
  createLocalizedPathnamesNavigation,
  Pathnames,
} from 'next-intl/navigation';

export const locales = ['en', 'fr', 'ar'];
export const localePrefix = 'always'; // Default

// The `pathnames` object holds pairs of internal
// and external paths, separated by locale.
export const pathnames: Pathnames<typeof locales> = {
  '/': '/',
  '/sell': {
    en: '/sell',
    fr: '/vendre',
    ar: '/بيع'
  },
  '/login': {
    en: '/login',
    fr: '/connexion',
    ar: '/تسجيل-الدخول'
  },
  '/part/[id]': {
    en: '/part/[id]',
    fr: '/piece/[id]',
    ar: '/قطعة/[id]'
  },
  '/parts': {
    en: '/parts',
    fr: '/pieces',
    ar: '/قطع'
  }
};

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createLocalizedPathnamesNavigation({
    locales,
    localePrefix,
    pathnames,
  });

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) notFound();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
