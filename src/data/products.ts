export interface Product {
  id: string;
  name: string;
  types: string[];
  priceFrom: number;
  priceUnit: string;
  icon: string;
  baseWidth: number;
  baseHeight: number;
  pricePerM2: number;
}

export const products: Product[] = [
  {
    id: 'pintu-swing',
    name: 'Pintu Swing',
    types: ['Single', 'Double'],
    priceFrom: 900000,
    priceUnit: '/unit',
    icon: '🚪',
    baseWidth: 0.9,
    baseHeight: 2.1,
    pricePerM2: 950000,
  },
  {
    id: 'pintu-sliding',
    name: 'Pintu Sliding',
    types: ['2 daun', '3 daun'],
    priceFrom: 1400000,
    priceUnit: '/unit',
    icon: '🚪',
    baseWidth: 1.5,
    baseHeight: 2.1,
    pricePerM2: 1400000,
  },
  {
    id: 'pintu-folding',
    name: 'Pintu Folding',
    types: ['4 daun', '6 daun'],
    priceFrom: 1800000,
    priceUnit: '/unit',
    icon: '🚪',
    baseWidth: 1.8,
    baseHeight: 2.1,
    pricePerM2: 1800000,
  },
  {
    id: 'jendela-casement',
    name: 'Jendela Casement',
    types: ['Single', 'Double'],
    priceFrom: 650000,
    priceUnit: '/unit',
    icon: '🪟',
    baseWidth: 0.8,
    baseHeight: 1.2,
    pricePerM2: 650000,
  },
  {
    id: 'jendela-awning',
    name: 'Jendela Awning',
    types: ['Standard'],
    priceFrom: 700000,
    priceUnit: '/unit',
    icon: '🪟',
    baseWidth: 0.9,
    baseHeight: 0.6,
    pricePerM2: 700000,
  },
  {
    id: 'jendela-sliding',
    name: 'Jendela Sliding',
    types: ['2 daun', '3 daun'],
    priceFrom: 600000,
    priceUnit: '/unit',
    icon: '🪟',
    baseWidth: 1.0,
    baseHeight: 1.2,
    pricePerM2: 600000,
  },
  {
    id: 'jendela-fixed',
    name: 'Jendela Fixed',
    types: ['Tanpa buka'],
    priceFrom: 450000,
    priceUnit: '/unit',
    icon: '🪟',
    baseWidth: 1.0,
    baseHeight: 1.2,
    pricePerM2: 450000,
  },
  {
    id: 'partisi',
    name: 'Partisi UPVC',
    types: ['Panel', 'Kaca', 'Kombinasi'],
    priceFrom: 850000,
    priceUnit: '/m²',
    icon: '🏗️',
    baseWidth: 2.0,
    baseHeight: 2.4,
    pricePerM2: 850000,
  },
];

export const buildingMultiplier: Record<string, number> = {
  rumah: 1.0,
  apartemen: 1.1,
  ruko: 1.2,
  hotel: 1.3,
};

export const locationMultiplier: Record<string, number> = {
  jabodetabek: 1.0,
  bandung: 1.05,
  surabaya: 1.08,
  'jawa-lain': 1.1,
  'luar-jawa': 1.2,
};
