import { motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/products";
import { Plus, ShoppingBag } from "lucide-react";
import { Link } from "wouter";

export function ProductCard3D({ product, index = 0 }: { product: Product, index?: number }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-[540px] w-full perspective-1000"
    >
      <div className="relative h-full w-full transition-all duration-500 transform-style-3d group-hover:rotate-y-12">
        {/* Card Base */}
        <div className="absolute inset-0 bg-card rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl flex flex-col">
          {/* Background Gradient Blob */}
          <div 
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl transition-transform duration-700 group-hover:scale-150"
            style={{ backgroundColor: product.color }}
          />
          
          {/* Image Container */}
          <div className="h-[50%] w-full p-8 flex items-center justify-center relative z-10">
            <motion.img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain drop-shadow-2xl"
              whileHover={{ scale: 1.1, rotate: 5, y: -10 }}
              animate={product.id === 'p-velvet' ? { 
                y: [0, -15, 0],
                rotate: [0, 2, -2, 0],
                scale: [1, 1.05, 1]
              } : undefined}
              transition={product.id === 'p-velvet' ? {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              } : { type: "spring", stiffness: 300 }}
            />
          </div>

          {/* Content */}
          <div className="h-[50%] p-6 flex flex-col justify-end relative z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
            <div>
              <div className="flex justify-between items-start mb-2">
                 <span className="text-xs font-bold uppercase tracking-widest text-white/50">{product.category}</span>
                 <span className="font-serif font-bold text-xl text-primary">₹{product.price}</span>
              </div>
              <Link href={`/product/${product.id}`}>
                <a className="font-serif text-2xl font-bold text-white leading-none hover:text-primary transition-colors block mb-2">
                  {product.name.split("—")[1] || product.name}
                </a>
              </Link>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.desc}</p>
              
              {/* Selling Points */}
              <div className="flex flex-wrap gap-2 mb-4">
                {product.sellingPoints?.slice(0, 2).map((point, i) => (
                  <span key={i} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/10 text-white/80 border border-white/10">
                    {point}
                  </span>
                ))}
              </div>
            </div>

            <button 
              onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
              className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg z-30 relative"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
