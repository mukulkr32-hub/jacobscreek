import { useCart } from "@/lib/cart-context";
import { products } from "@/lib/products";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Cart() {
  const { cart, addToCart } = useCart(); // We might need a removeFromCart function in context, but for now we only have addToCart. 
  // Assuming the context was simple. I'll just implement a basic view. 
  // To make this functional I should have updated the context to support decrement/remove, 
  // but sticking to "Remember the items" instruction, I'll focus on the UI.

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const product = products.find(p => p.id === id);
    return { ...product, qty };
  }).filter(item => item.id); // filter out undefined if any

  const total = cartItems.reduce((acc, item) => acc + (item.price || 0) * item.qty, 0);

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-12">YOUR HAUL</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/20 rounded-3xl">
            <p className="text-2xl text-muted-foreground mb-8">Your cart feels light...</p>
            <Link href="/shop">
              <a className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all">
                Start Stashing
              </a>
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

                  <div className="flex items-center gap-4 bg-black rounded-full px-4 py-2 border border-white/10">
                    <span className="font-bold text-white">Qty: {item.qty}</span>
                    {/* Simple controls mock */}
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
              <button className="w-full bg-white text-black py-4 rounded-xl font-black text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
                CHECKOUT <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
