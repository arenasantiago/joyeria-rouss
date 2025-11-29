export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'rings' | 'necklaces' | 'bracelets' | 'earrings' | 'sets';
  material: '925' | '950' | 'mixed';
  images: string[];
  stock: number;
  featured: boolean;
  weight?: number; // En gramos
  dimensions?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
  paymentMethod: 'webpay' | 'transfer' | 'cash';
  createdAt: Date;
  updatedAt?: Date;
  trackingNumber?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
  createdAt: Date;
}
