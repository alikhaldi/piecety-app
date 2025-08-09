"use client";

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { parts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, ShieldCheck, Truck, MessageSquare } from 'lucide-react';
import { PartCard } from '@/components/part-card';
import AiSuggestion from '@/components/ai-suggestion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { locales } from '@/i18n';

export function generateStaticParams() {
  const paths = [];
  for (const locale of locales) {
    for (const part of parts) {
      paths.push({ locale, id: part.id });
    }
  }
  return paths;
}

export default function PartDetailPage({ params }: { params: { id: string } }) {
  const t = useTranslations('PartDetail');
  
  // Since `parts` is a local data array, we can find the part on the client.
  // In a real app, this would be a fetch request.
  const [part, setPart] = useState(parts.find((p) => p.id === params.id));

  useEffect(() => {
    const foundPart = parts.find((p) => p.id === params.id);
    if (!foundPart) {
      // In a real app, you might redirect or show a more specific not-found UI
      // For now, we'll rely on the initial check, but this handles dynamic cases.
      notFound();
    }
    setPart(foundPart);
  }, [params.id]);


  if (!part) {
    // This can show a loading state or a skeleton component
    return <div>Loading...</div>;
  }

  const relatedParts = parts.filter(p => p.category === part.category && p.id !== part.id).slice(0, 4);

  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card className="shadow-lg">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative h-96">
                        <Image
                          src={part.imageUrl}
                          alt={part.name}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-l-lg rtl:rounded-r-lg rtl:rounded-l-none"
                          data-ai-hint={part.dataAiHint}
                        />
                    </div>
                  <div className="p-6 flex flex-col">
                    <h1 className="text-3xl font-headline font-bold">{part.name}</h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                      <span>{t('brand')}: <span className="font-semibold text-foreground">{part.make}</span></span>
                      <span>{t('model')}: <span className="font-semibold text-foreground">{part.model}</span></span>
                      <span>{t('year')}: <span className="font-semibold text-foreground">{part.year}</span></span>
                    </div>
                    <p className="text-4xl font-bold font-headline text-primary mt-4">{part.price.toFixed(2)} DZD</p>
                    <Badge className={`mt-2 w-fit ${part.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {part.stock > 0 ? `${t('inStock', { count: part.stock })}` : t('outOfStock')}
                    </Badge>
                    <Separator className="my-6" />
                    <p className="text-muted-foreground flex-grow">{part.description}</p>
                    <Button size="lg" className="w-full mt-6 font-bold" variant="accent">
                        <MessageSquare className="mr-2 rtl:ml-2 rtl:mr-0 h-5 w-5" /> {t('contactSeller')}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <AiSuggestion partName={part.name} carMake={part.make} carModel={part.model} carYear={String(part.year)} />
          </div>

          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">{t('sellerInfo')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-bold text-lg text-primary">{part.seller.name}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold">{part.seller.rating}</span>
                  <span className="text-sm text-muted-foreground">{t('reviews', {count: Math.floor(Math.random() * 50) + 5})}</span>
                </div>
                <Button variant="outline" className="w-full mt-4">{t('viewSellerProfile')}</Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                    <div>
                        <p className="font-semibold">{t('securePayment')}</p>
                        <p className="text-sm text-muted-foreground">{t('securePaymentDesc')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Truck className="h-8 w-8 text-primary" />
                    <div>
                        <p className="font-semibold">{t('fastDelivery')}</p>
                        <p className="text-sm text-muted-foreground">{t('fastDeliveryDesc')}</p>
                    </div>
                  </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">{t('contactSeller')}</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t('yourName')}</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div>
                    <Label htmlFor="email">{t('yourEmail')}</Label>
                    <Input id="email" type="email" placeholder="email@example.com" />
                  </div>
                   <div>
                    <Label htmlFor="message">{t('yourMessage')}</Label>
                    <Textarea id="message" placeholder={t('messagePlaceholder', { partName: part.name })} />
                  </div>
                  <Button className="w-full" variant="accent">{t('sendMessage')}</Button>
                </form>
              </CardContent>
            </Card>

          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-headline font-bold mb-8">{t('similarParts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedParts.map((p) => (
              <PartCard key={p.id} part={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
