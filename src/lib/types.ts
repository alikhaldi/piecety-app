export interface Part {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  make: string;
  model: string;
  year: number;
  seller: {
    name: string;
    rating: number;
  };
  stock: number;
  dataAiHint: string;
}
