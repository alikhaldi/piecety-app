import {Pathnames} from 'next-intl/navigation';

export const locales = ['en', 'fr', 'ar'] as const;

export const pathnames = {
  '/': '/',
  '/sell': {
    en: '/sell',
    fr: '/vendre',
    ar: '/بيع'
  }
} satisfies Pathnames<typeof locales>;

// Use the default: `always`
export const localePrefix = undefined;

export type AppPathnames = keyof typeof pathnames;