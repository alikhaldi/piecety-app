import { locales } from '@/i18n';
import { PartsPageClient } from '@/components/parts-page-client';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function PartsPage() {
  return <PartsPageClient />;
}
