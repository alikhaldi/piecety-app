
"use client";

import { useEffect, useState } from 'react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Part } from '@/lib/types';
import { PartCard } from '@/components/part-card';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { categories, makes } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2 } from 'lucide-react';
import { locales } from '@/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function PartsPage() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const t = useTranslations('Home');
  const tCat = useTranslations('Categories');

  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [make, setMake] = useState('all');
  const [priceRange, setPriceRange] = useState<[number]>([500]);
  const [condition, setCondition] = useState('all');
  const [location, setLocation] = useState('');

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
        if (priceRange[0] < 500) {
            partsQuery = query(partsQuery, where("price", "<=", priceRange[0]));
        }
        if (condition !== 'all') {
            partsQuery = query(partsQuery, where("condition", "==", condition));
        }
        if (location) {
            partsQuery = query(partsQuery, where("location", ">=", location), where("location", "<=", location + '\uf8ff'));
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
  }, [category, make, priceRange, condition, location]);
  
  const handleResetFilters = () => {
    setCategory('all');
    setMake('all');
    setPriceRange([500]);
    setCondition('all');
    setLocation('');
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="sticky top-20">
            <h2 className="text-2xl font-headline font-bold mb-4">Filters</h2>
            <div className="space-y-6">
                <div>
                    <Label>Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {categories.map(cat => (
                                <SelectItem key={cat.name} value={cat.name}>{tCat(cat.name as any)}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>Make</Label>
                    <Select value={make} onValueChange={setMake}>
                        <SelectTrigger><SelectValue placeholder="Select Make" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Makes</SelectItem>
                            {makes.map(m => (
                                <SelectItem key={m} value={m}>{m}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label>Price up to: {priceRange[0] < 500 ? `${priceRange[0]} DZD` : 'Any'}</Label>
                    <Slider
                        defaultValue={[500]}
                        max={500}
                        step={10}
                        onValueChange={(value: number[]) => setPriceRange(value as [number])}
                    />
                </div>
                <div>
                    <Label>Condition</Label>
                    <RadioGroup value={condition} onValueChange={setCondition} className="flex space-x-4 pt-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="all" id="all" /><Label htmlFor="all" className="font-normal">All</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="new" id="new" /><Label htmlFor="new" className="font-normal">New</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="used" id="used" /><Label htmlFor="used" className="font-normal">Used</Label></div>
                    </RadioGroup>
                </div>
                 <div>
                    <Label>Location</Label>
                    <Input placeholder="Enter a city" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
                 <Button onClick={handleResetFilters} variant="outline" className="w-full">Reset Filters</Button>
            </div>
          </div>
        </aside>
        <main className="md:col-span-3">
          <h1 className="text-3xl font-headline font-bold mb-8">Browse All Parts</h1>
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
              <p className="text-xl text-muted-foreground">No parts found matching your criteria.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
