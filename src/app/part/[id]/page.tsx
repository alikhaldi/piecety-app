import { notFound } from 'next/navigation';

export default function PartDetailPage({ params }: { params: { id: string } }) {
  notFound();
}
