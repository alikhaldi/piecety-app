import { HomePageClient } from '@/components/home-page-client';
import { parts, categories } from '@/lib/data';
import { getTranslations } from 'next-intl/server';
import { locales } from '@/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'Home' });
  const tCat = await getTranslations({ locale, namespace: 'Categories' });

  // We can fetch server-side data here and pass it to the client component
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
