import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Pathnames, LocalePrefix} from 'next-intl/routing';

export const locales = ['en', 'fr', 'ar'];

export const pathnames: Pathnames<typeof locales> = {
  '/': '/',
  '/sell': {
    en: '/sell',
    fr: '/vendre',
    ar: '/بيع'
  },
};

export const localePrefix: LocalePrefix<typeof locales> = 'as-needed';
 
export default getRequestConfig(async ({locale}) => {
  if (!locales.includes(locale as any)) notFound();

  return {
    messages: (await import(`../messages/${locale}.json`)).default
  };
});