import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Pathnames, LocalePrefix } from 'next-intl/routing';

export const locales = ['en', 'fr', 'ar'];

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
  }
};

export const localePrefix: LocalePrefix<typeof locales> = 'as-needed';

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound();

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
    locale,
  };
});
