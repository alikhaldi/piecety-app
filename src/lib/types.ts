
export interface Part {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  make: string;
  model: string;
  year: number;
  seller: {
    name: string;
    rating: number;
  };
  stock: number;
  imageUrl: string;
  imageUrls?: string[];
  dataAiHint: string;
  condition: 'new' | 'used';
  location: string;
  state: string;
  city: string;
  createdAt: any;
}
