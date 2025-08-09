import { locales } from '@/i18n';
import { LoginPageClient } from '@/components/login-page-client';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LoginPage() {
  return <LoginPageClient />;
}
