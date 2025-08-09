import type { Part } from './types';

export const makes = [
  'Renault', 'Peugeot', 'Citroen', 'BMW', 'Mercedes-Benz', 
  'Volkswagen', 'Audi', 'Ford', 'Toyota', 'Honda'
];

export const modelsByMake: { [key: string]: string[] } = {
  'Renault': ['Clio', 'Megane', 'Captur'],
  'Peugeot': ['208', '308', '2008', '3008'],
  'Citroen': ['C3', 'C4', 'C5 Aircross'],
  'BMW': ['Series 3', 'Series 5', 'X5'],
  'Mercedes-Benz': ['Classe A', 'Classe C', 'GLC'],
  'Volkswagen': ['Golf', 'Polo', 'Tiguan'],
  'Audi': ['A3', 'A4', 'Q5'],
  'Ford': ['Fiesta', 'Focus', 'Puma'],
  'Toyota': ['Yaris', 'Corolla', 'RAV4'],
  'Honda': ['Civic', 'Jazz', 'CR-V']
};

export const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

export const categories = [
  { name: 'Freinage', icon: 'Wrench' },
  { name: 'Suspension', icon: 'Wrench' },
  { name: 'Moteur', icon: 'Wrench' },
  { name: 'Carrosserie', icon: 'Wrench' },
  { name: 'Électricité', icon: 'Wrench' },
  { name: 'Pneus et Jantes', icon: 'Wrench' }
];

export const parts: Part[] = [
  {
    id: '1',
    name: 'Plaquettes de frein avant Brembo',
    description: 'Jeu de 4 plaquettes de frein avant haute performance. Compatibles avec de nombreux modèles.',
    price: 59.99,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'brake pads',
    category: 'Freinage',
    make: 'Renault',
    model: 'Clio',
    year: 2018,
    seller: { name: 'PiècesAuto Rapides', rating: 4.8 },
    stock: 15
  },
  {
    id: '2',
    name: 'Filtre à huile Bosch',
    description: 'Filtre à huile de qualité origine pour une protection optimale du moteur.',
    price: 12.50,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'oil filter',
    category: 'Moteur',
    make: 'Volkswagen',
    model: 'Golf',
    year: 2020,
    seller: { name: 'MecaDiscount', rating: 4.7 },
    stock: 42
  },
  {
    id: '3',
    name: 'Amortisseurs arrière Monroe',
    description: 'Paire d\'amortisseurs à gaz pour un confort et une tenue de route restaurés.',
    price: 129.00,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'shock absorber',
    category: 'Suspension',
    make: 'Peugeot',
    model: '308',
    year: 2019,
    seller: { name: 'SuspensionPro', rating: 4.9 },
    stock: 8
  },
  {
    id: '4',
    name: 'Phare avant droit Valeo',
    description: 'Phare halogène complet, prêt à monter. Qualité équivalente à l\'origine.',
    price: 89.90,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'headlight car',
    category: 'Électricité',
    make: 'BMW',
    model: 'Series 3',
    year: 2017,
    seller: { name: 'LightCar', rating: 4.6 },
    stock: 5
  },
  {
    id: '5',
    name: 'Pare-chocs avant',
    description: 'Pare-chocs avant à peindre. S\'adapte parfaitement à votre véhicule.',
    price: 150.00,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'car bumper',
    category: 'Carrosserie',
    make: 'Ford',
    model: 'Fiesta',
    year: 2021,
    seller: { name: 'Carrosserie Center', rating: 4.5 },
    stock: 11
  },
  {
    id: '6',
    name: 'Kit de distribution Gates',
    description: 'Kit complet avec courroie, galets et pompe à eau. Pour un remplacement serein.',
    price: 210.00,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'timing belt',
    category: 'Moteur',
    make: 'Audi',
    model: 'A3',
    year: 2016,
    seller: { name: 'MecaDiscount', rating: 4.7 },
    stock: 7
  },
  {
    id: '7',
    name: 'Batterie Varta Blue Dynamic',
    description: 'Batterie 12V 74Ah 680A. Fiabilité et puissance de démarrage exceptionnelles.',
    price: 95.00,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'car battery',
    category: 'Électricité',
    make: 'Mercedes-Benz',
    model: 'Classe C',
    year: 2018,
    seller: { name: 'PiècesAuto Rapides', rating: 4.8 },
    stock: 25
  },
  {
    id: '8',
    name: 'Jante alliage 17" Dezent',
    description: 'Jante en alliage léger, design sportif. Vendue à l\'unité.',
    price: 115.00,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'alloy wheel',
    category: 'Pneus et Jantes',
    make: 'Toyota',
    model: 'Corolla',
    year: 2022,
    seller: { name: 'WheelStyle', rating: 4.9 },
    stock: 16
  }
];
