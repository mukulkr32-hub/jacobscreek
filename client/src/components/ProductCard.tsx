import { motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { Plus } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  index: number;
}

export function ProductCard({ id, title, price, description, image, index }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative bg-card rounded-2xl p-4 flex gap-5 items-center transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-transparent hover:border-foreground/5"
    >
      {/* Image Container */}
      <div className="relative w-[130px] h-[130px] shrink-0 overflow-hidden rounded-xl bg-secondary shadow-inner">
        <img 
          src={image} 
          alt={title} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="flex-1 min-w-0 py-2">
        <div className="flex flex-col gap-1 mb-3">
          <h3 className="font-serif text-lg font-bold text-foreground truncate pr-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 h-[42px] opacity-80 group-hover:opacity-100 transition-opacity">
            {description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-2">
           <div className="font-serif font-bold text-foreground text-xl">₹{price}</div>
           <motion.button 
             whileTap={{ scale: 0.9 }}
             onClick={() => addToCart({ id, name: title, price })}
             className="bg-foreground text-background hover:bg-primary hover:text-white text-xs font-bold py-2.5 px-5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
           >
             <span>Add</span>
             <Plus className="w-3 h-3" />
           </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
