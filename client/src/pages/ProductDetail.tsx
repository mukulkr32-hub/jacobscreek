import { useCart } from "@/lib/cart-context";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Star, Truck, ShieldCheck, Loader2 } from "lucide-react";
import NotFound from "./not-found";
import { useState, useEffect } from "react";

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

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      if (!params?.id) return;
      try {
        const res = await fetch(`/api/products/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProduct();
  }, [params?.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) return <NotFound />;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        <Link href="/shop">
          <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </a>
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square bg-card rounded-[3rem] border border-white/5 flex items-center justify-center p-12 group overflow-hidden"
          >
            <div 
              className="absolute inset-0 opacity-20 blur-3xl transition-all duration-1000 group-hover:opacity-40"
              style={{ backgroundColor: product.color || "#FF5722" }} 
            />
            <motion.img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
               <span className="px-3 py-1 rounded-full border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest">
                 {product.category}
               </span>
               <div className="flex text-yellow-500">
                 {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
               </div>
               <span className="text-muted-foreground text-sm">(128 Reviews)</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-3xl font-bold text-primary mb-8">₹{product.price}</p>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 border-l-2 border-white/10 pl-6">
              {product.desc} Experience the perfect crunch with our signature roasting process. 
              Packed with nutrition and bold flavors that keep you coming back for more.
            </p>

            <div className="flex gap-4 mb-12">
              <button 
                onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                className="flex-1 bg-white text-black h-14 rounded-xl font-black text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,87,34,0.4)]"
              >
                <ShoppingBag className="w-5 h-5" />
                ADD TO STASH
              </button>
              <button className="w-14 h-14 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                <span className="text-xl">♥</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">On orders above ₹499</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Quality Guarantee</p>
                  <p className="text-xs text-muted-foreground">100% Natural Ingredients</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
