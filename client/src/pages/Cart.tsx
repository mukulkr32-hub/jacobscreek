import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Minus, Plus, Trash2, ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";

interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
  category: string;
  image: string;
  color?: string;
  sellingPoints?: string[];
  active?: boolean;
}

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const product = products.find(p => p.id === id);
    return product ? { ...product, qty } : null;
  }).filter(Boolean) as (Product & { qty: number })[];

  const total = cartItems.reduce((acc, item) => acc + (item.price || 0) * item.qty, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-32 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-12">YOUR HAUL</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/20 rounded-3xl">
            <p className="text-2xl text-muted-foreground mb-8">Your cart feels light...</p>
            <Link href="/shop" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all inline-block">
              Start Stashing
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-card border border-white/5 p-6 rounded-2xl flex items-center gap-6">
                  <div className="w-24 h-24 bg-black/50 rounded-xl p-2 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-bold text-white mb-1">{item.name}</h3>
                    <p className="text-primary font-bold">₹{item.price}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-3 bg-black rounded-full px-3 py-2 border border-white/10">
                      <button 
                        onClick={() => updateQuantity(item.id!, item.qty - 1)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="w-4 h-4 text-white" />
                      </button>
                      <span className="font-bold text-white min-w-[24px] text-center">{item.qty}</span>
                      <button 
                        onClick={() => updateQuantity(item.id!, item.qty + 1)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id!)}
                      className="w-10 h-10 rounded-full bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-colors"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card border border-white/5 p-8 rounded-3xl h-fit">
              <h3 className="text-2xl font-bold text-white mb-6">Summary</h3>
              <div className="space-y-4 mb-8 border-b border-white/10 pb-8">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-primary">FREE</span>
                </div>
              </div>
              <div className="flex justify-between text-2xl font-black text-white mb-8">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              <Link href="/checkout" className="w-full bg-white text-black py-4 rounded-xl font-black text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2" data-testid="button-checkout">
                CHECKOUT <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
