export type ProductCategory = 'e-liquids' | 'salt-nicotine' | 'disposables';

export interface Product {
  id: string;
  category: ProductCategory;
  brand: string;
  title: string;
  price: number;
  pricePrefix?: string;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  description: string;
  volume?: string;
  defaultFeaturedAction?: boolean;
}

export interface CategoryItem {
  id: string;
  label: string;
  image: string;
  targetCategory: string;
}

export interface NavItem {
  label: string;
  hasDropdown: boolean;
  filterKey?: string;
  subItems?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatar: string;
}

export type AppRoute =
  | 'home'
  | 'e-liquids'
  | 'salt-nicotine'
  | 'disposables'
  | 'brands'
  | 'clearance'
  | 'login'
  | 'signup';
