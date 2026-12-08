export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  originalPrice: number;
  discountedPrice: number;
  rating: number;
  reviewCount: number;
  discount: number;
  specifications: Record<string, string>;
  stockStatus: 'In Stock' | 'Out of Stock';
};

export const products: Product[] = [
  {
    id: 'havells-fan', name: 'Havells Enticer 1200mm Ceiling Fan', brand: 'Havells',
    category: 'Fans', description: 'A premium energy-efficient ceiling fan with smooth, quiet operation and a rich metallic finish.',
    image: 'https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 3499, discountedPrice: 2799, rating: 4.8, reviewCount: 1248, discount: 20,
    specifications: { 'Sweep Size': '1200 mm', 'Power': '56 W', 'Speed': '230 RPM', 'Warranty': '2 years' }, stockStatus: 'In Stock',
  },
  {
    id: 'philips-bulb', name: 'Philips LED 9W Cool Daylight Bulb', brand: 'Philips',
    category: 'Lighting', description: 'Long-life LED bulb delivering bright, flicker-free daylight illumination.',
    image: 'https://images.unsplash.com/photo-1536205612212-e8e7b6b3b1e4?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1536205612212-e8e7b6b3b1e4?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 249, discountedPrice: 189, rating: 4.7, reviewCount: 3284, discount: 24,
    specifications: { Wattage: '9 W', 'Base': 'B22', 'Lifetime': '15000 hrs', 'Color': '6500K' }, stockStatus: 'In Stock',
  },
  {
    id: 'anchor-switch', name: 'Anchor Roma Modular Switch 6A', brand: 'Anchor',
    category: 'Switches', description: 'A safe and stylish modular switch designed for reliable everyday operation.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 180, discountedPrice: 139, rating: 4.5, reviewCount: 842, discount: 23,
    specifications: { Rating: '6A', 'Finish': 'White', Type: 'Modular', Warranty: '5 years' }, stockStatus: 'In Stock',
  },
  {
    id: 'polycab-wire', name: 'Polycab 1.5 sq mm FR PVC Wire 90m', brand: 'Polycab',
    category: 'Electrical Wires', description: 'Flame-retardant copper wire for safe domestic wiring applications.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 2150, discountedPrice: 1799, rating: 4.6, reviewCount: 2106, discount: 16,
    specifications: { 'Conductor': 'Copper', 'Size': '1.5 sq mm', 'Length': '90 m', 'Insulation': 'FR PVC' }, stockStatus: 'In Stock',
  },
  {
    id: 'crompton-exhaust', name: 'Crompton Brisk Air 150mm Exhaust Fan', brand: 'Crompton',
    category: 'Fans', description: 'High-airflow exhaust fan with a rust-resistant body for kitchens and bathrooms.',
    image: 'https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 1899, discountedPrice: 1499, rating: 4.4, reviewCount: 696, discount: 21,
    specifications: { 'Sweep': '150 mm', 'Airflow': '210 m3/hr', 'Speed': '1350 RPM', Warranty: '2 years' }, stockStatus: 'In Stock',
  },
  {
    id: 'syska-panel', name: 'Syska 12W Slim LED Panel Light', brand: 'Syska',
    category: 'Lighting', description: 'Ultra-slim recessed panel light with uniform, glare-free illumination.',
    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 899, discountedPrice: 649, rating: 4.6, reviewCount: 1532, discount: 28,
    specifications: { Wattage: '12 W', 'Cut-out': '145 mm', 'Color': '6500K', Warranty: '2 years' }, stockStatus: 'In Stock',
  },
  {
    id: 'schneider-mcb', name: 'Schneider Easy9 32A Single Pole MCB', brand: 'Schneider',
    category: 'Switchgear', description: 'Compact circuit breaker offering dependable overload and short-circuit protection.',
    image: 'https://images.unsplash.com/photo-1544724569-5ed152b0a6c9?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1544724569-5ed152b0a6c9?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 599, discountedPrice: 449, rating: 4.8, reviewCount: 774, discount: 25,
    specifications: { Rating: '32A', Poles: '1P', Curve: 'C', Breaking: '10kA' }, stockStatus: 'In Stock',
  },
  {
    id: 'vguard-battery', name: 'V-Guard 150Ah Tall Tubular Battery', brand: 'V-Guard',
    category: 'Batteries', description: 'Deep-cycle tubular battery engineered for long backup and reliable performance.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 16999, discountedPrice: 14499, rating: 4.7, reviewCount: 925, discount: 15,
    specifications: { Capacity: '150Ah', Type: 'Tall Tubular', Voltage: '12V', Warranty: '36 months' }, stockStatus: 'In Stock',
  },
  {
    id: 'bosch-drill', name: 'Bosch GSB 500 RE Impact Drill 500W', brand: 'Bosch',
    category: 'Tools', description: 'Compact professional impact drill for masonry, wood and metal applications.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 4999, discountedPrice: 3999, rating: 4.7, reviewCount: 1102, discount: 20,
    specifications: { Power: '500 W', Chuck: '13 mm', Speed: '3000 RPM', Warranty: '6 months' }, stockStatus: 'In Stock',
  },
  {
    id: 'finolex-cable', name: 'Finolex 4 sq mm FR Copper Cable 100m', brand: 'Finolex',
    category: 'Cables', description: 'Heavy-duty flame-retardant copper cable for residential and commercial wiring.',
    image: 'https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?auto=format&fit=crop&w=900&q=85'],
    originalPrice: 5600, discountedPrice: 4699, rating: 4.5, reviewCount: 687, discount: 16,
    specifications: { Conductor: 'Copper', Size: '4 sq mm', Length: '100 m', Type: 'FR' }, stockStatus: 'In Stock',
  },
];

export const categories = [
  { name: 'Electrical Wires', icon: 'flash', count: 24 },
  { name: 'Switches', icon: 'toggle-on', count: 38 },
  { name: 'Lighting', icon: 'lightbulb-o', count: 62 },
  { name: 'Fans', icon: 'wind', count: 18 },
  { name: 'Switchgear', icon: 'shield', count: 31 },
  { name: 'Batteries', icon: 'battery-full', count: 20 },
  { name: 'Tools', icon: 'wrench', count: 44 },
  { name: 'Cables', icon: 'plug', count: 27 },
];
