// LocalStorage utilities for prototype

const STORAGE_KEYS = {
  CURRENT_USER: 'localkart_current_user',
  CART: 'localkart_cart',
  PRODUCTS: 'localkart_products',
  SHOPS: 'localkart_shops',
  ORDERS: 'localkart_orders',
  REVIEWS: 'localkart_reviews',
  MESSAGES: 'localkart_messages',
};

export const storage = {
  getCurrentUser: () => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },
  
  setCurrentUser: (user: any) => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  },
  
  clearCurrentUser: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },
  
  getCart: () => {
    const data = localStorage.getItem(STORAGE_KEYS.CART);
    return data ? JSON.parse(data) : [];
  },
  
  setCart: (cart: any[]) => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  },
  
  clearCart: () => {
    localStorage.removeItem(STORAGE_KEYS.CART);
  },
  
  getProducts: () => {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  },
  
  setProducts: (products: any[]) => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },
  
  getShops: () => {
    const data = localStorage.getItem(STORAGE_KEYS.SHOPS);
    return data ? JSON.parse(data) : [];
  },
  
  setShops: (shops: any[]) => {
    localStorage.setItem(STORAGE_KEYS.SHOPS, JSON.stringify(shops));
  },
  
  getOrders: () => {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  },
  
  setOrders: (orders: any[]) => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  },
  
  addOrder: (order: any) => {
    const orders = storage.getOrders();
    orders.push(order);
    storage.setOrders(orders);
  },
  
  getReviews: () => {
    const data = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return data ? JSON.parse(data) : [];
  },
  
  setReviews: (reviews: any[]) => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  },
  
  addReview: (review: any) => {
    const reviews = storage.getReviews();
    reviews.push(review);
    storage.setReviews(reviews);
  },
  
  getMessages: () => {
    const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return data ? JSON.parse(data) : [];
  },
  
  setMessages: (messages: any[]) => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  },
  
  addMessage: (message: any) => {
    const messages = storage.getMessages();
    messages.push(message);
    storage.setMessages(messages);
  },
};
