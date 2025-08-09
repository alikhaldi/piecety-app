import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import { PartCard } from '@/components/part-card';
import { parts, categories } from '@/lib/data';
import { HomePageClient } from '@/components/home-page-client';
 
export default function Home() {
  notFound();
}
