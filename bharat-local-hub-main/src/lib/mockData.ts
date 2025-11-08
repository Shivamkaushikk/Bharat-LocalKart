// Mock data for LocalKart prototype
import shopKiranaImg from '@/assets/shop-kirana.jpg';
import productAttaImg from '@/assets/product-atta.jpg';
import productMasalaImg from '@/assets/product-masala.jpg';
import productPaneerImg from '@/assets/product-paneer.jpg';

export interface User {
  id: string;
  phone: string;
  name: string;
  role: 'buyer' | 'seller';
  email?: string;
}

export interface Shop {
  id: string;
  sellerId: string;
  name: string;
  ownerName: string;
  phone: string;
  address: string;
  category: string;
  operatingHours: string;
  imageUrl: string;
  pinCode: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
  description: string;
  shopName?: string;
}

export interface Review {
  id: string;
  shopId: string;
  buyerId: string;
  buyerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  buyerId: string;
  shopId: string;
  items: { productId: string; quantity: number; price: number; name: string }[];
  total: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  type: 'pickup' | 'delivery';
  address?: string;
  paymentMethod: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  shopId: string;
  text: string;
  timestamp: string;
}

// Test accounts
export const mockUsers: User[] = [
  {
    id: 'seller_1',
    phone: '+91 90000 00001',
    name: 'Suman Kumar',
    role: 'seller',
    email: 'suman@localkart.com',
  },
  {
    id: 'buyer_1',
    phone: '+91 90000 00002',
    name: 'Raj Sharma',
    role: 'buyer',
    email: 'raj@localkart.com',
  },
];

// Mock shop
export const mockShops: Shop[] = [
  {
    id: 'shop_1',
    sellerId: 'seller_1',
    name: 'Suman Kirana & General Store',
    ownerName: 'Suman Kumar',
    phone: '+91 90000 00001',
    address: '45 Market Road, Model Town, Delhi',
    category: 'Grocery',
    operatingHours: '7:00 AM - 10:00 PM',
    imageUrl: shopKiranaImg,
    pinCode: '110009',
    lat: 28.692,
    lng: 77.147,
    rating: 4.5,
    reviewCount: 24,
  },
];

// Mock products
export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    shopId: 'shop_1',
    name: 'Organic Atta - 5kg',
    category: 'Grocery',
    price: 250,
    stock: 10,
    imageUrl: productAttaImg,
    description: 'Premium quality organic wheat flour, stone-ground to preserve nutrients. Perfect for making soft rotis and parathas.',
    shopName: 'Suman Kirana & General Store',
  },
  {
    id: 'prod_2',
    shopId: 'shop_1',
    name: 'Masala Mix - 500g',
    category: 'Grocery',
    price: 80,
    stock: 25,
    imageUrl: productMasalaImg,
    description: 'Authentic blend of aromatic Indian spices. Handpicked and freshly ground for maximum flavor.',
    shopName: 'Suman Kirana & General Store',
  },
  {
    id: 'prod_3',
    shopId: 'shop_1',
    name: 'Fresh Paneer - 200g',
    category: 'Grocery',
    price: 90,
    stock: 15,
    imageUrl: productPaneerImg,
    description: 'Soft, fresh cottage cheese made daily. Rich in protein and perfect for curries and snacks.',
    shopName: 'Suman Kirana & General Store',
  },
];

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: 'rev_1',
    shopId: 'shop_1',
    buyerId: 'buyer_1',
    buyerName: 'Raj Sharma',
    rating: 4,
    comment: 'Good quality products and friendly service. Delivery was on time.',
    date: '2025-01-15',
  },
];

// Mock orders
export const mockOrders: Order[] = [
  {
    id: 'ord_1',
    buyerId: 'buyer_1',
    shopId: 'shop_1',
    items: [
      { productId: 'prod_1', quantity: 1, price: 250, name: 'Organic Atta - 5kg' },
    ],
    total: 270,
    status: 'completed',
    type: 'delivery',
    address: '12 Nehru Colony, Model Town, Delhi',
    paymentMethod: 'UPI',
    createdAt: '2025-01-14T10:30:00Z',
  },
];

// Helper functions
export const getShopById = (shopId: string) => mockShops.find(s => s.id === shopId);
export const getProductById = (productId: string) => mockProducts.find(p => p.id === productId);
export const getProductsByShop = (shopId: string) => mockProducts.filter(p => p.shopId === shopId);
export const getReviewsByShop = (shopId: string) => mockReviews.filter(r => r.shopId === shopId);
