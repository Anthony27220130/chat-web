export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  sizes: string[];
  colors: string[];
  stock: number;
  featured?: boolean;
}

export type Category = 'men' | 'women' | 'accessories';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  items: CartItem[];
  total: number;
  customerInfo: CustomerInfo;
  orderDate: Date;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}
