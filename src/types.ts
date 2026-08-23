export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  specs: Record<string, string>;
  badge?: string;
  isFlashDeal?: boolean;
  isSale?: boolean;
  shortSpec?: string;
  discountPercent?: number;
  inStock: boolean;
  stockCount: number;
  dubaiDelivery: string;
  warranty: string;
  colors?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  itemCount: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  landmarks: string;
  isFlagship?: boolean;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';
  onlyInStock: boolean;
  onlyDeals: boolean;
}
