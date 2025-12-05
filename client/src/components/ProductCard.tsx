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
      className="group"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary mb-4">
        <img 
          src={image} 
          alt={title} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        <Button
          size="icon"
          className="absolute bottom-4 right-4 rounded-full bg-white text-foreground hover:bg-primary hover:text-white shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-xl font-medium text-foreground">{title}</h3>
          <span className="font-bold text-primary">{price}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </div>
    </motion.div>
  );
}
