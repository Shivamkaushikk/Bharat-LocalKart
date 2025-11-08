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
  {
    id: 'shop_2',
    sellerId: 'seller_2',
    name: 'Fresh Daily Fruits & Veggies',
    ownerName: 'Meera Gupta',
    phone: '+91 90000 00011',
    address: '12 Green Park Lane, Model Town, Delhi',
    category: 'Fruits & Vegetables',
    operatingHours: '6:30 AM - 9:30 PM',
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.695,
    lng: 77.151,
    rating: 4.7,
    reviewCount: 31,
  },
  {
    id: 'shop_4',
    sellerId: 'seller_4',
    name: 'Ayush Medical Store',
    ownerName: 'Ayush Verma',
    phone: '+91 90000 00013',
    address: '221 Hospital Road, Model Town, Delhi',
    category: 'Pharmacy',
    operatingHours: 'Open 24 hours',
    imageUrl: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.697,
    lng: 77.145,
    rating: 4.6,
    reviewCount: 42,
  },
  {
    id: 'shop_5',
    sellerId: 'seller_5',
    name: 'Delhi Stationery & Gifts',
    ownerName: 'Priya Jain',
    phone: '+91 90000 00014',
    address: '3 Community Center, Model Town, Delhi',
    category: 'Stationery',
    operatingHours: '9:00 AM - 9:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.689,
    lng: 77.149,
    rating: 4.1,
    reviewCount: 12,
  },
  {
    id: 'shop_8',
    sellerId: 'seller_8',
    name: 'Prime Electronics & Mobile',
    ownerName: 'Deepak Arora',
    phone: '+91 90000 00017',
    address: '88 Tech Street, Model Town, Delhi',
    category: 'Electronics',
    operatingHours: '10:00 AM - 9:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.698,
    lng: 77.156,
    rating: 4.3,
    reviewCount: 16,
  },
  {
    id: 'shop_9',
    sellerId: 'seller_9',
    name: 'Good Meat & Poultry',
    ownerName: 'Imran Khan',
    phone: '+91 90000 00018',
    address: '4 Market Corner, Model Town, Delhi',
    category: 'Meat & Seafood',
    operatingHours: '8:00 AM - 9:30 PM',
    imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.688,
    lng: 77.154,
    rating: 4.0,
    reviewCount: 10,
  },
  {
    id: 'shop_10',
    sellerId: 'seller_10',
    name: 'Glow Cosmetics & Beauty',
    ownerName: 'Neha Kaur',
    phone: '+91 90000 00019',
    address: '55 Fashion Plaza, Model Town, Delhi',
    category: 'Cosmetics',
    operatingHours: '10:00 AM - 9:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.707,
    lng: 77.143,
    rating: 4.5,
    reviewCount: 19,
  },
  {
    id: 'shop_11',
    sellerId: 'seller_11',
    name: 'Metro Hardware & Tools',
    ownerName: 'Vikas Patel',
    phone: '+91 90000 00020',
    address: '30 Industrial Lane, Model Town, Delhi',
    category: 'Hardware',
    operatingHours: '9:00 AM - 8:30 PM',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.696,
    lng: 77.138,
    rating: 4.1,
    reviewCount: 14,
  },
  {
    id: 'shop_12',
    sellerId: 'seller_12',
    name: 'Chai Junction',
    ownerName: 'Punit Roy',
    phone: '+91 90000 00021',
    address: '2 Tea Street, Model Town, Delhi',
    category: 'Cafe',
    operatingHours: '7:00 AM - 11:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    pinCode: '110009',
    lat: 28.691,
    lng: 77.158,
    rating: 4.6,
    reviewCount: 33,
  },
];

// Mock products
export const mockProducts: Product[] = [
  // shop_1 - Grocery
  { id: 'prod_1', shopId: 'shop_1', name: 'Organic Atta - 5kg', category: 'Grocery', price: 250, stock: 10, imageUrl: productAttaImg, description: 'Premium quality organic wheat flour, stone-ground to preserve nutrients. Perfect for making soft rotis and parathas.', shopName: 'Suman Kirana & General Store' },
  { id: 'prod_2', shopId: 'shop_1', name: 'Masala Mix - 500g', category: 'Grocery', price: 80, stock: 25, imageUrl: productMasalaImg, description: 'Authentic blend of aromatic Indian spices. Handpicked and freshly ground for maximum flavor.', shopName: 'Suman Kirana & General Store' },
  { id: 'prod_3', shopId: 'shop_1', name: 'Fresh Paneer - 200g', category: 'Grocery', price: 90, stock: 15, imageUrl: productPaneerImg, description: 'Soft, fresh cottage cheese made daily. Rich in protein and perfect for curries and snacks.', shopName: 'Suman Kirana & General Store' },

  // shop_2 - Fruits & Vegetables
  { id: 'prod_4', shopId: 'shop_2', name: 'Bananas - 1 Dozen', category: 'Fruits & Vegetables', price: 60, stock: 40, imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=1200&auto=format&fit=crop', description: 'Fresh ripe bananas sourced from local farms.', shopName: 'Fresh Daily Fruits & Veggies' },
  { id: 'prod_5', shopId: 'shop_2', name: 'Tomatoes - 1 kg', category: 'Fruits & Vegetables', price: 45, stock: 50, imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1200&auto=format&fit=crop', description: 'Juicy red tomatoes perfect for curries and salads.', shopName: 'Fresh Daily Fruits & Veggies' },


  // shop_4 - Pharmacy
  { id: 'prod_8', shopId: 'shop_4', name: 'Paracetamol 650mg (15 tabs)', category: 'Pharmacy', price: 35, stock: 100, imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200&auto=format&fit=crop', description: 'Pain and fever relief tablets.', shopName: 'Ayush Medical Store' },
  { id: 'prod_9', shopId: 'shop_4', name: 'Hand Sanitizer - 500ml', category: 'Pharmacy', price: 120, stock: 60, imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format&fit=crop', description: 'Alcohol-based sanitizer for germ protection.', shopName: 'Ayush Medical Store' },

  // shop_5 - Stationery
  { id: 'prod_10', shopId: 'shop_5', name: 'A4 Notebook - 200 pages', category: 'Stationery', price: 60, stock: 80, imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop', description: 'Ruled notebook with premium quality paper.', shopName: 'Delhi Stationery & Gifts' },
  { id: 'prod_11', shopId: 'shop_5', name: 'Gel Pen Set (Pack of 10)', category: 'Stationery', price: 120, stock: 40, imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=1200&auto=format&fit=crop', description: 'Smooth writing gel pens in assorted colors.', shopName: 'Delhi Stationery & Gifts' },



  // shop_8 - Electronics
  { id: 'prod_16', shopId: 'shop_8', name: 'Wired Earphones', category: 'Electronics', price: 399, stock: 50, imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop', description: 'Comfortable earphones with clear sound.', shopName: 'Prime Electronics & Mobile' },
  { id: 'prod_17', shopId: 'shop_8', name: 'Power Bank 10000mAh', category: 'Electronics', price: 1299, stock: 20, imageUrl: 'https://images.unsplash.com/photo-1609592806763-4b0b5464e4b5?q=80&w=1200&auto=format&fit=crop', description: 'Fast-charging compact power bank.', shopName: 'Prime Electronics & Mobile' },

  // shop_9 - Meat & Seafood
  { id: 'prod_18', shopId: 'shop_9', name: 'Chicken Breast - 1kg', category: 'Meat & Seafood', price: 280, stock: 18, imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=1200&auto=format&fit=crop', description: 'Fresh, skinless chicken breast.', shopName: 'Good Meat & Poultry' },
  { id: 'prod_19', shopId: 'shop_9', name: 'Rohu Fish - 1kg', category: 'Meat & Seafood', price: 320, stock: 10, imageUrl: 'https://images.unsplash.com/photo-1535140728325-781d5ecd3c9d?q=80&w=1200&auto=format&fit=crop', description: 'Locally sourced fresh rohu fish.', shopName: 'Good Meat & Poultry' },

  // shop_10 - Cosmetics
  { id: 'prod_20', shopId: 'shop_10', name: 'Gentle Face Wash - 150ml', category: 'Cosmetics', price: 180, stock: 45, imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop', description: 'Daily cleanser suitable for all skin types.', shopName: 'Glow Cosmetics & Beauty' },
  { id: 'prod_21', shopId: 'shop_10', name: 'Matte Lipstick', category: 'Cosmetics', price: 399, stock: 30, imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop', description: 'Long-lasting matte finish lipstick.', shopName: 'Glow Cosmetics & Beauty' },

  // shop_11 - Hardware
  { id: 'prod_22', shopId: 'shop_11', name: 'Steel Hammer', category: 'Hardware', price: 220, stock: 25, imageUrl: 'https://images.unsplash.com/photo-1609010697446-11f2155278f0?q=80&w=1200&auto=format&fit=crop', description: 'Durable claw hammer for home use.', shopName: 'Metro Hardware & Tools' },
  { id: 'prod_23', shopId: 'shop_11', name: 'Screwdriver Set (6 pcs)', category: 'Hardware', price: 260, stock: 20, imageUrl: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=1200&auto=format&fit=crop', description: 'Magnetic tip screwdrivers in a set.', shopName: 'Metro Hardware & Tools' },

  // shop_12 - Cafe
  { id: 'prod_24', shopId: 'shop_12', name: 'Masala Chai (2 cups)', category: 'Cafe', price: 50, stock: 60, imageUrl: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=1200&auto=format&fit=crop', description: 'Spiced Indian tea brewed fresh.', shopName: 'Chai Junction' },
  { id: 'prod_25', shopId: 'shop_12', name: 'Veg Puff (2 pcs)', category: 'Cafe', price: 60, stock: 40, imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop', description: 'Crispy puff pastry stuffed with veggies.', shopName: 'Chai Junction' },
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
