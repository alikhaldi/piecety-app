import { HomePageClient } from '@/components/home-page-client';
import { parts, categories } from '@/lib/data';
import { getTranslations } from 'next-intl/server';
import { locales } from '@/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({ params: { locale } }: { params: { locale: string } }) {
  const tCat = await getTranslations({ locale, namespace: 'Categories' });
  
  const translatedCategories = categories.map(category => ({
    ...category,
    name: tCat(category.name as any),
  }));

  return (
    <HomePageClient
      parts={parts}
      categories={translatedCategories}
    />
  );
}
