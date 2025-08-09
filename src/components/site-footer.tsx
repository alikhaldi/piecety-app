import Link from "next-intl/link";
import { Wrench, Twitter, Facebook, Instagram } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { getTranslations } from "next-intl/server";

export async function SiteFooter() {
  const t = await getTranslations('SiteFooter');
  
  return (
    <footer className="bg-secondary/70">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-10 row-gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <Wrench className="h-8 w-8 text-primary" />
              <span className="ml-2 rtl:mr-2 rtl:ml-0 text-2xl font-bold tracking-wide font-headline">
                Piecety
              </span>
            </Link>
            <div className="mt-6 lg:max-w-sm">
              <p className="text-sm text-muted-foreground">
                {t('tagline')}
              </p>
              <div className="mt-4 flex flex-col md:flex-row gap-2">
                <Input placeholder={t('newsletterPlaceholder')} className="bg-background" />
                <Button variant="accent" className="font-bold">{t('newsletterButton')}</Button>
              </div>
            </div>
          </div>
          <div>
            <p className="font-semibold tracking-wide text-foreground font-headline">{t('quickLinks')}</p>
            <ul className="mt-2 space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('aboutUs')}</Link></li>
              <li><Link href="/sell" className="text-muted-foreground hover:text-primary transition-colors">{t('sellOnPiecety')}</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('privacyPolicy')}</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('termsAndConditions')}</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold tracking-wide text-foreground font-headline">{t('followUs')}</p>
            <ul className="mt-2 space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"><Facebook size={16} /> Facebook</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"><Twitter size={16} /> Twitter</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"><Instagram size={16} /> Instagram</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col-reverse justify-between pt-5 pb-10 border-t lg:flex-row">
          <p className="text-sm text-muted-foreground">
            {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
