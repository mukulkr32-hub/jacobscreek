import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

type CartContextType = {
  cart: Record<string, number>; // id -> quantity
  addToCart: (product: { id: string; name: string; price: number }) => void;
  cartCount: number;
  getCartItems: () => string[];
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});

  const addToCart = (product: { id: string; name: string; price: number }) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
    
    // Show toast notification (mimicking the user's raw JS implementation but using Sonner)
    toast.success(`${product.name} added`, {
      style: {
        background: '#6a8f68',
        color: '#fff',
        border: 'none',
      }
    });
  };

  const cartCount = Object.values(cart).reduce((s, n) => s + n, 0);

  const getCartItems = () => {
    // We need product names here, so we might need to pass them or store them.
    // For simplicity in this specific request which separates data, 
    // we will store names in the cart or just return IDs and quantities if names aren't available.
    // Actually, let's store a separate lookup if needed, but for now, 
    // the user's snippet looks up the product list. 
    // We'll make the consumer handle the name lookup or simple ID string.
    return Object.entries(cart).map(([id, qty]) => `${id} x ${qty}`);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, cartCount, getCartItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
