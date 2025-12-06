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
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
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
    
    toast.success(`${product.name} added to stash!`, {
      style: {
        background: '#FF5722',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
        fontWeight: 'bold',
      },
      description: "Check your haul in the cart.",
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => ({
      ...prev,
      [id]: quantity,
    }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
    toast.success("Item removed from cart");
  };

  const clearCart = () => {
    setCart({});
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
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, getCartItems }}>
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
