"use client";

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n';
import { Search, Car, Wrench, CircleDollarSign, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { PartCard } from '@/components/part-card';
import type { Part } from '@/lib/types';

interface HomePageClientProps {
  parts: Part[];
  categories: { name: string; icon: string }[];
}

export function HomePageClient({ parts, categories }: HomePageClientProps) {
  const t = useTranslations('Home');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[60vh] bg-gradient-to-r from-primary/80 to-highlight/20">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt={t('heroAlt')}
          layout="fill"
          objectFit="cover"
          className="z-0 opacity-20"
          data-ai-hint="car engine"
        />
        <div className="relative z-10 container mx-auto px-4 md:px-6 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary-foreground tracking-tight">
            {t('heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-3xl">
            {t('heroSubtitle')}
          </p>
          <div className="mt-8 w-full max-w-2xl relative">
            <Search className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder={t('searchPlaceholder')}
              className="w-full h-14 pl-12 pr-32 rtl:pr-12 rtl:pl-32 rounded-full shadow-lg text-lg"
            />
            <Button size="lg" variant="accent" className="absolute right-2 rtl:left-2 rtl:right-auto top-1/2 -translate-y-1/2 rounded-full font-bold">
              {t('searchButton')}
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tight">{t('howItWorksTitle')}</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('howItWorksSubtitle')}
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-headline font-semibold">{t('step1Title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('step1Description')}</p>
              </CardContent>
            </Card>
            <Card className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                  <Car className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-headline font-semibold">{t('step2Title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('step2Description')}</p>
              </CardContent>
            </Card>
            <Card className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                  <CircleDollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-headline font-semibold">{t('step3Title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('step3Description')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-headline font-bold tracking-tight">{t('browseByCategory')}</h2>
            <Button variant="ghost" asChild>
              <Link href="/parts">{t('seeAll')} <ChevronRight className="ml-2 rtl:mr-2 rtl:ml-0 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link href={`/parts?category=${category.name}`} key={category.name}>
                <Card className="group overflow-hidden text-center hover:border-accent transition-all duration-300 transform hover:-translate-y-1">
                  <CardContent className="p-4 flex flex-col items-center justify-center">
                    <Wrench className="h-10 w-10 text-muted-foreground group-hover:text-accent transition-colors" />
                    <p className="mt-3 font-semibold font-headline text-base group-hover:text-accent transition-colors">{category.name}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold tracking-tight mb-8">{t('featuredParts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parts.slice(0, 8).map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
