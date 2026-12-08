import React, { createContext, useContext, useMemo, useState } from 'react';
import { Product, products } from '@/data/products';

type CartItem = { product: Product; quantity: number };

type AppContextValue = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
  cartCount: number;
  subtotal: number;
  couponDiscount: number;
  setCouponDiscount: (value: number) => void;
  profile: { name: string; email: string; mobile: string };
  setProfile: (profile: { name: string; email: string; mobile: string }) => void;
  user: { name: string; email: string } | null;
  setUser: (user: { name: string; email: string } | null) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([
    { product: products[0], quantity: 1 },
    { product: products[1], quantity: 2 },
  ]);
  const [wishlist, setWishlist] = useState<Product[]>([products[2], products[5], products[8]]);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [profile, setProfile] = useState({ name: 'Arjun Sharma', email: 'arjun@example.com', mobile: '+91 98765 43210' });
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const addToCart = (product: Product) => setCart((items) => {
    const found = items.find((item) => item.product.id === product.id);
    return found
      ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { product, quantity: 1 }];
  });
  const removeFromCart = (id: string) => setCart((items) => items.filter((item) => item.product.id !== id));
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(id);
    setCart((items) => items.map((item) => item.product.id === id ? { ...item, quantity } : item));
  };
  const toggleWishlist = (product: Product) => setWishlist((items) =>
    items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product]
  );
  const isWishlisted = (id: string) => wishlist.some((item) => item.id === id);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.product.discountedPrice * item.quantity, 0), [cart]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cart, wishlist, addToCart, removeFromCart, updateQuantity, toggleWishlist, isWishlisted,
    cartCount, subtotal, couponDiscount, setCouponDiscount, profile, setProfile, user, setUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
