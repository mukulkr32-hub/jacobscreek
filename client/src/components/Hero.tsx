import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_roasted_makhana_and_nuts_in_a_wooden_bowl.png";

export function Hero() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-7">
        <div className="flex flex-col-reverse md:flex-row gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1"
          >
            <h1 className="font-serif text-[32px] md:text-[40px] font-normal text-foreground leading-tight mb-3">
              Delicately roasted. Naturally wholesome.
            </h1>
            <p className="text-muted-foreground mb-6 max-w-[600px] text-base md:text-lg">
              Maeri brings you homemade snacks crafted with love — roasted makhana, sattu puffs and artisan nut mixes. Clean ingredients, honest flavour.
            </p>
            <a 
              href="#products"
              className="inline-block bg-primary text-white px-5 py-3 rounded-[10px] text-base font-bold hover:bg-primary/90 transition-colors"
            >
              Shop Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full md:w-[450px] shrink-0"
          >
            <img 
              src={heroImage} 
              alt="Homemade snacks bowl" 
              className="w-full h-[260px] md:h-[320px] object-cover rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
