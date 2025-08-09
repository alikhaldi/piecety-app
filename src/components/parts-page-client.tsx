
"use client";

import { useEffect, useState } from 'react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Part } from '@/lib/types';
import { PartCard } from '@/components/part-card';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { categories, makes } from '@/lib/data';
import { algeria_states, citiesByState } from '@/lib/locations';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2 } from 'lucide-react';

export function PartsPageClient() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const tCat = useTranslations('Categories');
  const tBrowser = useTranslations('PartsBrowser');

  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [make, setMake] = useState('all');
  const [priceRange, setPriceRange] = useState<[number]>([50000]);
  const [condition, setCondition] = useState('all');
  const [state, setState] = useState('all');
  const [city, setCity] = useState('all');

  useEffect(() => {
    const fetchParts = async () => {
      setLoading(true);
      try {
        let partsQuery = query(collection(db, "parts"), orderBy("createdAt", "desc"));

        if (category !== 'all') {
          partsQuery = query(partsQuery, where("category", "==", category));
        }
        if (make !== 'all') {
          partsQuery = query(partsQuery, where("make", "==", make));
        }
        if (priceRange[0] < 50000) {
            partsQuery = query(partsQuery, where("price", "<=", priceRange[0]));
        }
        if (condition !== 'all') {
            partsQuery = query(partsQuery, where("condition", "==", condition));
        }
        if (state !== 'all') {
            partsQuery = query(partsQuery, where("state", "==", state));
        }
        if (city !== 'all') {
            partsQuery = query(partsQuery, where("city", "==", city));
        }

        const querySnapshot = await getDocs(partsQuery);
        const partsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Part));
        setParts(partsData);
      } catch (error) {
        console.error("Error fetching parts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchParts();
  }, [category, make, priceRange, condition, state, city]);
  
  const handleResetFilters = () => {
    setCategory('all');
    setMake('all');
    setPriceRange([50000]);
    setCondition('all');
    setState('all');
    setCity('all');
  };

  const handleStateChange = (newState: string) => {
    setState(newState);
    setCity('all');
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="sticky top-20">
            <h2 className="text-2xl font-headline font-bold mb-4">{tBrowser('filtersTitle')}</h2>
            <div className="space-y-6">
                <div>
                    <Label>{tBrowser('categoryLabel')}</Label>
                    <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger><SelectValue placeholder={tBrowser('categoryPlaceholder')} /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{tBrowser('allCategories')}</SelectItem>
                            {categories.map(cat => (
                                <SelectItem key={cat.name} value={cat.name}>{tCat(cat.name as any)}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>{tBrowser('makeLabel')}</Label>
                    <Select value={make} onValueChange={setMake}>
                        <SelectTrigger><SelectValue placeholder={tBrowser('makePlaceholder')} /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{tBrowser('allMakes')}</SelectItem>
                            {makes.map(m => (
                                <SelectItem key={m} value={m}>{m}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label>{tBrowser('priceLabel', { price: priceRange[0] < 50000 ? `${priceRange[0]} DZD` : tBrowser('priceAny') })}</Label>
                    <Slider
                        defaultValue={[50000]}
                        max={50000}
                        step={1000}
                        onValueChange={(value: number[]) => setPriceRange(value as [number])}
                    />
                </div>
                <div>
                    <Label>{tBrowser('conditionLabel')}</Label>
                    <RadioGroup value={condition} onValueChange={setCondition} className="flex space-x-4 pt-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="all" id="all" /><Label htmlFor="all" className="font-normal">{tBrowser('conditionAll')}</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="new" id="new" /><Label htmlFor="new" className="font-normal">{tBrowser('conditionNew')}</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="used" id="used" /><Label htmlFor="used" className="font-normal">{tBrowser('conditionUsed')}</Label></div>
                    </RadioGroup>
                </div>
                 <div className="space-y-2">
                    <Label>{tBrowser('locationLabel')}</Label>
                     <Select value={state} onValueChange={handleStateChange}>
                        <SelectTrigger><SelectValue placeholder={tBrowser('statePlaceholder')} /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{tBrowser('allStates')}</SelectItem>
                            {algeria_states.map(s => (
                                <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={city} onValueChange={setCity} disabled={state === 'all'}>
                        <SelectTrigger><SelectValue placeholder={tBrowser('cityPlaceholder')} /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{tBrowser('allCities')}</SelectItem>
                            {citiesByState[state]?.map(c => (
                                <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <Button onClick={handleResetFilters} variant="outline" className="w-full">{tBrowser('resetButton')}</Button>
            </div>
          </div>
        </aside>
        <main className="md:col-span-3">
          <h1 className="text-3xl font-headline font-bold mb-8">{tBrowser('browseTitle')}</h1>
          {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : parts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {parts.map((part) => (
                <PartCard key={part.id} part={part} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">{tBrowser('noResults')}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
