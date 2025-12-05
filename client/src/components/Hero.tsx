import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_roasted_makhana_and_nuts_in_a_wooden_bowl.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#FAF7F2]">
      {/* Background decorative blob */}
      <div className="absolute top-0 right-0 w-[60%] h-full bg-[#EFEBE6] rounded-bl-[100px] -z-0 hidden md:block" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-wider mb-6">
            Handcrafted in Small Batches
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground leading-[1.1] mb-6">
            Delicately roasted. <br />
            <span className="text-primary italic">Naturally wholesome.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-md">
            Maeri brings you homemade snacks crafted with love — roasted makhana, sattu puffs and artisan nut mixes. Clean ingredients, honest flavour.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-14 text-base"
              asChild
            >
              <a href="#products">
                Shop Collection <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="lg" 
              className="rounded-full text-foreground hover:bg-black/5 px-8 h-14 text-base"
              asChild
            >
              <a href="#about">Our Story</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={heroImage} 
              alt="Bowl of premium roasted snacks" 
              className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
            />
            
            {/* Floating badge */}
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg max-w-[200px]">
              <p className="font-serif text-lg text-primary font-bold mb-1">100% Natural</p>
              <p className="text-xs text-muted-foreground">No preservatives, just pure roasted goodness.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
