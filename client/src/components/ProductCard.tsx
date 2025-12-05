import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface ProductCardProps {
  title: string;
  price: string;
  description: string;
  image: string;
  delay?: number;
}

export function ProductCard({ title, price, description, image, delay = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-xl p-4 shadow-[0_6px_20px_rgba(112,104,96,0.06)] flex gap-4 items-center group hover:shadow-lg transition-all duration-300"
    >
      {/* Image: 110x110px cover as per CSS */}
      <div className="relative w-[110px] h-[110px] shrink-0 overflow-hidden rounded-lg bg-secondary">
        <img 
          src={image} 
          alt={title} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-base font-bold text-foreground truncate pr-2">{title}</h3>
          <span className="font-bold text-foreground shrink-0">{price}</span>
        </div>
        <p className="text-[13px] text-muted-foreground leading-snug line-clamp-2 mb-3">
          {description}
        </p>
        
        <div className="flex justify-start">
           <button className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer">
             Add to Cart
           </button>
        </div>
      </div>
    </motion.div>
  );
}
