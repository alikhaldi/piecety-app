import { HomePageClient } from '@/components/home-page-client';
import { parts, categories } from '@/lib/data';
import { getTranslations } from 'next-intl/server';

export default async function Home() {
  const t = await getTranslations('Home');
  const tCat = await getTranslations('Categories');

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
