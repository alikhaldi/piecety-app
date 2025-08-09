"use client";

import Image from 'next/image';
import { Link } from 'next-intl/navigation';
import type { Part } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface PartCardProps {
  part: Part;
}

export function PartCard({ part }: PartCardProps) {
  const t = useTranslations('PartCard');

  return (
    <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        <Image
          src={part.imageUrl}
          alt={part.name}
          width={400}
          height={300}
          className="object-cover w-full h-48"
          data-ai-hint={part.dataAiHint}
        />
        <Badge variant="secondary" className="absolute top-2 right-2 rtl:left-2 rtl:right-auto">{part.category}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline mb-2 leading-tight h-14">
          <Link href={`/part/${part.id}`} className="hover:text-primary transition-colors">
            {part.name}
          </Link>
        </CardTitle>
        <div className="text-sm text-muted-foreground">
          <p>{part.make} {part.model} ({part.year})</p>
          <div className="flex items-center gap-1 mt-1">
            <p>{part.seller.name}</p>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              {part.seller.rating}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-2xl font-bold font-headline text-primary">{part.price.toFixed(2)} DZD</p>
        <Button asChild>
          <Link href={`/part/${part.id}`}>{t('view')}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
