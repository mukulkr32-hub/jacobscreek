import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_roasted_makhana_and_nuts_in_a_wooden_bowl.png";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-20">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8),transparent_70%)] pointer-events-none -z-10" />
      
      <div className="container mx-auto px-7 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Text Content - Spanning more columns for boldness */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 backdrop-blur-sm border border-foreground/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-foreground/70">Premium Harvest</span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-medium text-foreground leading-[0.95] tracking-tighter mb-8">
              Delicately <br />
              <span className="italic text-primary/90">roasted.</span> <br />
              Wholesome.
            </h1>
            
            <p className="text-foreground/70 text-lg md:text-xl leading-relaxed max-w-lg mb-10 text-balance">
              Maeri brings you homemade snacks crafted with love — roasted makhana, sattu puffs and artisan nut mixes. Clean ingredients, honest flavour.
            </p>
            
            <div className="flex items-center gap-6">
              <motion.a 
                href="#products"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-14 items-center justify-center rounded-full bg-foreground px-10 text-base font-medium text-background shadow-xl hover:bg-foreground/90 transition-colors"
              >
                Shop Collection
              </motion.a>
              <a href="#about" className="text-foreground font-medium underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-all">
                Our Story
              </a>
            </div>
          </motion.div>

          {/* Image Content - Dramatic positioning */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="md:col-span-5 relative"
          >
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="Homemade snacks bowl" 
                className="w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl transform hover:scale-[1.01] transition-transform duration-700"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-[#FAF7F2] p-6 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/50 max-w-[220px]"
              >
                <p className="font-serif text-3xl font-italic text-primary mb-1">100%</p>
                <p className="text-xs font-bold uppercase tracking-wider text-foreground/60">Natural Ingredients<br/>No Preservatives</p>
              </motion.div>
            </div>
            
            {/* Decorative Blur Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[100px] -z-10" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
